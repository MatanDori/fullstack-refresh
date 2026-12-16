import { employees } from "../data/employees.js";
import type { Employee } from "../types/Employee.js";

export function getEmployees(): Employee[] {
  return employees;
}