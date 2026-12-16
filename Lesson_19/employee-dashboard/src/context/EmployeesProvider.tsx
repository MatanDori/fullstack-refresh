import type { ReactNode } from "react";
import { useEmployees } from "../hooks/useEmployees";
import { EmployeesContext } from "./EmployeesContext";

type EmployeesProviderProps = {
  readonly children: ReactNode;
};

export function EmployeesProvider({children}: EmployeesProviderProps) {

  const employeeData = useEmployees();

  return (
    <EmployeesContext.Provider value={employeeData}>
      {children}
    </EmployeesContext.Provider>
  );
}
