import type { Employee } from "../types/Employee";
import { Link } from "react-router";

type EmployeeCardProps = {
  readonly employee: Employee;
  readonly onDeleteEmployee: (id: number) => void;
  readonly onToggleEmployeeStatus: (id: number) => void;
};

function EmployeeCard({
  employee,
  onDeleteEmployee,
  onToggleEmployeeStatus
}: EmployeeCardProps) {

  const activeColor = employee.isActive ? "green" : "red";

  const initials = employee.name
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="employee-card">

      {/* Employee header */}
      <div className="employee-card-header">
        <div className="employee-avatar">
          {initials}
        </div>

        <div>
          <h3>{employee.name}</h3>
          <p className="employee-role">
            {employee.role}
          </p>
        </div>
      </div>

      {/* Employee department */}
      <p className="employee-department">
        {employee.department}
      </p>

      {/* Employee status */}
      <p
        className="employee-status"
        style={{ color: activeColor }}
      >
        ● {employee.isActive ? "Active" : "Inactive"}
      </p>

      {/* Employee actions */}
      <div className="employee-card-actions">

        <Link
          to={`/employees/${employee.id}`}
          className="details-link"
        >
          View Details
        </Link>

        <button
          type="button"
          className="status-button"
          onClick={() => onToggleEmployeeStatus(employee.id)}
        >
          Change Status
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteEmployee(employee.id)}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default EmployeeCard;