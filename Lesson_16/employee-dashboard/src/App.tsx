import EmployeeStats from "./components/EmployeeStats";
import Header from "./components/Header";
import EmployeeActions from "./components/EmployeeActions";
import Card from "./components/Card";
import EmployeeList from "./components/EmployeeList";
import { employees as initialEmployees } from "./data/employees";
import { useState } from "react";
import type { Employee } from "./types/Employee";
import type { StatusFilter } from "./types/StatusFilter";
import AddEmployeeForm from "./components/AddEmployeeForm";
import type { EmployeeFormData } from "./types/EmployeeFormData";

function App() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const filteredEmployees = employees.filter(employee => {
  const matchesSearch = employee.name.toLowerCase().includes(search.toLowerCase().trim());
    const matchesStatus = statusFilter === "all" || (statusFilter === "active" && employee.isActive) ||
    (statusFilter === "inactive" && !employee.isActive);
    return matchesSearch && matchesStatus;
});
  const employeeCount = employees.length;
  const activeEmployees = employees.filter((employee) => employee.isActive).length;
  const departmentCount = new Set(employees.map(employee => employee.department)).size;
  const companyName: string = "Tech Solutions";
  const location = "Tel Aviv";

function handleAddEmployee(data: EmployeeFormData) {
  const newEmployee: Employee = {
    id: Date.now(),
    ...data
  };
  setEmployees(prevEmployees => [...prevEmployees, newEmployee]);
  handleCloseForm();
}

function handleDeleteEmployee(id: number) {
  setEmployees(prevEmployees => prevEmployees.filter(employee => employee.id !== id));
}

function handleToggleEmployeeStatus(id: number) {
  setEmployees(prevEmployees => prevEmployees.map(employee => employee.id === id
              ? { ...employee, isActive: !employee.isActive }: employee));
}

function handleSearchChange(value: string): void {
  setSearch(value);
}
function handleStatusFilterChange(value: StatusFilter): void {
  setStatusFilter(value);
}
function handleOpenForm(): void {
  setIsFormOpen(true)
}

function handleCloseForm(): void {
    setIsFormOpen(false)
}

  return (
    <>
      
      <Header/>
      <Card>
      <EmployeeStats companyName= {companyName} employeeCount={employeeCount}
        activeEmployees={activeEmployees} departmentCount={departmentCount} location={location}      />
      </Card>
      <Card>
        <EmployeeActions onOpenForm={handleOpenForm} search={search}  onSearchChange={handleSearchChange} 
        statusFilter={statusFilter} onStatusFilterChange={handleStatusFilterChange}/>
      </Card>
      {isFormOpen && (<Card><AddEmployeeForm onCancel={handleCloseForm} onSubmit={handleAddEmployee} /></Card>)}
           <Card>
          <EmployeeList employees={filteredEmployees} onDeleteEmployee={handleDeleteEmployee} 
          onToggleEmployeeStatus={handleToggleEmployeeStatus} />
          </Card>
    </>
  );
}

export default App;