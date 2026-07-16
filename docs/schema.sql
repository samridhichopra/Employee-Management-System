-- ============================================================
-- Employee Management System - Database Schema (MySQL 8+)
-- ============================================================

CREATE DATABASE IF NOT EXISTS ems_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE ems_db;

-- ------------------------------------------------------------
-- Table: departments
-- ------------------------------------------------------------
CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: users  (login / auth accounts)
-- One user account can optionally be linked to one employee record
-- ------------------------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,          -- bcrypt hash
  role ENUM('ADMIN', 'USER') NOT NULL DEFAULT 'USER',
  avatar_url VARCHAR(255) DEFAULT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  refresh_token VARCHAR(512) DEFAULT NULL, -- for session/logout handling
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: employees
-- ------------------------------------------------------------
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20) DEFAULT NULL,
  designation VARCHAR(100) DEFAULT NULL,
  department_id INT DEFAULT NULL,
  salary DECIMAL(12, 2) DEFAULT 0.00,
  date_of_joining DATE DEFAULT NULL,
  status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
  gender ENUM('MALE', 'FEMALE', 'OTHER') DEFAULT NULL,
  address VARCHAR(255) DEFAULT NULL,
  created_by INT DEFAULT NULL,             -- user id who created this record
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  CONSTRAINT fk_employee_department
    FOREIGN KEY (department_id) REFERENCES departments(id)
    ON DELETE SET NULL ON UPDATE CASCADE,

  CONSTRAINT fk_employee_created_by
    FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Indexes to speed up search / filter / sort operations
CREATE INDEX idx_employees_department ON employees(department_id);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_employees_name ON employees(first_name, last_name);

-- ------------------------------------------------------------
-- Seed data
-- ------------------------------------------------------------
INSERT INTO departments (name, description) VALUES
  ('Engineering', 'Product development and technology'),
  ('Human Resources', 'Recruitment and employee relations'),
  ('Sales', 'Business development and client acquisition'),
  ('Finance', 'Accounting and financial planning');

-- Default admin user
-- Password (plaintext for reference only): Admin@123
-- Actual bcrypt hash should be generated at runtime via /api/auth/register
-- or the provided seed script (see backend/utils/seedAdmin.js)
