// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
// const { v4: uuidv4 } = require('uuid');

// // ---------------------------
// // Configuration
// // ---------------------------
// const config = {
//   port: process.env.PORT || 5000,
//   nodeEnv: process.env.NODE_ENV || 'development',
//   origins: ['http://localhost:3000', 'http://127.0.0.1:3000'],
//   rateLimit: {
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 1000 // requests per window
//   }
// };

// // ---------------------------
// // Express App Setup
// // ---------------------------
// const app = express();

// // Security middleware
// app.use(helmet({
//   contentSecurityPolicy: false,
//   crossOriginEmbedderPolicy: false
// }));

// // Rate limiting
// const limiter = rateLimit({
//   windowMs: config.rateLimit.windowMs,
//   max: config.rateLimit.max,
//   message: { error: 'Too many requests from this IP, please try again later.' },
//   standardHeaders: true,
//   legacyHeaders: false,
// });
// app.use(limiter);

// // CORS configuration
// app.use(cors({
//   origin: config.origins,
//   credentials: true,
//   optionsSuccessStatus: 200
// }));

// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true }));

// // Request logging
// app.use((req, res, next) => {
//   console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
//   next();
// });

// // ---------------------------
// // In-Memory Data Stores
// // ---------------------------


// // Companies
// let companies = [
//   {
//     id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     tenant_id: 3,
//     name: 'Chappie branch',
//     registerNumber: '1234567',
//     email: 'chappie7018gm@gmail.com',
//     status: 1,
//     created_by: 'admin_user',
//     created_at: '2025-08-12T05:30:07.000Z',
//     updated_at: null
//   }
// ];

// // Admin users
// const admins = [
//   {
//     id: 1,
//     username: 'SanaaAug',
//     password: 'admin123',
//     role: 'superadmin',
//     created_at: '2025-08-10T13:25:26.000Z',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     last_login: null
//   },
//   {
//     id: 2,
//     username: 'admin',
//     password: 'password',
//     role: 'admin',
//     created_at: '2025-08-10T13:25:26.000Z',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     last_login: null
//   },
//   {
//     id: 3,
//     username: 'sysadmin',
//     password: 'sys_password',
//     role: 'systemadmin',
//     created_at: '2025-08-10T13:25:26.000Z',
//     company_id: '',
//     last_login: null
//   }
// ];




// // Enhanced Employee data with UUID support
// let employees = [
//   {
//     id: 1,
//     _id: '1',
//     uuid: '7268fd5f-a372-46ef-ba5c-c677c6208458',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     username: 'jdoe',
//     firstname: 'John',
//     lastname: 'Doe',
//     fullName: 'John Doe',
//     job_title: 'Store Manager',
//     position: 'Manager',
//     department: 'Operations',
//     status: 'active',
//     email: 'john.doe@example.com',
//     phone: '+976-88112233',
//     phoneNumber1: '88112233',
//     registerNumber: 'REG-1001',
//     created_by: 'system',
//     updated_by: '',
//     created_at: '2025-08-10T13:25:26.000Z',
//     updated_at: null,
//   },
//   {
//     id: 2,
//     _id: '2',
//     uuid: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     username: 'buman-erdene.e',
//     firstname: 'Буман-Эрдэнэ',
//     lastname: 'Энхболд',
//     fullName: 'Буман-Эрдэнэ Энхболд',
//     job_title: '123',
//     position: 'Employee',
//     department: '123',
//     status: 'unassigned',
//     email: 'buman-erdene.e@ondo.mn',
//     phone: '+976-99146315',
//     phoneNumber1: '99146315',
//     registerNumber: 'АА12345678',
//     created_by: 'bi',
//     updated_by: 'bi2',
//     created_at: '2025-08-12T05:30:07.000Z',
//     updated_at: '2025-08-12T05:30:07.000Z',
//   },
//   {
//     id: 3,
//     _id: '3',
//     uuid: 'b2c3d4e5-f6g7-8901-bcde-f23456789012',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     username: 'jsmith',
//     firstname: 'Jane',
//     lastname: 'Smith',
//     fullName: 'Jane Smith',
//     job_title: 'Sales Lead',
//     position: 'Sales',
//     department: 'Sales',
//     status: 'active',
//     email: 'jane.smith@example.com',
//     phone: '+976-88112234',
//     phoneNumber1: '88112234',
//     registerNumber: 'REG-1002',
//     created_by: 'system',
//     updated_by: '',
//     created_at: '2025-08-10T13:25:26.000Z',
//     updated_at: null,
//   }
// ];

