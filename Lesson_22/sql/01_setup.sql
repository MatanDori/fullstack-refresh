CREATE DATABASE IF NOT EXISTS employee_management_v2;

USE employee_management_v2;

SELECT DATABASE();

CREATE TABLE departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    location VARCHAR(100) NOT NULL
);

SHOW TABLES;

DESCRIBE departments;

CREATE TABLE role (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
);
RENAME TABLE role TO roles;

CREATE TABLE employees (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    department_id INT NOT NULL,
    role_id INT NOT NULL,
    salary DECIMAL(10,2) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    hire_date DATE NOT NULL,
    FOREIGN KEY (department_id)
    REFERENCES departments(id),
    FOREIGN KEY (role_id)
    REFERENCES roles(id)
);