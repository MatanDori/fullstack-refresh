-- Retrieve employees belonging to departments 1, 3, or 4
SELECT *
FROM employees
WHERE department_id IN (1, 3, 4);


-- Retrieve employees earning between 14000 and 20000
-- Both boundaries are inclusive
SELECT *
FROM employees
WHERE salary >= 14000 AND salary <= 20000;


-- Alternative syntax using BETWEEN
SELECT *
FROM employees
WHERE salary BETWEEN 14000 AND 20000;


-- Retrieve employees whose names start with the letter D
-- The % wildcard matches zero or more characters
SELECT *
FROM employees
WHERE name LIKE 'D%';



