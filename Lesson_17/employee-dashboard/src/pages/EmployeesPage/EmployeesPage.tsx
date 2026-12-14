//former App.tsx page
import EmployeeStats from "../../components/EmployeeStats";
import Header from "../../components/Header";
import EmployeeActions from "../../components/EmployeeActions";
import Card from "../../components/Card";
import EmployeeList from "../../components/EmployeeList";
import { useState } from "react";
import type { StatusFilter } from "../../types/StatusFilter";
import AddEmployeeForm from "../../components/AddEmployeeForm";
import type { EmployeeFormData } from "../../types/EmployeeFormData";
import LifecycleDemo from "../../components/LifecycleDemo";
import { useEmployees } from '../../hooks/useEmployees';
import './EmployeesPage.css';


function EmployeesPage() {
  const {employees,isLoading,error,
  addEmployee,deleteEmployee,
  toggleEmployeeStatus} = useEmployees();
  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [showLifecycleDemo , setShowLifecycleDemo] = useState(false);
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
  addEmployee(data);
  handleCloseForm();
}

function handleDeleteEmployee(id: number) {
    deleteEmployee(id);
}

function handleToggleEmployeeStatus(id: number) {
  toggleEmployeeStatus(id);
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

function handleToggleLifecycleDemo(): void {
  setShowLifecycleDemo(prev => !prev);
}

const isSuccess = !isLoading && error === null;//flag

  return (
    <>
      
      <Header/>
      <Card>
      <EmployeeStats companyName= {companyName} employeeCount={employeeCount}
        activeEmployees={activeEmployees} departmentCount={departmentCount} location={location}      />
      </Card>
      {isSuccess && <Card>
      <EmployeeActions onOpenForm={handleOpenForm} search={search}  onSearchChange={handleSearchChange} 
      statusFilter={statusFilter} onStatusFilterChange={handleStatusFilterChange}/>
      </Card>}
      {isFormOpen && (<Card><AddEmployeeForm onCancel={handleCloseForm} onSubmit={handleAddEmployee} /></Card>)}
      <Card>
        {isLoading && (<p>Loading employees...</p>)}
        {!isLoading && error && (<p>{error}</p>)}
        {isSuccess && employees.length === 0 && (<p>No employees available</p>)}
        {isSuccess && employees.length > 0 && filteredEmployees.length === 0 && (<p>No matching employees found</p>)}
        {isSuccess && filteredEmployees.length > 0 && 
        (<EmployeeList employees={filteredEmployees} onDeleteEmployee={handleDeleteEmployee}
            onToggleEmployeeStatus={handleToggleEmployeeStatus}/>)}
      </Card>

          <Card><button type="button" onClick={handleToggleLifecycleDemo}>
              Toggle Lifecycle Demo
            </button>
          </Card>

          {showLifecycleDemo && (<Card><LifecycleDemo /></Card>)}
    </>
  );
}

export default EmployeesPage;