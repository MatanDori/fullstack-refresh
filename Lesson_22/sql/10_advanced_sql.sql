USE employee_management_v2;

-- הצגת האינדקסים הקיימים בטבלת העובדים
SHOW INDEX FROM employees;

-- בדיקת תוכנית הביצוע של חיפוש עובד לפי שם
EXPLAIN
SELECT *
FROM employees
WHERE name = 'Daniel Cohen';

-- יצירת אינדקס לחיפוש עובדים לפי שם
CREATE INDEX idx_employees_name
ON employees(name);

-- בדיקת תוכנית הביצוע לאחר הוספת האינדקס
EXPLAIN
SELECT *
FROM employees
WHERE name = 'Daniel Cohen';

SELECT
    e.name AS employee_name,
    d.name AS department_name,
    r.name AS role_name,
    e.salary
FROM employees AS e
INNER JOIN departments AS d
    ON e.department_id = d.id
INNER JOIN roles AS r
    ON e.role_id = r.id
WHERE e.is_active = TRUE
  AND e.salary > 15000
ORDER BY e.salary DESC;

SELECT
    d.name AS department_name,
    COUNT(e.id) AS employee_count,
    AVG(e.salary) AS average_salary,
    MAX(e.salary) AS max_salary
FROM departments AS d
LEFT JOIN employees AS e
    ON d.id = e.department_id
GROUP BY d.id, d.name
ORDER BY employee_count DESC;

SELECT
    e.name AS employee_name,
    d.name AS department_name,
    e.salary
FROM employees AS e
INNER JOIN departments AS d
    ON e.department_id = d.id
WHERE e.is_active = TRUE
  AND e.salary > (
      SELECT AVG(salary)
      FROM employees
  )
ORDER BY e.salary DESC;