-- ספירת כלל העובדים במערכת
SELECT COUNT(*) AS total_employees
FROM employees;
-- ספירת העובדים הפעילים בלבד
SELECT COUNT(*) AS active_employees
FROM employees
WHERE is_active = TRUE;
-- חישוב סך משכורות העובדים
SELECT SUM(salary) AS total_salary
FROM employees;
-- חישוב המשכורת הממוצעת
SELECT AVG(salary) AS average_salary
FROM employees;
-- הצגת המשכורת הנמוכה והגבוהה ביותר
SELECT
    MIN(salary) AS lowest_salary,
    MAX(salary) AS highest_salary
FROM employees;

-- ספירת העובדים הלא פעילים
SELECT COUNT(*) AS inactive_employees
FROM employees
WHERE is_active = FALSE;

-- חישוב המשכורת הממוצעת במחלקה מספר 1
SELECT AVG(salary) AS average_salary_d1
FROM employees
WHERE department_id = 1;

-- חישוב סך המשכורות של העובדים הפעילים בלבד
SELECT SUM(salary) AS total_active_salary
FROM employees
WHERE is_active = TRUE;

-- ספירת המחלקות הייחודיות המיוצגות בטבלת העובדים
SELECT COUNT(DISTINCT department_id) AS unique_departments
FROM employees;

-- הצגת סטטיסטיקות כלליות על העובדים בשאילתה אחת
SELECT
    COUNT(*) AS total_employees,
    MIN(salary) AS lowest_salary,
    MAX(salary) AS highest_salary,
    AVG(salary) AS average_salary
FROM employees;


