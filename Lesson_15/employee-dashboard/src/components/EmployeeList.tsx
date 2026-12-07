import type { Employee } from "../types/Emploee";
import EmployeeCard from "./EmployeeCard";

type EmployeeListProps = {
  readonly employees: Employee[];
};

function EmployeeList({ employees }: EmployeeListProps) {
  return (
    <>
      <h2 className="employee-list-title">
        Employees
      </h2>
      <div className="employee-grid">
        {employees.map(employee => (
          <EmployeeCard key={employee.id} employee={employee} />
        ))}
      </div>
    </>
  );
}

export default EmployeeList;