// // Enhanced Phone Numbers with UUID support
// let phoneNumbers = [
//   {
//     id: 1,
//     uuid: '7db61e2e-c968-443e-87f2-f065ec8b62ac',
//     phone_number: '60006315',
//     product_code: '123_new789',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     assigned_employee_id: '7268fd5f-a372-46ef-ba5c-c677c6208458',
//     assigned_employee_name: 'Буман-Эрдэнэ Энхболд',
//     status: 'unassigned',
//     payment_status: 'pending',
//     payment_amount: 25000,
//     payment_due_date: '2025-09-12',
//     last_payment_date: null,
//     created_by: '7268fd5f-a372-46ef-ba5c-c677c6208458',
//     updated_by: 'Chappie',
//     created_at: '2025-08-12T05:30:07.000Z',
//     updated_at: '2025-08-12T05:30:07.000Z',
//     notes: 'Updated product code'
//   },
//   {
//     id: 2,
//     uuid: 'a1b2c3d4-1234-5678-9012-abcdef123456',
//     phone_number: '+976-88001002',
//     product_code: 'PROD002',
//     company_id: 'e1b21e25-0c31-4a1e-8d8e-f658597e7420',
//     assigned_employee_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
//     assigned_employee_name: 'Jane Smith',
//     status: 'active',
//     payment_status: 'paid',
//     payment_amount: 35000,
//     payment_due_date: '2025-09-15',
//     last_payment_date: '2025-08-15',
//     created_by: 'admin',
//     updated_by: '',
//     created_at: '2025-07-15T14:30:00.000Z',
//     updated_at: null,
//     notes: 'Sales department line'
//   }
// ];

// // Product definitions
// const products = [
//   {
//     code: 'PROD001',
//     name: 'Basic Plan',
//     monthly_fee: 25000,
//     description: 'Basic phone service with standard features'
//   },
//   {
//     code: 'PROD002',
//     name: 'Business Plan',
//     monthly_fee: 35000,
//     description: 'Enhanced features for business use'
//   },
//   {
//     code: '123',
//     name: 'Custom Plan 123',
//     monthly_fee: 30000,
//     description: 'Custom plan for specific needs'
//   },
//   {
//     code: '123_new789',
//     name: 'Updated Custom Plan',
//     monthly_fee: 32000,
//     description: 'Updated custom plan with enhanced features'
//   }
// ];

// // Audit logs
// let nextAuditId = 1;
// const auditLogs = [];

// // Active sessions (for token validation)
// const activeSessions = new Map();

// // ---------------------------
// // Utility Functions
// // ---------------------------

// const generateToken = () => {
//   return 'mock_token_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
// };

// const generateUsername = (firstname, lastname) => {
//   if (!firstname || !lastname) return `user${Date.now()}`;
  
//   let baseUsername = `${firstname.toLowerCase()}.${lastname.toLowerCase()}`;
//   baseUsername = baseUsername.replace(/[^a-z0-9.]/g, '');
  
//   let username = baseUsername;
//   let counter = 1;
  
//   while (employees.some(emp => emp.username === username)) {
//     username = `${baseUsername}${counter}`;
//     counter++;
//   }
  
//   return username;
// };

// const createAuditLog = (adminId, action, type, details, ip) => {
//   const auditEntry = {
//     id: nextAuditId++,
//     admin_id: adminId,
//     action,
//     type,
//     details: JSON.stringify(details),
//     ip_address: ip,
//     timestamp: new Date().toISOString()
//   };
//   auditLogs.push(auditEntry);
//   console.log('AUDIT LOG:', auditEntry);
//   return auditEntry;
// };

