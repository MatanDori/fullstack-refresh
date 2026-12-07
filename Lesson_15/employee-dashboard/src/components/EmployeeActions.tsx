function EmployeeActions() {
  const searchPlaceholder = "Search employee";
  const isDisabled = false;

  function handleAddEmployee() {
    console.log("Employee added");
  }

  return (
    <div className="employee-actions">
      <input type="text" placeholder={searchPlaceholder} aria-label="Search employee"/>

      <button type="button" disabled={isDisabled} onClick={handleAddEmployee}>
        + Add Employee
      </button>
    </div>
  );
}

export default EmployeeActions;