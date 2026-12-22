USE employee_management_v2;

INSERT INTO departments (name, location)
VALUES
    ('Development', 'Tel Aviv'),
    ('QA', 'Haifa'),
    ('Operations', 'Jerusalem'),
    ('HR', 'Tel Aviv'),
    ('Finance', 'Haifa');

INSERT INTO roles (name)
VALUES
    ('Developer'),
    ('QA Engineer'),
    ('Team Lead'),
    ('Analyst'),
    ('HR Manager');

INSERT INTO employees
    (name, department_id, role_id, salary, is_active, hire_date)
VALUES
    ('Daniel Cohen', 1, 1, 18000, TRUE, '2022-01-15'),
    ('Dana Levi', 2, 2, 14000, TRUE, '2023-03-10'),
    ('David Green', 1, 3, 25000, TRUE, '2020-06-20'),
    ('Alex Smith', 3, 4, 12000, FALSE, '2021-09-01'),
    ('Noa Miller', 1, 1, 19500, TRUE, '2023-02-12'),
    ('Tom Wilson', 2, 2, 13500, FALSE, '2022-11-08'),
    ('Sarah Brown', 4, 5, 17000, TRUE, '2021-04-18'),
    ('Michael Rose', 1, 1, 21000, TRUE, '2024-01-10'),
    ('Emma White', 3, 4, 15000, TRUE, '2023-07-20'),
    ('James Taylor', 2, 3, 22000, TRUE, '2020-05-12'),
    ('Rachel Adams', 4, 5, 16000, FALSE, '2022-02-28'),
    ('Adam Johnson', 1, 1, 18000, TRUE, '2024-08-01');
