import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function TeacherRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'TEACHER' && user.role !== 'ADMIN') return <Navigate to="/portal/dashboard" replace />;
  return children;
}
