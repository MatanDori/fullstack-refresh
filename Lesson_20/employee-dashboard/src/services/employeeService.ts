import type { Employee } from "../types/Employee";
import type { EmployeeFormData } from "../types/EmployeeFormData";

const API_URL = "http://localhost:3000/employees";

export async function fetchEmployees(
  signal?: AbortSignal
): Promise<Employee[]> {

  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  const employees: Employee[] = await response.json();

  return employees;
}

export async function createEmployee(
  data: EmployeeFormData
): Promise<Employee> {

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("Failed to create employee");
  }

  return await response.json();
}

export async function deleteEmployee(id: number): Promise<void> {
  // TODO: Send DELETE request
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  // TODO: Check response status
  if (!response.ok) {
    throw new Error("Failed to delete employee");
  } 
}

export async function updateEmployeeStatus(
  id: number,
  isActive: boolean
): Promise<Employee> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ isActive })
  });
  if (!response.ok) {
    throw new Error("Failed to update employee status");
  } 
  return await response.json();
}