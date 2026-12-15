import { useState, useEffect, useCallback, useMemo, useReducer } from 'react';
import type { Employee } from '../types/Employee';
import { fetchEmployees } from '../services/employeeService';
import type { EmployeeFormData } from "../types/EmployeeFormData";
import { employeesReducer } from '../reducers/employeesReducer';

export function useEmployees() {
  // Employee state and logic
  const [employees, dispatch] = useReducer(employeesReducer, []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

const addEmployee = useCallback((data: EmployeeFormData) => {
  const newEmployee: Employee = {
    id: Date.now(),
    ...data
  };

  dispatch({
    type: "ADD_EMPLOYEE",
    payload: newEmployee
  });
}, []);

  const deleteEmployee = useCallback((id: number) => {
    dispatch({
      type: "DELETE_EMPLOYEE",
      payload: id
    });
  }, []);

  const toggleEmployeeStatus = useCallback((id: number) => {
    dispatch({
      type: "TOGGLE_EMPLOYEE_STATUS",
      payload: id
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEmployees(): Promise<void> {
      try {
        // Fetch employees
        const fetchedEmployees = await fetchEmployees(controller.signal);
        // Update state only if the request was not canceled
        if (!controller.signal.aborted) {
          dispatch({
            type: "SET_EMPLOYEES",
            payload: fetchedEmployees
          });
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
  const employeeData = useMemo(() => {
  return {
    employees,
    isLoading,
    error,
    addEmployee,
    deleteEmployee,
    toggleEmployeeStatus
  };
}, [employees,
  isLoading,
  error,
  addEmployee,
  deleteEmployee,
  toggleEmployeeStatus]);
  return employeeData;
}