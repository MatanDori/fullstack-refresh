import EmployeeStats from "./components/EmployeeStats";
import Header from "./components/Header";
import EmployeeActions from "./components/EmployeeActions";
import Card from "./components/Card";
import EmployeeList from "./components/EmployeeList";
import { employees } from "./data/employees";
function App() {
  // const employees: Employee[] = [
  // {
  //   id: 1,
  //   name: "Daniel Cohen",
  //   role: "Developer",
  //   department: "Development",
  //   isActive: true
  // },
  // {
  //   id: 2,
  //   name: "Dana Levi",
  //   role: "QA Engineer",
  //   department: "QA",
  //   isActive: true
  // },
  //   {
  //   id: 3,
  //   name: "David Green",
  //   role: "Team Lead",
  //   department: "Development",
  //   isActive: true
  // },
  // {
  //   id: 4,
  //   name: "Alex Smith",
  //   role: "Analist",
  //   department: "Operations",
  //   isActive: false
  // },
  // {
  //   id: 5,
  //   name: "Noa Miller",
  //   role: "Developer",
  //   department: "Development",
  //   isActive: true
  // },
  // {
  //   id: 6,
  //   name: "Tom Wilson",
  //   role: "QA Engineer",
  //   department: "QA",
  //   isActive: false
  // }

  // ];

  const employeeCount = employees.length;
  const activeEmployees = employees.filter((employee) => employee.isActive).length;
  const departmentCount = new Set(employees.map(employee => employee.department)).size;
  const companyName: string = "Tech Solutions";
  const location = "Tel Aviv";


  return (
    <>
      
      <Header/>
      <Card>
      <EmployeeStats
        companyName= {companyName}
        employeeCount={employeeCount}
        activeEmployees={activeEmployees}
        departmentCount={departmentCount}
        location={location}
      />
      </Card>
      <Card>
        <EmployeeActions/>
      </Card>
           <Card>
          <EmployeeList employees={employees} />
          </Card>
    </>
  );
}

export default App;