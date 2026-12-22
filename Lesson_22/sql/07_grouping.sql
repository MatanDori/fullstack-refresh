-- ספירת העובדים בכל מחלקה
SELECT
department_id, COUNT(*) AS employee_count
FROM employees GROUP BY department_id;

-- חישוב סטטיסטיקות שכר עבור כל מחלקה
SELECT
    department_id,
    COUNT(*) AS employee_count,
    AVG(salary) AS average_salary,
    SUM(salary) AS total_salary
FROM employees
GROUP BY department_id;

-- ספירת העובדים הפעילים בכל מחלקה
SELECT
    department_id, COUNT(*) AS active_employees
FROM employees WHERE is_active = TRUE
GROUP BY department_id;

-- ספירת מספר העובדים בכל תפקיד
SELECT
    role_id,
    COUNT(*) AS employee_count
FROM employees GROUP BY role_id;

-- חישוב המשכורת הממוצעת והגבוהה ביותר בכל מחלקה
SELECT
    department_id,
    AVG(salary) AS average_salary,
    MAX(salary) AS max_salary
FROM employees GROUP BY department_id;

-- ספירת העובדים הלא פעילים בכל מחלקה
SELECT
    department_id,
    COUNT(*) AS inactive_employees
FROM employees WHERE is_active = FALSE GROUP BY department_id;

-- הצגת מחלקות שבהן לפחות שלושה עובדים
SELECT
    department_id,
    COUNT(*) AS employee_count
FROM employees GROUP BY department_id HAVING COUNT(*) >= 3;

-- הצגת מחלקות שבהן לפחות שלושה עובדים פעילים
SELECT
    department_id,
    COUNT(*) AS active_employees
FROM employees WHERE is_active = TRUE 
GROUP BY department_id HAVING COUNT(*) >= 3;

-- הצגת מחלקות שבהן המשכורת הממוצעת גבוהה מ-16000
SELECT
    department_id,
    AVG(salary) AS average_salary
FROM employees GROUP BY department_id
HAVING average_salary > 16000;

-- הצגת תפקידים שבהם מועסקים לפחות שלושה עובדים
SELECT
    role_id, COUNT(*) AS employee_count
FROM employees GROUP BY role_id
HAVING COUNT(*) >= 3;

-- הצגת מחלקות שבהן לפחות שני עובדים פעילים
-- חישוב מספר העובדים הפעילים והמשכורת הממוצעת שלהם
-- מיון לפי המשכורת הממוצעת בסדר יורד
SELECT
    department_id,
    COUNT(*) AS active_employees,
    AVG(salary) AS average_salary
FROM employees WHERE is_active = TRUE
GROUP BY department_id HAVING COUNT(*) >= 2
ORDER BY average_salary DESC;
