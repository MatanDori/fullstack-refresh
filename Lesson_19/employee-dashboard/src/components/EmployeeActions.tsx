import type { ChangeEvent } from "react";
import type { StatusFilter } from "../types/StatusFilter";

type EmployeeActionsProps = {
  readonly onOpenForm: () => void;
  readonly search: string;
  readonly onSearchChange: (search: string) => void;
  readonly statusFilter: StatusFilter;
  readonly onStatusFilterChange: (value: StatusFilter) => void;
};

function EmployeeActions({onOpenForm,search, onSearchChange, statusFilter, onStatusFilterChange}: EmployeeActionsProps) {
  const searchPlaceholder = "Search employee";
  const isDisabled = false;

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    onSearchChange(event.currentTarget.value);
  }

  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>): void {
    onStatusFilterChange(event.currentTarget.value as StatusFilter);
  }

  return (
    <div className="employee-actions">
      <input type="text" placeholder={searchPlaceholder} aria-label="Search employee"
        value={search} onChange={handleSearch}/>

      <select className="status-filter" aria-label="Filter employees by status" value={statusFilter} 
      onChange={handleStatusChange}>
        <option value="all">All Employees</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <button type="button" disabled={isDisabled} onClick={onOpenForm}>
        + Add Employee
      </button>
    </div>
  );
}

export default EmployeeActions;