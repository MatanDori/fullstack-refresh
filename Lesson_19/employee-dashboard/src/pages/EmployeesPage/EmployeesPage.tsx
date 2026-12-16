
import EmployeeStats from "../../components/EmployeeStats";
import Header from "../../components/Header";
import EmployeeActions from "../../components/EmployeeActions";
import Card from "../../components/Card";
import EmployeeList from "../../components/EmployeeList";
import { useState } from "react";
import type { StatusFilter } from "../../types/StatusFilter";
import AddEmployeeForm from "../../components/AddEmployeeForm";
import type { EmployeeFormData } from "../../types/EmployeeFormData";
import type { Employee } from "../../types/Employee";
import LifecycleDemo from "../../components/LifecycleDemo";
import './EmployeesPage.css';
import { useAppDispatch, useAppSelector} from '../../store/hooks';
import { addEmployee, deleteEmployee, toggleEmployeeStatus} from '../../features/employees/employeesSlice';

function EmployeesPage() {

  // Redux state
  const employees = useAppSelector(
    state => state.employees.items
  );

  const isLoading = useAppSelector(
    state => state.employees.isLoading
  );

  const error = useAppSelector(
    state => state.employees.error
  );

  const dispatch = useAppDispatch();

  // Local state
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [showLifecycleDemo, setShowLifecycleDemo] = useState(false);

  // Filter employees
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && employee.isActive) ||
      (statusFilter === "inactive" && !employee.isActive);

    return matchesSearch && matchesStatus;
  });

  // Derived state
  const employeeCount = employees.length;

  const activeEmployees = employees.filter(
    employee => employee.isActive).length;

  const departmentCount = new Set(
    employees.map(employee => employee.department)
  ).size;

  const companyName: string = "Tech Solutions";
  const location = "Tel Aviv";

  // Employee event handlers
  function handleAddEmployee(data: EmployeeFormData) {
    const newEmployee: Employee = {
      id: Date.now(),
      ...data
    };

    dispatch(addEmployee(newEmployee));
    handleCloseForm();
  }

  function handleDeleteEmployee(id: number) {
    dispatch(deleteEmployee(id));
  }

  function handleToggleEmployeeStatus(id: number) {
    dispatch(toggleEmployeeStatus(id));
  }

  // Search and filter handlers
  function handleSearchChange(value: string): void {
    setSearch(value);
  }

  function handleStatusFilterChange(value: StatusFilter): void {
    setStatusFilter(value);
  }

  // Form handlers
  function handleOpenForm(): void {
    setIsFormOpen(true);
  }

  function handleCloseForm(): void {
    setIsFormOpen(false);
  }

  // Lifecycle demo handler
  function handleToggleLifecycleDemo(): void {
    setShowLifecycleDemo(prev => !prev);
  }

  // Request status
  const isSuccess = !isLoading && error === null;

  return (
    <>
      <Header />

      <Card>
        <EmployeeStats
          companyName={companyName}
          employeeCount={employeeCount}
          activeEmployees={activeEmployees}
          departmentCount={departmentCount}
          location={location}
        />
      </Card>

      {isSuccess && (
        <Card>
          <EmployeeActions
            onOpenForm={handleOpenForm}
            search={search}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterChange}
          />
        </Card>
      )}

      {isFormOpen && (
        <Card>
          <AddEmployeeForm
            onCancel={handleCloseForm}
            onSubmit={handleAddEmployee}
          />
        </Card>
      )}

      <Card>
        {isLoading && (
          <p>Loading employees...</p>
        )}

        {!isLoading && error && (
          <p>{error}</p>
        )}

        {isSuccess && employees.length === 0 && (
          <p>No employees available</p>
        )}

        {isSuccess &&
          employees.length > 0 &&
          filteredEmployees.length === 0 && (
            <p>No matching employees found</p>
          )}

        {isSuccess && filteredEmployees.length > 0 && (
          <EmployeeList
            employees={filteredEmployees}
            onDeleteEmployee={handleDeleteEmployee}
            onToggleEmployeeStatus={handleToggleEmployeeStatus}
          />
        )}
      </Card>

      <Card>
        <button
          type="button"
          onClick={handleToggleLifecycleDemo}
        >
          Toggle Lifecycle Demo
        </button>
      </Card>

      {showLifecycleDemo && (
        <Card>
          <LifecycleDemo />
        </Card>
      )}
    </>
  );
}

export default EmployeesPage;