// // ---------------------------
// // Authentication Middleware
// // ---------------------------

// const authMiddleware = (req, res, next) => {
//   const authHeader = req.headers.authorization;
  
//   if (!authHeader) {
//     return res.status(401).json({ error: 'Authorization header required' });
//   }

//   if (authHeader.startsWith('Basic ')) {
//     // Basic auth for backward compatibility
//     const base64Credentials = authHeader.split(' ')[1];
//     const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
//     const [username, password] = credentials.split(':');
    
//     const admin = admins.find(a => a.username === username && a.password === password);
//     if (!admin) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
    
//     req.admin = admin;
//     return next();
//   }

//   if (authHeader.startsWith('Bearer ')) {
//     // Token-based auth
//     const token = authHeader.split(' ')[1];
//     const session = activeSessions.get(token);
    
//     if (!session || session.expiresAt < Date.now()) {
//       if (session) activeSessions.delete(token);
//       return res.status(401).json({ error: 'Invalid or expired token' });
//     }
    
//     req.admin = session.admin;
//     return next();
//   }

//   return res.status(401).json({ error: 'Invalid authorization format' });
// };

// // ---------------------------
// // Health Check
// // ---------------------------
// app.get('/health', (req, res) => {
//   res.json({
//     status: 'OK',
//     timestamp: '2025-08-12 05:30:07',
//     uptime: process.uptime(),
//     environment: config.nodeEnv,
//     data: {
//       companies: companies.length,
//       employees: employees.length,
//       phoneNumbers: phoneNumbers.length,
//       admins: admins.length,
//       auditLogs: auditLogs.length,
//       activeSessions: activeSessions.size
//     }
//   });
// });

// // ---------------------------
// // Authentication Routes
// // ---------------------------

// // Admin login
// app.post('/api/admin/login', (req, res) => {
//   try {
//     const { username, password } = req.body;

//     if (!username || !password) {
//       return res.status(400).json({ 
//         error: 'Username and password are required' 
//       });
//     }

//     const admin = admins.find(a => a.username === username && a.password === password);
    
//     if (!admin) {
//       createAuditLog('unknown', 'login_failed', 'admin', { username }, req.ip);
//       return res.status(401).json({ 
//         error: 'Invalid credentials' 
//       });
//     }

//     // Update last login
//     admin.last_login = '2025-08-12T05:30:07.000Z';

//     // Generate token and create session
//     const token = generateToken();
//     const expiresAt = Date.now() + (24 * 60 * 60 * 1000); // 24 hours

//     activeSessions.set(token, {
//       admin: { ...admin, password: undefined },
//       expiresAt,
//       createdAt: Date.now()
//     });

//     createAuditLog(admin.id, 'login_success', 'admin', { username: admin.username }, req.ip);

//     res.json({
//       token,
//       admin: {
//         id: admin.id,
//         username: admin.username,
//         role: admin.role,
//         company_id: admin.company_id,
//         last_login: admin.last_login
//       },
//       expiresAt: new Date(expiresAt).toISOString()
//     });

//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ 
//       error: 'Internal server error',
//       message: config.nodeEnv === 'development' ? error.message : 'Login failed'
//     });
//   }
// });

// // ---------------------------
// // Company Management Routes
// // ---------------------------

// // Create company
// app.post('/admin/users/company', authMiddleware, (req, res) => {
//   try {
//     const { tenant_id, created_by, status = 1, objects = [], objects_employee = [] } = req.body;

//     if (!tenant_id || !created_by) {
//       return res.status(400).json({
//         error: 'tenant_id and created_by are required'
//       });
//     }

//     // Extract company data from objects
//     const companyData = {};
//     objects.forEach(obj => {
//       if (obj.object_type && obj.object_value) {
//         companyData[obj.object_type] = obj.object_value;
//       }
//     });

