export type Employee = {
  id: number;
  name: string;
  role: string;
  department: string;
  isActive: boolean;
};
export type EmployeeFormData = Omit<Employee, "id">;