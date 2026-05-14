import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAgentes, getEventos } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

/* ================= COMPONENTE DASHBOARD ADMIN ================= */

const AdminDashboard = () => {
    const { logout } = useAuth()
    const [stats, setStats] = useState({ publicados: 0, pendientes: 0, agentes: 0 })

    /* ================= CARGA DE DATOS ================= */

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [eventos, agentes] = await Promise.all([getEventos(), getAgentes()])
                const publicados = eventos.filter((evento) => evento.estado === 'publicado').length
                const pendientes = eventos.filter((evento) => evento.estado === 'pendiente').length
                const agentesActivos = agentes.filter((agente) => agente.esta_activo).length
                setStats({ publicados, pendientes, agentes: agentesActivos })
            } catch {
                setStats({ publicados: 0, pendientes: 0, agentes: 0 })
            }
        }

        loadStats()
    }, [])

    /* ================= RENDERIZADO ================= */

    return (
        <section className="page">
            <header className="page-header">
                <h1>Panel administrativo</h1>
                <p>Acceso rapido para gestionar eventos y usuarios.</p>
            </header>
            <div className="admin-actions">
                <Link className="secondary-button" to="/">Volver a inicio</Link>
            </div>
            <div className="admin-grid">
                <div className="page-card admin-card">
                    <h2>Eventos</h2>
                    <p>Crea, edita o elimina actividades culturales.</p>
                    <div className="admin-actions">
                        <Link className="primary-button" to="/admin/eventos">Gestionar eventos</Link>
                    </div>
                </div>
                <div className="page-card admin-card">
                    <h2>Agentes culturales</h2>
                    <p>Administra quienes pueden publicar en la agenda.</p>
                    <div className="admin-actions">
                        <Link className="secondary-button" to="/admin/agentes">Gestionar agentes</Link>
                    </div>
                </div>
                <div className="page-card admin-card">
                    <h2>Estado general</h2>
                    <ul className="admin-list">
                        <li>Eventos publicados: {stats.publicados}</li>
                        <li>Eventos pendientes: {stats.pendientes}</li>
                        <li>Agentes activos: {stats.agentes}</li>
                    </ul>
                    <div className="admin-actions">
                        <button type="button" className="ghost-button" onClick={logout}>Cerrar sesion</button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AdminDashboard
