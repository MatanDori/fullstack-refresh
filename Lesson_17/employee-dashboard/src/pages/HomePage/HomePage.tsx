import { useNavigate } from 'react-router';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();

  function handleViewEmployees() {
    navigate("/employees");
  }

  return (
    <div className="home-page">
      <h1>Welcome to Tech Solutions</h1>
      <p>Employee Management System</p>

      <button type="button" onClick={handleViewEmployees}>
        View Employees
      </button>
    </div>
  );
}