//     // Validate required company fields
//     if (!companyData.name) {
//       return res.status(400).json({
//         error: 'Company name is required'
//       });
//     }

//     // Create company
//     const companyId = uuidv4();
//     const newCompany = {
//       id: companyId,
//       tenant_id,
//       name: companyData.name,
//       registerNumber: companyData.registerNumber || '',
//       email: companyData.email || '',
//       status,
//       created_by,
//       created_at: '2025-08-12T05:30:07.000Z',
//       updated_at: null
//     };

//     companies.push(newCompany);

//     // Create initial employee if objects_employee is provided
//     let initialEmployee = null;
//     if (objects_employee.length > 0) {
//       const employeeData = {};
//       objects_employee.forEach(obj => {
//         if (obj.object_type && obj.object_value) {
//           employeeData[obj.object_type] = obj.object_value;
//         }
//       });

//       if (employeeData.firstname && employeeData.lastname) {
//         const employeeUuid = uuidv4();
//         const username = generateUsername(employeeData.firstname, employeeData.lastname);
        
//         initialEmployee = {
//           id: employees.length + 1,
//           _id: `${employees.length + 1}`,
//           uuid: employeeUuid,
//           company_id: companyId,
//           username,
//           firstname: employeeData.firstname,
//           lastname: employeeData.lastname,
//           fullName: `${employeeData.firstname} ${employeeData.lastname}`,
//           job_title: '',
//           position: 'Employee',
//           department: '',
//           status: 'active',
//           email: employeeData.email || '',
//           phone: employeeData.phoneNumber1 ? `+976-${employeeData.phoneNumber1}` : '',
//           phoneNumber1: employeeData.phoneNumber1 || '',
//           registerNumber: employeeData.registerNumber || '',
//           created_by,
//           updated_by: '',
//           created_at: '2025-08-12T05:30:07.000Z',
//           updated_at: null
//         };

//         employees.push(initialEmployee);
//       }
//     }

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'create',
//       'company',
//       {
//         companyId,
//         name: companyData.name,
//         tenant_id,
//         created_by,
//         initialEmployee: initialEmployee?.uuid
//       },
//       req.ip
//     );

//     res.status(201).json({
//       success: true,
//       company: newCompany,
//       initial_employee: initialEmployee,
//       message: 'Company created successfully'
//     });

//   } catch (error) {
//     console.error('Error creating company:', error);
//     res.status(500).json({
//       error: 'Failed to create company',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // ---------------------------
// // Employee Management Routes
// // ---------------------------

// // Add employee to company
// app.post('/internal/company/employee', authMiddleware, (req, res) => {
//   try {
//     const { company_id, job_title = '', department = '', created_by, objects = [] } = req.body;

//     if (!company_id || !created_by) {
//       return res.status(400).json({
//         error: 'company_id and created_by are required'
//       });
//     }

//     // Check if company exists
//     const company = companies.find(c => c.id === company_id);
//     if (!company) {
//       return res.status(404).json({
//         error: 'Company not found'
//       });
//     }

//     // Extract employee data from objects
//     const employeeData = {};
//     objects.forEach(obj => {
//       if (obj.object_type && obj.object_value) {
//         employeeData[obj.object_type] = obj.object_value;
//       }
//     });

//     // Validate required employee fields
//     if (!employeeData.firstname || !employeeData.lastname) {
//       return res.status(400).json({
//         error: 'firstname and lastname are required'
//       });
//     }

//     // Create employee
//     const employeeUuid = uuidv4();
//     const username = generateUsername(employeeData.firstname, employeeData.lastname);
    
