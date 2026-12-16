import { useParams } from 'react-router';
import './EmployeeDetailsPage.css';


export default function EmployeeDetailsPage() {
  const { id } = useParams();

  return (
    <div>
        <p>Employee id: {id}</p>  
    </div>
  );
}