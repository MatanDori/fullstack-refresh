import type { Employee } from "../types/Employee";
import EmployeeCard from "./EmployeeCard";

type EmployeeListProps = {
  readonly employees: Employee[];
   readonly onDeleteEmployee: (id: number) => void;
   readonly onToggleEmployeeStatus: (id: number) => void;
};

function EmployeeList({ employees , onDeleteEmployee, onToggleEmployeeStatus }: EmployeeListProps) {
  return (
    <>
      <h2 className="employee-list-title">Employees</h2>
      <div className="employee-grid">
        {employees.map(employee => (<EmployeeCard key={employee.id} employee={employee} onDeleteEmployee={onDeleteEmployee} 
        onToggleEmployeeStatus = {onToggleEmployeeStatus} />
        ))}
      </div>
    </>
  );
}

export default EmployeeList;