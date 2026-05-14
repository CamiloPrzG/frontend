import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Eventos from '../pages/Eventos'
import EventoDetalle from '../pages/EventoDetalle'
import Nosotros from '../pages/Nosotros'
import Contacto from '../pages/Contacto'
import Login from '../pages/admin/Login'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminEventos from '../pages/admin/AdminEventos'
import AdminAgentes from '../pages/admin/AdminAgentes'
import ProtectedRoute from '../components/ProtectedRoute'

const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/evento/:id" element={<EventoDetalle />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route
            path="/admin"
            element={
                <ProtectedRoute allowedRoles={['administrador']}>
                    <AdminDashboard />
                </ProtectedRoute>
            }
        />
        <Route
            path="/admin/eventos"
            element={
                <ProtectedRoute allowedRoles={['administrador', 'agente']}>
                    <AdminEventos />
                </ProtectedRoute>
            }
        />
        <Route
            path="/admin/agentes"
            element={
                <ProtectedRoute allowedRoles={['administrador']}>
                    <AdminAgentes />
                </ProtectedRoute>
            }
        />
    </Routes>
)

export default AppRoutes
