/**
 * 
 * # Install dependencies
      npm install pg

-- Create database
CREATE DATABASE admin_system;

-- Connect to the database
\c admin_system;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Companies table
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    register_number VARCHAR(100),
    email VARCHAR(255),
    status INTEGER DEFAULT 1,
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Admins table
CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    full_name VARCHAR(255),
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'superadmin', 'systemadmin')),
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Active sessions table
CREATE TABLE active_sessions (
    id SERIAL PRIMARY KEY,
    token VARCHAR(255) UNIQUE NOT NULL,
    admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    ip_address INET,
    user_agent TEXT
);

-- Audit logs table
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    admin_id INTEGER REFERENCES admins(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    details JSONB,
    ip_address INET,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL
);

-- Create indexes for better performance
CREATE INDEX idx_audit_logs_admin_id ON audit_logs(admin_id);
CREATE INDEX idx_audit_logs_company_id ON audit_logs(company_id);
CREATE INDEX idx_audit_logs_timestamp ON audit_logs(timestamp);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_type ON audit_logs(type);
CREATE INDEX idx_active_sessions_token ON active_sessions(token);
CREATE INDEX idx_active_sessions_expires_at ON active_sessions(expires_at);
CREATE INDEX idx_admins_company_id ON admins(company_id);
CREATE INDEX idx_admins_username ON admins(username);

-- Insert initial data
INSERT INTO companies (id, tenant_id, name, register_number, email, status, created_by, created_at) VALUES
('e1b21e25-0c31-4a1e-8d8e-f658597e7420', 3, 'Chappie branch', '1234567', 'chappie7018gm@gmail.com', 1, 'admin_user', '2025-08-12 05:30:07+00');

INSERT INTO admins (id, username, password, role, company_id, created_at) VALUES
(1, 'sanaa', 'admin123', 'superadmin', 'e1b21e25-0c31-4a1e-8d8e-f658597e7420', '2025-08-12 05:30:07+00'),
(2, 'admin', 'password', 'admin', 'e1b21e25-0c31-4a1e-8d8e-f658597e7420', '2025-08-12 05:30:07+00'),
(3, 'sysadmin', 'sys_password', 'systemadmin', NULL, '2025-08-12 05:30:07+00');

-- Reset sequence
SELECT setval('admins_id_seq', 3, true);


 */


require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');
const { v4: uuidv4 } = require('uuid');

// ---------------------------
// Database Configuration
// ---------------------------
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test database connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err);
  process.exit(-1);
});

// ---------------------------
// Configuration
// ---------------------------
const config = {
  port: process.env.PORT || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  origins: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 1000
  }
};

// ---------------------------
// Express App Setup
// ---------------------------
const app = express();

