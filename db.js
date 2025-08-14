require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;


// CREATE TABLE companies (
// 	id SERIAL PRIMARY KEY,
// 	company_name VARCHAR(255) UNIQUE NOT NULL,
// 	company_id VARCHAR(255) UNIQUE NOT NULL
// );


// CREATE TABLE admins (
//   id SERIAL PRIMARY KEY,
//   username VARCHAR(50) UNIQUE NOT NULL,
//   password_hash TEXT NOT NULL, -- use bcrypt for hashing
//   role VARCHAR(30) NOT NULL DEFAULT 'admin',
//   company_id VARCHAR(255) REFERENCES companies(company_id)
// );

// CREATE TABLE audit_logs (
//   id SERIAL PRIMARY KEY,
//   admin_id INTEGER REFERENCES admins(id),
//   action VARCHAR(255) NOT NULL,
//   type VARCHAR(10) NOT NULL,
//   details TEXT,
//   ip_address VARCHAR(45),
//   created_at TIMESTAMPTZ DEFAULT NOW(),
//   company_id VARCHAR(255) REFERENCES companies(company_id)
// );
