import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/* ================= COMPONENTE PROTECTED ROUTE ================= */
/* Redirige a los usuarios no autenticados o sin permisos adecuados */

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return <p className="helper-text">Cargando...</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (allowedRoles && !allowedRoles.includes(user.rol)) {
        return <Navigate to="/admin/eventos" replace />
    }

    return children
}

export default ProtectedRoute