app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: { error: 'Too many requests from this IP, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use(cors({
  origin: config.origins,
  credentials: true,
  optionsSuccessStatus: 200
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// ---------------------------
// Utility Functions
// ---------------------------
const generateToken = () => {
  return 'mock_token_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
};

const createAuditLog = async (adminId, action, type, details, ipAddress, companyId = null) => {
  try {
    const result = await pool.query(
      `INSERT INTO audit_logs (admin_id, action, type, details, ip_address, company_id, timestamp) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING *`,
      [adminId, action, type, JSON.stringify(details), ipAddress, companyId, new Date().toISOString()]
    );
    
    console.log('AUDIT LOG:', result.rows[0]);
    return result.rows[0];
  } catch (error) {
    console.error('Error creating audit log:', error);
    return null;
  }
};

// ---------------------------
// Authentication Middleware
// ---------------------------
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header required' });
  }

  if (authHeader.startsWith('Basic ')) {
    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
    const [username, password] = credentials.split(':');
    
    try {
      // Look up the actual admin from database
      const result = await pool.query(
        'SELECT id, username, role, company_id FROM admins WHERE username = $1 AND password = $2 AND status = $3',
        [username, password, 'active']
      );
      
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const admin = result.rows[0];
      req.admin = {
        id: admin.id,
        username: admin.username,
        role: admin.role,
        company_id: admin.company_id
      };
      
      return next();
    } catch (error) {
      console.error('Error validating Basic auth:', error);
      return res.status(500).json({ error: 'Authentication error' });
    }
  }

  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    
    try {
      const result = await pool.query(
        `SELECT s.*, a.id, a.username, a.role, a.company_id 
         FROM active_sessions s 
         JOIN admins a ON s.admin_id = a.id 
         WHERE s.token = $1 AND s.expires_at > NOW()`,
        [token]
      );
      
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid or expired token' });
      }
      
      req.admin = {
        id: result.rows[0].id,
        username: result.rows[0].username,
        role: result.rows[0].role,
        company_id: result.rows[0].company_id
      };
      
      return next();
    } catch (error) {
      console.error('Error validating token:', error);
      return res.status(500).json({ error: 'Authentication error' });
    }
  }

  return res.status(401).json({ error: 'Invalid authorization format' });
};
// ---------------------------
// Health Check
// ---------------------------
app.get('/health', async (req, res) => {
  try {
    const companiesResult = await pool.query('SELECT COUNT(*) FROM companies');
    const adminsResult = await pool.query('SELECT COUNT(*) FROM admins');
    const auditLogsResult = await pool.query('SELECT COUNT(*) FROM audit_logs');
    const activeSessionsResult = await pool.query('SELECT COUNT(*) FROM active_sessions WHERE expires_at > NOW()');

    res.json({
      status: 'OK',
      server: 'Admin Server',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: config.nodeEnv,
      database: 'PostgreSQL (admin)',
      current_user: 'SanaaAug',
      data: {
        companies: parseInt(companiesResult.rows[0].count),
        admins: parseInt(adminsResult.rows[0].count),
        auditLogs: parseInt(auditLogsResult.rows[0].count),
        activeSessions: parseInt(activeSessionsResult.rows[0].count)
      }
    });
  } catch (error) {
    console.error('Health check error:', error);
    res.status(500).json({
      status: 'ERROR',
      message: 'Database connection failed'
    });
  }
});

// ---------------------------
// Authentication Routes
// ---------------------------
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const result = await pool.query(
      'SELECT * FROM admins WHERE username = $1 AND password = $2 AND status = $3',
      [username, password, 'active']
    );
    
    if (result.rows.length === 0) {
      await createAuditLog('unknown', 'login_failed', 'admin', { username }, req.ip);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const admin = result.rows[0];

    // Update last login
    await pool.query(
      'UPDATE admins SET last_login = NOW(), updated_at = NOW() WHERE id = $1',
      [admin.id]
    );

    // Generate token and create session
    const token = generateToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 1 day later

    await pool.query(
      `INSERT INTO active_sessions (token, admin_id, expires_at, ip_address, user_agent, created_at) 
      VALUES ($1, $2, $3, $4, $5, NOW())`,
      [token, admin.id, expiresAt, req.ip, req.get('User-Agent')]
    );

    await createAuditLog(admin.id, 'login_success', 'admin', { username: admin.username }, req.ip, admin.company_id);

    res.json({
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        role: admin.role,
        company_id: admin.company_id,
        last_login: new Date().toISOString(),
        
      },
      expiresAt: expiresAt
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: config.nodeEnv === 'development' ? error.message : 'Login failed'
    });
  }
});

app.post('/api/admin/logout', authMiddleware, async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      await pool.query('DELETE FROM active_sessions WHERE token = $1', [token]);
    }

    await createAuditLog(req.admin.id, 'logout', 'admin', { username: req.admin.username }, req.ip, req.admin.company_id);

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: config.nodeEnv === 'development' ? error.message : 'Logout failed'
    });
  }
});

