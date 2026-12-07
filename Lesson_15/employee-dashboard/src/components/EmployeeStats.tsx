type EmployeeStatsProps = {
  readonly employeeCount: number;
  readonly activeEmployees: number;
  readonly departmentCount: number;
  readonly companyName: string;
  readonly location?: string;
};

function EmployeeStats({
  employeeCount,
  activeEmployees,
  departmentCount,
  companyName,
  location = "Unknown"
}: EmployeeStatsProps) {

  const companyStatus = activeEmployees > 0 ? "Operational" : "Inactive";
  const statusColor = activeEmployees > 0 ? "green" : "red";

  return (
    <>
      <div className="company-info">
        <h2>{companyName}</h2>
        <p>Location: {location}</p>
      </div>

      <div className="stats-grid">

        <div className="stat-item">
          <p>Total employees</p>
          <h2>{employeeCount}</h2>
        </div>

        <div className="stat-item">
          <p>Active employees</p>
          <h2 style={{ color: "green" }}>
            {activeEmployees}
          </h2>
        </div>

        <div className="stat-item">
          <p>Inactive employees</p>
          <h2 style={{ color: "red" }}>
            {employeeCount - activeEmployees}
          </h2>
        </div>

        <div className="stat-item">
          <p>Departments</p>
          <h2>{departmentCount}</h2>
        </div>

      </div>

      <p className="company-status" style={{ color: statusColor }}>
        ● {companyStatus}
      </p>

      {employeeCount === 0 && (<p className="status-message">No employees found</p>)}

      {employeeCount === activeEmployees && employeeCount > 0 && (<p className="status-message">
            All employees are active
          </p>
      )}
    </>
  );
}

export default EmployeeStats;