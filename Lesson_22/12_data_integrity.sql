USE employee_management_v2;

-- הוספת אילוץ המונע הזנת משכורת שלילית
ALTER TABLE employees
ADD CONSTRAINT chk_salary
CHECK (salary >= 0);

-- הוספת אילוץ המאפשר רק ערכי סטטוס 0 או 1
ALTER TABLE projects
ADD CONSTRAINT chk_active
CHECK (is_active IN (0, 1));



-- הסרת המפתח הזר הקיים
ALTER TABLE employee_projects
DROP FOREIGN KEY employee_projects_ibfk_2;

-- הגדרת מפתח זר חדש עם CASCADE
ALTER TABLE employee_projects
ADD CONSTRAINT fk_employee_projects_project
FOREIGN KEY (project_id)
REFERENCES projects(id)
ON DELETE CASCADE;

-- בדיקת ההגדרה המעודכנת
SHOW CREATE TABLE employee_projects;