//     const newEmployee = {
//       id: employees.length + 1,
//       _id: `${employees.length + 1}`,
//       uuid: employeeUuid,
//       company_id,
//       username,
//       firstname: employeeData.firstname,
//       lastname: employeeData.lastname,
//       fullName: `${employeeData.firstname} ${employeeData.lastname}`,
//       job_title,
//       position: job_title || 'Employee',
//       department,
//       status: 'active',
//       email: employeeData.email || '',
//       phone: employeeData.phoneNumber1 ? `+976-${employeeData.phoneNumber1}` : '',
//       phoneNumber1: employeeData.phoneNumber1 || '',
//       registerNumber: employeeData.registerNumber || '',
//       created_by,
//       updated_by: '',
//       created_at: '2025-08-12T05:30:07.000Z',
//       updated_at: null
//     };

//     employees.push(newEmployee);

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'create',
//       'employee',
//       {
//         employeeUuid,
//         username,
//         company_id,
//         created_by
//       },
//       req.ip
//     );

//     res.status(201).json({
//       success: true,
//       emp: newEmployee,
//       message: 'Employee created successfully'
//     });

//   } catch (error) {
//     console.error('Error creating employee:', error);
//     res.status(500).json({
//       error: 'Failed to create employee',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Update employee
// app.put('/internal/company/employee/:uuid', authMiddleware, (req, res) => {
//   try {
//     const { uuid } = req.params;
//     const { job_title, department, updated_by, status } = req.body;

//     if (!updated_by) {
//       return res.status(400).json({
//         error: 'updated_by is required'
//       });
//     }

//     // Find employee by UUID
//     const employeeIndex = employees.findIndex(emp => emp.uuid === uuid);
//     if (employeeIndex === -1) {
//       return res.status(404).json({
//         error: 'Employee not found'
//       });
//     }

//     const existingEmployee = { ...employees[employeeIndex] };

//     // Update employee
//     const updatedEmployee = {
//       ...employees[employeeIndex],
//       job_title: job_title !== undefined ? job_title : employees[employeeIndex].job_title,
//       department: department !== undefined ? department : employees[employeeIndex].department,
//       status: status !== undefined ? status : employees[employeeIndex].status,
//       position: job_title !== undefined ? job_title : employees[employeeIndex].position,
//       updated_by,
//       updated_at: '2025-08-12T05:30:07.000Z'
//     };

//     employees[employeeIndex] = updatedEmployee;

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'update',
//       'employee',
//       {
//         employeeUuid: uuid,
//         username: updatedEmployee.username,
//         changes: { job_title, department, status },
//         updated_by
//       },
//       req.ip
//     );

//     res.json({
//       success: true,
//       emp: updatedEmployee,
//       message: 'Employee updated successfully'
//     });

//   } catch (error) {
//     console.error('Error updating employee:', error);
//     res.status(500).json({
//       error: 'Failed to update employee',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Get employee list by company
// app.get('/internal/company/employee/list', authMiddleware, (req, res) => {
//   try {
//     const { id: company_id } = req.query;

//     if (!company_id) {
//       return res.status(400).json({
//         error: 'company_id parameter is required'
//       });
//     }

//     // Find employees for the company
//     const companyEmployees = employees.filter(emp => emp.company_id === company_id);

//     res.json({
//       success: true,
//       emps: companyEmployees,
//       total: companyEmployees.length,
//       company_id
//     });

//   } catch (error) {
//     console.error('Error fetching employee list:', error);
//     res.status(500).json({
//       error: 'Failed to fetch employee list',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // ---------------------------
// // Phone Number Management Routes
// // ---------------------------

// // Assign number to employee
// app.post('/internal/company/employee/number', authMiddleware, (req, res) => {
//   try {
//     const { phone_number, created_by, product_code, assigned_employee_id } = req.body;

//     if (!phone_number || !created_by || !product_code) {
//       return res.status(400).json({
//         error: 'phone_number, created_by, and product_code are required'
//       });
//     }

//     // Check if phone number already exists
//     const existingNumber = phoneNumbers.find(num => num.phone_number === phone_number);
//     if (existingNumber) {
//       return res.status(400).json({
//         error: 'Phone number already exists'
//       });
//     }

