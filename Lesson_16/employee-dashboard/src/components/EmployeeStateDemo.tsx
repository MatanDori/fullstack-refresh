import { useState } from "react";
import type { Employee } from "../types/Employee";

function EmployeeStateDemo() {
  const [employee, setEmployee] = useState<Employee>({
    id: 1,
    name: "Daniel Cohen",
    role: "Developer",
    department: "Development",
    isActive: true
  });

  function handleToggleStatus() {
    // TODO: Toggle employee status
    setEmployee(prevEmployee => ({
        ...prevEmployee,
        isActive: !prevEmployee.isActive
    }))
  }

  function handlePromote() {
    // TODO: Change role to Team Lead
    setEmployee(prevEmployee => ({
        ...prevEmployee,
        role: "Team Lead"
    }))
  }

  return (
    <div>
      <h2>Employee State Demo</h2>

      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
      <p>Department: {employee.department}</p>

      <p>
        Status: {employee.isActive ? "Active" : "Inactive"}
      </p>

      <button onClick={handleToggleStatus}>
        Change Status
      </button>

      <button onClick={handlePromote}>
        Promote Employee
      </button>
    </div>
  );
}

export default EmployeeStateDemo;