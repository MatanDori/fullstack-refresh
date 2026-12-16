import type { ApiUser } from "../types/ApiUser";
import type { Employee } from "../types/Employee";

const API_URL = "https://jsonplaceholder.typicode.com/users";


export async function fetchEmployees(signal?: AbortSignal): Promise<Employee[]> {
  // Send HTTP request
    const response = await fetch(API_URL , {signal});
  // Check response status
    if(!response.ok){
        throw new Error("Failed to fetch information");
    }
  // Parse JSON response
    const data : ApiUser[] = await response.json();
    //need to convert API user to employee type
    const employees: Employee[] = data.map(user => {
  // Return a new Employee object
      return {
        id: user.id,
        name: user.name,
        role: "Employee",
        department: user.company.name,
        isActive: true
      };
    });

    return employees;
}