import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function PrivateRoute({ children }) {
    const { logado } = useAuth();

    if (!logado) {
        return <Navigate to="/login" replace />
    }
    return children;
}
export default PrivateRoute;