//     // Get employee info if assigned
//     let assigned_employee_name = null;
//     let company_id = null;
//     if (assigned_employee_id) {
//       const employee = employees.find(emp => emp.uuid === assigned_employee_id);
//       if (employee) {
//         assigned_employee_name = employee.fullName;
//         company_id = employee.company_id;
//       }
//     }

//     // Calculate due date (next month)
//     const dueDate = new Date('2025-08-12');
//     dueDate.setMonth(dueDate.getMonth() + 1);

//     const numberUuid = uuidv4();
//     const newNumber = {
//       id: phoneNumbers.length + 1,
//       uuid: numberUuid,
//       phone_number,
//       product_code,
//       company_id,
//       assigned_employee_id,
//       assigned_employee_name,
//       status: 'active',
//       payment_status: 'pending',
//       payment_amount: 25000,
//       payment_due_date: dueDate.toISOString().split('T')[0],
//       last_payment_date: null,
//       created_by,
//       updated_by: '',
//       created_at: '2025-08-12T05:30:07.000Z',
//       updated_at: null,
//       notes: ''
//     };

//     phoneNumbers.push(newNumber);

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'create',
//       'phone_number',
//       {
//         numberUuid,
//         phone_number,
//         product_code,
//         assigned_employee_id,
//         created_by
//       },
//       req.ip
//     );

//     res.status(201).json({
//       success: true,
//       number: newNumber,
//       message: 'Phone number created and assigned successfully'
//     });

//   } catch (error) {
//     console.error('Error creating phone number:', error);
//     res.status(500).json({
//       error: 'Failed to create phone number',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Update phone number
// app.put('/internal/company/employee/number/:uuid', authMiddleware, (req, res) => {
//   try {
//     const { uuid } = req.params;
//     const { product_code, status, updated_by } = req.body;

//     if (!updated_by) {
//       return res.status(400).json({
//         error: 'updated_by is required'
//       });
//     }

//     // Find number by UUID
//     const numberIndex = phoneNumbers.findIndex(num => num.uuid === uuid);
//     if (numberIndex === -1) {
//       return res.status(404).json({
//         error: 'Phone number not found'
//       });
//     }

//     const existingNumber = { ...phoneNumbers[numberIndex] };

//     // Update number
//     const updatedNumber = {
//       ...phoneNumbers[numberIndex],
//       product_code: product_code !== undefined ? product_code : phoneNumbers[numberIndex].product_code,
//       status: status !== undefined ? status : phoneNumbers[numberIndex].status,
//       updated_by,
//       updated_at: '2025-08-12T05:30:07.000Z'
//     };

//     phoneNumbers[numberIndex] = updatedNumber;

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'update',
//       'phone_number',
//       {
//         numberUuid: uuid,
//         phone_number: updatedNumber.phone_number,
//         changes: { product_code, status },
//         updated_by
//       },
//       req.ip
//     );

//     res.json({
//       success: true,
//       number: updatedNumber,
//       message: 'Phone number updated successfully'
//     });

//   } catch (error) {
//     console.error('Error updating phone number:', error);
//     res.status(500).json({
//       error: 'Failed to update phone number',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Get phone number list by company
// app.get('/internal/company/number/list', authMiddleware, (req, res) => {
//   try {
//     const { company_id } = req.query;

//     if (!company_id) {
//       return res.status(400).json({
//         error: 'company_id parameter is required'
//       });
//     }

//     // Find phone numbers for the company
//     const companyNumbers = phoneNumbers.filter(num => num.company_id === company_id);

//     // Add product information
//     const numbersWithProducts = companyNumbers.map(num => ({
//       ...num,
//       product: products.find(p => p.code === num.product_code)
//     }));

//     res.json({
//       success: true,
//       numbers: numbersWithProducts,
//       total: numbersWithProducts.length,
//       company_id
//     });

//   } catch (error) {
//     console.error('Error fetching phone number list:', error);
//     res.status(500).json({
//       error: 'Failed to fetch phone number list',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // ---------------------------
// // Legacy Routes (for backward compatibility)
// // ---------------------------

