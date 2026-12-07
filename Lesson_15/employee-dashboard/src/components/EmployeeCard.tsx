import type { Employee } from "../types/Emploee";

type EmployeeCardProps = {
  readonly employee: Employee;
};

function EmployeeCard({ employee }: EmployeeCardProps) {

  const activeColor = employee.isActive? "green": "red";
  const initials = employee.name.split(" ").filter(Boolean).map(word => word.charAt(0)).slice(0, 2).join("").toUpperCase();

  return (
    <div className="employee-card">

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
      <p className="employee-department">
        {employee.department}
      </p>
      <p className="employee-status" style={{ color: activeColor }}>
        ● {employee.isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

export default EmployeeCard;