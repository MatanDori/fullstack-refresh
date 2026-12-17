import type { Employee } from '../types/Employee';

export type EmployeeAction =
  | { type: "SET_EMPLOYEES"; payload: Employee[] }
  | { type: "ADD_EMPLOYEE"; payload: Employee }
  | { type: "DELETE_EMPLOYEE"; payload: number }
  | { type: "TOGGLE_EMPLOYEE_STATUS"; payload: number };

  export function employeesReducer(
  state: Employee[],
  action: EmployeeAction): Employee[] {
  switch (action.type) {
    case "SET_EMPLOYEES":
  return action.payload;
    case "ADD_EMPLOYEE":
  return [...state, action.payload];
  case "DELETE_EMPLOYEE":
  return state.filter(employee => employee.id !== action.payload);
  case "TOGGLE_EMPLOYEE_STATUS":
    return state.map(employee => employee.id === action.payload
      ? { ...employee, isActive: !employee.isActive } : employee);

    default:
      return state;
  }
}
