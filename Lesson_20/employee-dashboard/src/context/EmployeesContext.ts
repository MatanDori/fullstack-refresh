import { createContext } from "react";
import type { useEmployees } from "../hooks/useEmployees";

export type EmployeesContextType = ReturnType<typeof useEmployees>;
export const EmployeesContext = createContext<EmployeesContextType | null>(null);