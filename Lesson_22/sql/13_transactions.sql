USE employee_management_v2;

-- בדיקת המשכורת המקורית
SELECT id, name, salary
FROM employees
WHERE id = 1;

-- התחלת טרנזקציה
START TRANSACTION;

-- עדכון זמני של משכורת העובד
UPDATE employees
SET salary = 30000
WHERE id = 1;

-- בדיקת המשכורת לאחר העדכון
SELECT id, name, salary
FROM employees
WHERE id = 1;

-- ביטול השינויים שבוצעו בטרנזקציה
ROLLBACK;

-- בדיקת המשכורת לאחר הביטול
SELECT id, name, salary
FROM employees
WHERE id = 1;

USE employee_management_v2;

-- הצגת פרטי העובד לפני ביצוע השינויים
SELECT id, name, salary, role_id
FROM employees
WHERE id = 1;

-- הצגת השיוכים המקוריים של העובד לפרויקטים
SELECT *
FROM employee_projects
WHERE employee_id = 1;

-- התחלת טרנזקציה
START TRANSACTION;

-- עדכון משכורת העובד וקידומו לתפקיד ראש צוות
UPDATE employees
SET salary = 23000,
    role_id = 3
WHERE id = 1;

-- הסרת השיוך של העובד לפרויקט Dashboard
DELETE FROM employee_projects
WHERE employee_id = 1
  AND project_id = 1;

-- בדיקת פרטי העובד לאחר העדכון
SELECT id, name, salary, role_id
FROM employees
WHERE id = 1;

-- בדיקת השיוכים לאחר המחיקה
SELECT *
FROM employee_projects
WHERE employee_id = 1;

-- ביטול כלל השינויים שבוצעו בטרנזקציה
ROLLBACK;

-- וידוא שחזור המשכורת והתפקיד המקוריים
SELECT id, name, salary, role_id
FROM employees
WHERE id = 1;

-- וידוא שחזור השיוך לפרויקט
SELECT *
FROM employee_projects
WHERE employee_id = 1;



