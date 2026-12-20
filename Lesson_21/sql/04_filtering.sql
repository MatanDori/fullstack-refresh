-- Retrieve active employees hired during 2023
SELECT *
FROM employees
WHERE hire_date BETWEEN '2023-01-01' AND '2023-12-31'
  AND is_active = TRUE;

-- הצגת כל העובדים הפעילים לפי סדר אלפביתי של שמותיהם
SELECT *
FROM employees
WHERE is_active = TRUE
ORDER BY name ASC;


-- הצגת חמשת העובדים בעלי המשכורת הנמוכה ביותר
SELECT name, salary
FROM employees
ORDER BY salary ASC
LIMIT 5;


-- הצגת שלושת העובדים הפעילים בעלי המשכורת
-- הגבוהה ביותר במחלקה מספר 1
SELECT name, salary
FROM employees
WHERE department_id = 1
  AND is_active = TRUE
ORDER BY salary DESC
LIMIT 3;


-- הצגת ארבע רשומות החל מהרשומה החמישית
-- לאחר מיון לפי מזהה העובד בסדר עולה
SELECT *
FROM employees
ORDER BY id ASC
LIMIT 4 OFFSET 4;