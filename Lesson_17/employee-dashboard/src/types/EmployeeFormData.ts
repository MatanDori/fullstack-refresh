import type { Employee } from "./Employee";

export type EmployeeFormData = Omit<Employee, "id">;//מניעת שכפול