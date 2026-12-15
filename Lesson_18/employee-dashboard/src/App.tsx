import { Routes, Route } from 'react-router';
import HomePage from './pages/HomePage/HomePage';
import EmployeesPage from './pages/EmployeesPage/EmployeesPage';
import AboutPage from './pages/AboutPage/AboutPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import Navbar from './components/Navbar/Navbar';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage/EmployeeDetailsPage';
import { useEffect } from 'react';
import { useAppDispatch } from './store/hooks';
import { loadEmployees } from './features/employees/employeesSlice';

function App() {

  const dispatch = useAppDispatch();

  useEffect(() => {
  const request = dispatch(loadEmployees());

  return () => {
    request.abort();
  };
}, [dispatch]);

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* Employees route */}
      <Route path="/employees" element={<EmployeesPage />} />
      {/* About route */}
      <Route path="/about" element={<AboutPage />} />
      {/* Not found route */}
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
    </Routes>
    </>
  );
}

export default App;