import { useNavigate } from 'react-router';
import './HomePage.css';
import ReducerCounter from '../../components/ReducerCounter';
import { useAppSelector } from '../../store/hooks';

export default function HomePage() {
  const navigate = useNavigate();
  const employeeCount = useAppSelector(
  state => state.employees.items.length
);

  function handleViewEmployees() {
    navigate("/employees");
  }

  return (
    <div className="home-page">
      <h1>Welcome to Tech Solutions</h1>
      <p>Employee Management System</p>
      <p>Number of workers: {employeeCount}</p>

      <button type="button" onClick={handleViewEmployees}>
        View Employees
      </button>
      <ReducerCounter />
    </div>
  );
}