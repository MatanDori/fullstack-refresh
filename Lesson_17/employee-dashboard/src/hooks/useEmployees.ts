import { useState, useEffect } from 'react';
import type { Employee } from '../types/Employee';
import { fetchEmployees } from '../services/employeeService';
import type { EmployeeFormData } from "../types/EmployeeFormData";


export function useEmployees() {
  // Employee state and logic
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function addEmployee(data: EmployeeFormData) {
    const newEmployee: Employee = {
      id: Date.now(),
      ...data
    };
    setEmployees(prevEmployees =>
      [...prevEmployees, newEmployee]);
  }

  function deleteEmployee(id: number) {
    setEmployees(prevEmployees => prevEmployees.filter(employee => employee.id !== id));
  }

  function toggleEmployeeStatus(id: number) {
    setEmployees(prevEmployees => prevEmployees.map(employee => employee.id === id
      ? { ...employee, isActive: !employee.isActive } : employee));
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadEmployees(): Promise<void> {
      try {
        // Fetch employees
        const fetchedEmployees = await fetchEmployees(controller.signal);
        // Update state only if the request was not canceled
        if (!controller.signal.aborted) {
          setEmployees(fetchedEmployees);
          setError(null);
        }

      } catch (error) {
        // Report only relevant errors
        if (!controller.signal.aborted) {
          setError("Failed to load employees");
          console.error("Error fetching employees:", error);
        }
      }
      finally {
        if (!controller.signal.aborted) {
          // Update loading state to false
          setIsLoading(false);
        }
      }
    }

    loadEmployees();

    return () => {
      controller.abort();
    };
  }, []);
  return {
    employees,
    isLoading,
    error,
    addEmployee,
    deleteEmployee,
    toggleEmployeeStatus
  };
}