// // Get employees (legacy route)
// app.get('/user/employees', (req, res) => {
//   try {
//     const searchQuery = req.query.q || '';
//     let filteredEmployees = employees;

//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       filteredEmployees = employees.filter((emp) => {
//         return (
//           (emp.username && emp.username.toLowerCase().includes(query)) ||
//           (emp.firstname && emp.firstname.toLowerCase().includes(query)) ||
//           (emp.lastname && emp.lastname.toLowerCase().includes(query)) ||
//           (emp.job_title && emp.job_title.toLowerCase().includes(query)) ||
//           (emp.department && emp.department.toLowerCase().includes(query)) ||
//           (emp.email && emp.email.toLowerCase().includes(query)) ||
//           (emp.phone && emp.phone.toLowerCase().includes(query)) ||
//           (emp.registerNumber && emp.registerNumber.toLowerCase().includes(query))
//         );
//       });
//     }

//     res.json({ 
//       emps: filteredEmployees,
//       total: filteredEmployees.length,
//       query: searchQuery
//     });

//   } catch (error) {
//     console.error('Error fetching employees:', error);
//     res.status(500).json({ 
//       error: 'Failed to fetch employees',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Update employee (legacy route)
// app.put('/admin/users/employee/:id', authMiddleware, (req, res) => {
//   try {
//     const { id } = req.params;
//     const { job_title, department, status, updated_by } = req.body;

//     // Find employee by ID (support both numeric ID and UUID)
//     const employeeIndex = employees.findIndex(emp => 
//       emp.id === parseInt(id) || emp._id === id || emp.uuid === id
//     );
    
//     if (employeeIndex === -1) {
//       return res.status(404).json({ error: 'Employee not found' });
//     }

//     const existingEmployee = { ...employees[employeeIndex] };

//     if (!updated_by) {
//       return res.status(400).json({ 
//         error: 'Validation failed',
//         message: 'updated_by field is required'
//       });
//     }

//     // Update employee
//     const updateData = {};
//     if (job_title !== undefined) updateData.job_title = job_title?.trim();
//     if (department !== undefined) updateData.department = department?.trim();
//     if (status !== undefined) updateData.status = status;
    
//     const updatedEmployee = {
//       ...employees[employeeIndex],
//       ...updateData,
//       updated_by: updated_by?.trim(),
//       updated_at: '2025-08-12T05:30:07.000Z',
//     };

//     if (updateData.job_title) {
//       updatedEmployee.position = updateData.job_title;
//     }

//     employees[employeeIndex] = updatedEmployee;

//     // Create audit log
//     createAuditLog(
//       req.admin.id,
//       'update',
//       'employee',
//       { 
//         employeeId: updatedEmployee.id,
//         employeeUuid: updatedEmployee.uuid,
//         username: updatedEmployee.username,
//         changes: updateData,
//         previousStatus: existingEmployee.status,
//         updatedBy: updated_by
//       },
//       req.ip
//     );

//     res.json({ 
//       emp: updatedEmployee,
//       message: 'Employee updated successfully'
//     });

//   } catch (error) {
//     console.error('Error updating employee:', error);
//     res.status(500).json({ 
//       error: 'Failed to update employee',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // Get products
// app.get('/api/products', (req, res) => {
//   res.json({ 
//     products: products,
//     total: products.length
//   });
// });

// // ---------------------------
// // Admin Management Routes
// // ---------------------------

// // Get all admins
// app.get('/api/admin/users', authMiddleware, (req, res) => {
//   try {
//     if (req.admin.role !== 'superadmin') {
//       return res.status(403).json({ error: 'Insufficient permissions' });
//     }

//     const safeAdmins = admins.map(admin => ({
//       ...admin,
//       password: undefined,
//       status: admin.status || 'active'
//     }));

//     res.json({ 
//       admins: safeAdmins,
//       total: safeAdmins.length,
//       superadmins: safeAdmins.filter(a => a.role === 'superadmin').length,
//       regularAdmins: safeAdmins.filter(a => a.role === 'admin').length
//     });

