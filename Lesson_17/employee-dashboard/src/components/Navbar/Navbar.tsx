import { NavLink } from 'react-router';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/employees" end>EmployeesPage</NavLink>
      <NavLink to="/about" end>AboutPage</NavLink>
    </nav>
  );
}