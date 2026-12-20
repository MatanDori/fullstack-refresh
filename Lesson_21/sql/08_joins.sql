-- הצגת שמות העובדים ושמות המחלקות שלהם
SELECT
    employees.name AS employee_name,
    departments.name AS department_name
FROM employees INNER JOIN departments
ON employees.department_id = departments.id;

-- חיבור עובדים למחלקות באמצעות כינויים לטבלאות
SELECT
    e.name AS employee_name,
    d.name AS department_name
FROM employees AS e INNER JOIN departments AS d ON e.department_id = d.id;

-- הצגת שם העובד, המחלקה והתפקיד שלו
SELECT
    e.name AS employee_name,
    d.name AS department_name,
    r.name AS role_name
FROM employees AS e INNER JOIN departments AS d ON e.department_id = d.id
INNER JOIN roles AS r ON e.role_id = r.id;

-- הצגת שמות העובדים ושמות התפקידים שלהם
SELECT
    e.name AS employee_name,
    r.name AS role_name
FROM employees AS e INNER JOIN roles AS r ON e.role_id = r.id;

-- הצגת שם העובד, המחלקה והמשכורת
-- עבור עובדים פעילים בלבד
SELECT
    e.name AS employee_name,
    d.name AS department_name,
    e.salary AS employee_salary
FROM employees AS e INNER JOIN departments AS d
    ON e.department_id = d.id WHERE e.is_active = TRUE;

-- חיבור שלוש טבלאות להצגת פרטי העובדים
-- מיון לפי המשכורת מהגבוהה לנמוכה
SELECT
    e.name AS employee_name,
    d.name AS department_name,
    r.name AS role_name,
    e.salary AS employee_salary
FROM employees AS e INNER JOIN departments AS d
    ON e.department_id = d.id INNER JOIN roles AS r ON e.role_id = r.id 
ORDER BY employee_salary DESC;

-- הצגת כל המחלקות והעובדים המשויכים אליהן
-- כולל מחלקות שאין בהן עובדים
SELECT
    d.name AS department_name,
    e.name AS employee_name
FROM departments AS d LEFT JOIN employees AS e ON d.id = e.department_id;

-- הצגת כל המחלקות, כולל מחלקות ללא עובדים
SELECT
    d.name AS department_name,
    e.name AS employee_name
FROM employees AS e RIGHT JOIN departments AS d ON e.department_id = d.id;

-- ספירת מספר העובדים בכל מחלקה
-- כולל מחלקות ללא עובדים
SELECT
    d.name AS department_name,
    COUNT(e.id) AS employee_count
FROM departments AS d LEFT JOIN employees AS e ON d.id = e.department_id
GROUP BY d.id, d.name;

-- הצגת המשכורת הממוצעת בכל מחלקה
-- כולל מחלקות שאין בהן עובדים
SELECT
    d.name AS department_name,
    AVG(e.salary) AS average_salary
FROM departments AS d
LEFT JOIN employees AS e
    ON d.id = e.department_id
GROUP BY d.id, d.name;

-- הצגת מחלקות שלא משויכים אליהן עובדים
-- חיבור שמאלי שומר גם מחלקות ללא התאמה
SELECT
    d.name AS department_name
FROM departments AS d
LEFT JOIN employees AS e
    ON d.id = e.department_id
WHERE e.id IS NULL;