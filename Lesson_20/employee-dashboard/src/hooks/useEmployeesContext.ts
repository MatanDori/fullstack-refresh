import { useContext } from 'react';
import { EmployeesContext } from '../context/EmployeesContext';

export function useEmployeesContext() {
  // Consume the context
const employeeData = useContext(EmployeesContext);
  // Validate that the context is available
if (employeeData === null) {
    throw new Error("EmployeesProvider is missing");
  }
  // Return the shared employee data
  return employeeData;

}