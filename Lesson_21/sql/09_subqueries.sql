-- חישוב השכר הממוצע בחברה
SELECT AVG(salary) FROM employees;

-- הצגת העובדים שמשכורתם גבוהה מהשכר הממוצע בחברה
SELECT
    name, salary
FROM employees
WHERE salary > ( SELECT AVG(salary) FROM employees);

USE employee_management;

-- ==========================================
-- Scalar Subqueries - שאילתות מקוננות
-- המחזירות ערך יחיד
-- ==========================================

-- הצגת העובדים שמשכורתם נמוכה מהשכר הממוצע בחברה
SELECT
    name,
    salary
FROM employees
WHERE salary < (
    SELECT AVG(salary)
    FROM employees
);

-- הצגת העובדים בעלי המשכורת הגבוהה ביותר בחברה
-- אם מספר עובדים חולקים את המשכורת הגבוהה ביותר,
-- כולם יופיעו בתוצאות
SELECT *
FROM employees
WHERE salary = (
    SELECT MAX(salary)
    FROM employees
);

-- הצגת כלל העובדים שמשכורתם גבוהה
-- מהשכר הממוצע במחלקה מספר 1
SELECT
    name,
    salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
    WHERE department_id = 1
);

-- הצגת עובדים השייכים למחלקות הממוקמות בתל אביב
SELECT
    name,
    department_id
FROM employees
WHERE department_id IN (
    SELECT id
    FROM departments
    WHERE location = 'Tel Aviv'
);

-- ==========================================
-- Multi-row Subqueries
-- שאילתות מקוננות המחזירות מספר ערכים
-- ==========================================

-- 1. הצגת העובדים השייכים למחלקות הממוקמות בחיפה
SELECT
    name,
    department_id
FROM employees
WHERE department_id IN (
    SELECT id
    FROM departments
    WHERE location = 'Haifa'
);

-- 2. הצגת עובדים שתפקידם מפתח או ראש צוות
-- ללא שימוש ידני במזהי התפקידים
SELECT
    name,
    role_id
FROM employees
WHERE role_id IN (
    SELECT id
    FROM roles
    WHERE name IN ('Developer', 'Team Lead')
);

-- 3. הצגת עובדים השייכים למחלקות מחוץ לתל אביב
SELECT
    name,
    department_id
FROM employees
WHERE department_id IN (
    SELECT id
    FROM departments
    WHERE location != 'Tel Aviv'
);

-- פתרון חלופי לשאילתה השלישית באמצעות NOT IN
SELECT
    name,
    department_id
FROM employees
WHERE department_id NOT IN (
    SELECT id
    FROM departments
    WHERE location = 'Tel Aviv'
);

-- הצגת עובדים שמרוויחים מעל ממוצע השכר במחלקתם
SELECT
    e.name,
    e.salary,
    e.department_id
FROM employees AS e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM employees AS e2
    WHERE e2.department_id = e.department_id
);

-- הצגת עובדים שמשכורתם נמוכה מממוצע השכר
-- של העובדים בעלי אותו תפקיד
SELECT
    e.name,
    e.salary,
    e.role_id
FROM employees AS e
WHERE e.salary < (
    SELECT AVG(e2.salary)
    FROM employees AS e2
    WHERE e2.role_id = e.role_id
);

-- הצגת העובדים בעלי המשכורת הגבוהה ביותר בכל מחלקה
-- אם מספר עובדים חולקים את השכר המרבי במחלקה,
-- כולם יופיעו בתוצאות
SELECT
    e.name,
    e.salary,
    e.department_id
FROM employees AS e
WHERE e.salary = (
    SELECT MAX(e2.salary)
    FROM employees AS e2
    WHERE e2.department_id = e.department_id
);