app.post('/api/admin/activity', authMiddleware, async (req, res) => {
  try {
    const { action, details, user, company_id } = req.body;
    
    // Use the company_id from request body, or from authenticated admin, or null
    const finalCompanyId = company_id || req.admin?.company_id || null;
    
    await createAuditLog(
      req.admin?.id || "unknown",
      action,
      'activity',
      { ...details, user },
      req.ip,
      finalCompanyId
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error logging activity:', error);
    res.status(500).json({ error: 'Failed to log activity' });
  }
});

// ---------------------------
// Company Management Routes  
// ---------------------------
app.post('/api/admin/users/company', authMiddleware, async (req, res) => {
  try {
    const { tenant_id, created_by, status = 1, objects = [] } = req.body;

    if (!tenant_id || !created_by) {
      return res.status(400).json({ error: 'tenant_id and created_by are required' });
    }

    const companyData = {};
    objects.forEach(obj => {
      if (obj.object_type && obj.object_value) {
        companyData[obj.object_type] = obj.object_value;
      }
    });

    if (!companyData.name) {
      return res.status(400).json({ error: 'Company name is required' });
    }

    const result = await pool.query(
      `INSERT INTO companies (tenant_id, name, register_number, email, status, created_by, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW()) 
       RETURNING *`,
      [tenant_id, companyData.name, companyData.registerNumber || '', companyData.email || '', status, created_by]
    );

    const newCompany = result.rows[0];

    await createAuditLog(
      req.admin.id,
      'create',
      'company',
      { companyId: newCompany.id, name: companyData.name, tenant_id, created_by },
      req.ip,
      newCompany.id
    );

    res.status(201).json({
      success: true,
      company: newCompany,
      message: 'Company created successfully'
    });

  } catch (error) {
    console.error('Error creating company:', error);
    res.status(500).json({
      error: 'Failed to create company',
      message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
    });
  }
});

app.get('/admin/companies', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM companies ORDER BY created_at DESC');
    
    res.json({
      success: true,
      companies: result.rows,
      total: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching companies:', error);
    res.status(500).json({
      error: 'Failed to fetch companies',
      message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
    });
  }
});

// ---------------------------
// Admin Management Routes
// ---------------------------
app.get('/api/admin/users', authMiddleware, async (req, res) => {
  try {
    let query;
    let params = [];

    if (req.admin.role === 'systemadmin') {
      query = 'SELECT * FROM admins ORDER BY created_at DESC';
    } else if (req.admin.role === 'superadmin') {
      query = 'SELECT * FROM admins WHERE company_id = $1 ORDER BY created_at DESC';
      params = [req.admin.company_id];
    } else {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    const result = await pool.query(query, params);
    const safeAdmins = result.rows.map(admin => ({
      ...admin,
      password: undefined,
      status: admin.status || 'active'
    }));

    res.json({
      admins: safeAdmins,
      total: safeAdmins.length,
      superadmins: safeAdmins.filter(a => a.role === 'superadmin').length,
      regularAdmins: safeAdmins.filter(a => a.role === 'admin').length,
      systemAdmins: safeAdmins.filter(a => a.role === 'systemadmin').length
    });
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({
      error: 'Failed to fetch admins',
      message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
    });
  }
});

app.post('/api/admin/users', authMiddleware, async (req, res) => {
  try {
    if (req.admin.role !== 'superadmin' && req.admin.role !== 'systemadmin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    const { username, password, role, company_id, email, full_name } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({
        error: 'Username, password, and role are required'
      });
    }

    // Check if username already exists
    const existingUser = await pool.query('SELECT id FROM admins WHERE username = $1', [username]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    const result = await pool.query(
      `INSERT INTO admins (username, password, role, company_id, email, full_name, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW()) 
       RETURNING *`,
      [username, password, role, company_id || null, email || null, full_name || null]
    );

    const newAdmin = result.rows[0];

    await createAuditLog(
      req.admin.id,
      'create',
      'admin',
      { adminId: newAdmin.id, username, role, company_id },
      req.ip,
      req.admin.company_id
    );

    res.status(201).json({
      success: true,
      admin: { ...newAdmin, password: undefined },
      message: 'Admin created successfully'
    });

  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({
      error: 'Failed to create admin',
      message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
    });
  }
});

// ---------------------------
// Audit Routes
// ---------------------------
app.get('/api/audit/:company_id', authMiddleware, async (req, res) => {
  try {
    const { company_id } = req.params;
    const { page = 1, limit = 100, type, action, admin_id } = req.query;
    
    let query = 'SELECT * FROM audit_logs';
    let conditions = [];
    let params = [];
    let paramIndex = 1;

    // Filter by company_id
    if (company_id !== 'system') {
      conditions.push(`(company_id = $${paramIndex} OR admin_id IN (SELECT id FROM admins WHERE company_id = $${paramIndex}))`);
      params.push(company_id);
      paramIndex++;
    }

    // Apply other filters
    if (type) {
      conditions.push(`type = $${paramIndex}`);
      params.push(type);
      paramIndex++;
    }
    if (action) {
      conditions.push(`action = $${paramIndex}`);
      params.push(action);
      paramIndex++;
    }
    if (admin_id) {
      conditions.push(`admin_id = $${paramIndex}`);
      params.push(parseInt(admin_id));
      paramIndex++;
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    // Count total records
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*)');
    const countResult = await pool.query(countQuery, params);
    const total = parseInt(countResult.rows[0].count);

    // Add sorting and pagination
    query += ' ORDER BY timestamp DESC';
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

    const result = await pool.query(query, params);

    res.json({
      logs: result.rows,
      pagination: {
        current: parseInt(page),
        limit: parseInt(limit),
        total: total,
        pages: Math.ceil(total / parseInt(limit))
      },
      filters: { type, action, admin_id, company_id },
      company_scope: company_id === 'system' ? 'All Companies (System View)' : `Company: ${company_id}`
    });

  } catch (error) {
    console.error('Error fetching audit logs:', error);
    res.status(500).json({
      error: 'Failed to fetch audit logs',
      message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
    });
  }
});

// ---------------------------
// Error Handling
// ---------------------------
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ 
      error: 'Request entity too large',
      message: 'The request payload is too large'
    });
  }

  res.status(500).json({ 
    error: 'Internal server error',
    message: config.nodeEnv === 'development' ? err.message : 'Something went wrong'
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// ---------------------------
// Safe Shutdown
// ---------------------------
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down safely');
  await pool.end();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down safely');
  await pool.end();
  process.exit(0);
});

