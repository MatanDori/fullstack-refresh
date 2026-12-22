-- הוספת עובד חדש למחלקת הפיתוח
INSERT INTO employees
    (name, department_id, role_id, salary, hire_date)
VALUES
    ('John Smith', 1, 1, 16500, '2026-12-20');

-- עדכון משכורת העובד שמזההו 1
UPDATE employees SET salary = 19000 WHERE id = 1;

-- עדכון התפקיד והמשכורת של עובד מסוים
UPDATE employees SET role_id = 3, salary = 23000 WHERE id = 1;

-- דוגמה להעלאת שכר של 10% לעובדי מחלקת הפיתוח
UPDATE employees SET salary = salary * 1.1 WHERE department_id = 1;

-- דוגמה למחיקת עובד לפי המזהה הייחודי שלו
DELETE FROM employees WHERE id = 13;

USE employee_management_v2;

-- הוספת עובד חדש למחלקת הפיתוח
-- המזהה נוצר אוטומטית והסטטוס מקבל ערך ברירת מחדל
INSERT INTO employees
    (name, department_id, role_id, salary, hire_date)
VALUES
    ('Ben Parker', 1, 1, 16000, '2026-12-20');

-- איתור המזהה של העובד שהתווסף
SELECT LAST_INSERT_ID();

-- בדיקת פרטי העובד לפני ביצוע שינויים
SELECT * FROM employees WHERE id = 13;

-- עדכון משכורת ותפקיד של העובד
UPDATE employees SET salary = 18500, role_id = 3 WHERE id = 13;

-- שינוי סטטוס העובד ללא פעיל
UPDATE employees SET is_active = FALSE WHERE id = 13;

-- בדיקת פרטי העובד לאחר העדכון
SELECT * FROM employees WHERE id = 13;

-- מחיקת העובד לפי המזהה הייחודי שלו
DELETE FROM employees WHERE id = 13;

-- וידוא שהעובד נמחק בהצלחה
SELECT * FROM employees WHERE id = 13;