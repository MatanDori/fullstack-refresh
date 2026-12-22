-- יצירת סביבת תרגול ליום 22
CREATE DATABASE IF NOT EXISTS employee_management_v2;

USE employee_management_v2;

-- יצירת טבלת הפרויקטים
CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    start_date DATE NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- יצירת טבלת קישור בין עובדים לפרויקטים
CREATE TABLE employee_projects (
    employee_id INT NOT NULL,
    project_id INT NOT NULL,
    joined_at DATE NOT NULL,

    -- מפתח ראשי מורכב המונע כפילות בשיוך עובד לפרויקט
    PRIMARY KEY (employee_id, project_id),

    -- קישור לטבלת העובדים
    FOREIGN KEY (employee_id)
        REFERENCES employees(id),

    -- קישור לטבלת הפרויקטים
    FOREIGN KEY (project_id)
        REFERENCES projects(id)
);

SELECT DATABASE();

DESCRIBE employee_projects;

-- הזנת פרויקטים למערכת
INSERT INTO projects (name, start_date)
VALUES
    ('Dashboard', '2026-01-01'),
    ('Mobile App', '2026-03-01'),
    ('Data Platform', '2026-05-01');

-- בדיקת הפרויקטים והמזהים שנוצרו
SELECT * FROM projects;

-- שיוך עובדים למספר פרויקטים
INSERT INTO employee_projects
    (employee_id, project_id, joined_at)
VALUES
    (1, 1, '2026-01-10'),
    (1, 2, '2026-03-15'),
    (3, 1, '2026-01-15'),
    (3, 3, '2026-05-10'),
    (5, 2, '2026-03-20'),
    (5, 3, '2026-05-15');

    -- הצגת העובדים והפרויקטים שאליהם הם משויכים
SELECT
    e.name AS employee_name,
    p.name AS project_name,
    ep.joined_at
FROM employee_projects AS ep
INNER JOIN employees AS e
    ON ep.employee_id = e.id
INNER JOIN projects AS p
    ON ep.project_id = p.id
ORDER BY e.name;

-- הצג את שמות כל העובדים המשתתפים בפרויקט Dashboard
SELECT
    e.name AS employee_name
FROM employee_projects AS ep
INNER JOIN employees AS e
    ON ep.employee_id = e.id
INNER JOIN projects AS p
    ON ep.project_id = p.id
WHERE p.name = 'Dashboard';
-- הצג את שם כל פרויקט ואת מספר העובדים המשויכים אליו, כולל פרויקטים ללא עובדים.
SELECT
    p.name AS project_name,
    COUNT(ep.employee_id) AS employee_count 
FROM projects AS p
LEFT JOIN employee_projects AS ep
    ON p.id = ep.project_id
GROUP BY p.id;