//   } catch (error) {
//     console.error('Error fetching admins:', error);
//     res.status(500).json({ 
//       error: 'Failed to fetch admins',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // ---------------------------
// // Audit Routes
// // ---------------------------

// // Get audit logs
// app.get('/api/audit', authMiddleware, (req, res) => {
//   try {
//     const { page = 1, limit = 50, type, action, admin_id } = req.query;
    
//     let filteredLogs = [...auditLogs];

//     // Apply filters
//     if (type) {
//       filteredLogs = filteredLogs.filter(log => log.type === type);
//     }
//     if (action) {
//       filteredLogs = filteredLogs.filter(log => log.action === action);
//     }
//     if (admin_id) {
//       filteredLogs = filteredLogs.filter(log => log.admin_id === parseInt(admin_id));
//     }

//     // Sort by timestamp (newest first)
//     filteredLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

//     // Pagination
//     const startIndex = (parseInt(page) - 1) * parseInt(limit);
//     const endIndex = startIndex + parseInt(limit);
//     const paginatedLogs = filteredLogs.slice(startIndex, endIndex);

//     res.json({
//       logs: paginatedLogs,
//       pagination: {
//         current: parseInt(page),
//         limit: parseInt(limit),
//         total: filteredLogs.length,
//         pages: Math.ceil(filteredLogs.length / parseInt(limit))
//       },
//       filters: { type, action, admin_id }
//     });

//   } catch (error) {
//     console.error('Error fetching audit logs:', error);
//     res.status(500).json({ 
//       error: 'Failed to fetch audit logs',
//       message: config.nodeEnv === 'development' ? error.message : 'Internal server error'
//     });
//   }
// });

// // ---------------------------
// // Error Handling
// // ---------------------------

// // Global error handler
// app.use((err, req, res, next) => {
//   console.error('Unhandled error:', err);
  
//   if (err.type === 'entity.too.large') {
//     return res.status(413).json({ 
//       error: 'Request entity too large',
//       message: 'The request payload is too large'
//     });
//   }

//   res.status(500).json({ 
//     error: 'Internal server error',
//     message: config.nodeEnv === 'development' ? err.message : 'Something went wrong'
//   });
// });

// // Handle 404 routes
// app.use('*', (req, res) => {
//   res.status(404).json({ 
//     error: 'Route not found',
//     message: `Cannot ${req.method} ${req.originalUrl}`
//   });
// });

// // ---------------------------
// // Graceful Shutdown
// // ---------------------------

// process.on('SIGTERM', () => {
//   console.log('SIGTERM received, shutting down gracefully');
//   process.exit(0);
// });

// process.on('SIGINT', () => {
//   console.log('SIGINT received, shutting down gracefully');
//   process.exit(0);
// });

// // ---------------------------
// // Start Server
// // ---------------------------

// const server = app.listen(config.port, () => {
//   console.log(`🚀 Mock Server running on port ${config.port}`);
//   console.log(`📝 Environment: ${config.nodeEnv}`);
//   console.log(`🌐 CORS Origins: ${config.origins.join(', ')}`);
//   console.log(`👥 Default Admin: SanaaAug / admin123`);
//   console.log(`👤 Basic Auth: admin / admin_password`);
//   console.log(`🏢 Companies: ${companies.length}`);
//   console.log(`👨‍💼 Employees: ${employees.length}`);
//   console.log(`📞 Phone Numbers: ${phoneNumbers.length}`);
//   console.log(`📊 Current Time: 2025-08-12 05:30:07 UTC`);
// });

// server.on('error', (error) => {
//   if (error.syscall !== 'listen') {
//     throw error;
//   }

//   switch (error.code) {
//     case 'EACCES':
//       console.error(`Port ${config.port} requires elevated privileges`);
//       process.exit(1);
//       break;
//     case 'EADDRINUSE':
//       console.error(`Port ${config.port} is already in use`);
//       process.exit(1);
//       break;
//     default:
//       throw error;
//   }
// });

// module.exports = app;