// ---------------------------
// Start Server
// ---------------------------
const server = app.listen(config.port, async () => {
  try {
    // Test database connection
    const testResult = await pool.query('SELECT NOW() as current_time');
    console.log(`✅ Database connection successful at: ${testResult.rows[0].current_time}`);
    
    const companiesResult = await pool.query('SELECT COUNT(*) FROM companies');
    const adminsResult = await pool.query('SELECT COUNT(*) FROM admins');
    
    console.log(`🔐 Admin Server running on port ${config.port}`);
    console.log(`📊 Database: PostgreSQL (admin)`);
    console.log(`📝 Environment: ${config.nodeEnv}`);
    console.log(`🌐 CORS Origins: ${config.origins.join(', ')}`);
    console.log(`👤 Current User: SanaaAug`);
    console.log(`🏢 Companies: ${companiesResult.rows[0].count}`);
    console.log(`👮‍♂️ Admins: ${adminsResult.rows[0].count}`);
    console.log(`📊 Current Time: ${new Date().toISOString()}`);
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('🔍 Please check:');
    console.log('   - PostgreSQL is running');
    console.log('   - Database "admin" exists');
    console.log('   - Connection string is correct:', process.env.DATABASE_URL);
    process.exit(1);
  }
});

server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  switch (error.code) {
    case 'EACCES':
      console.error(`Port ${config.port} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      console.error(`Port ${config.port} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
});

module.exports = app;