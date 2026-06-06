import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAgentes, getEventos } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import styles from './AdminPanel.module.css'

/* ================= COMPONENTE DASHBOARD ADMIN ================= */

const AdminDashboard = () => {
    const { logout } = useAuth()
    const [stats, setStats] = useState({ publicados: 0, pendientes: 0, agentes: 0 })

    /* ================= CARGA DE DATOS ================= */

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [eventos, agentes] = await Promise.all([getEventos(true), getAgentes()])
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
        <section className={styles.container}>
            <div className={styles.content}>
                <span className={styles.sectionKicker}>AlmaNatura · Gestión Cultural</span>

                <header className={styles.header}>
                    <h1 className={styles.title}>Panel administrativo</h1>
                    <p className={styles.subtitle}>
                        Acceso rápido para gestionar eventos, agentes culturales y el estado general de la plataforma.
                    </p>
                </header>

                <div className={styles.toolbar}>
                    <Link className={styles.buttonSecondary} to="/">Inicio del sitio</Link>
                </div>

                <div className={styles.cardGrid}>
                    <article className={`${styles.card} ${styles.w4}`}>
                        <h2 className={styles.cardTitle}>Eventos</h2>
                        <p className={styles.cardBody}>Crea, edita o elimina actividades culturales.</p>
                        <div className={styles.cardActions}>
                            <Link className={styles.buttonPrimary} to="/admin/eventos">Gestionar eventos</Link>
                        </div>
                    </article>

                    <article className={`${styles.card} ${styles.w4}`}>
                        <h2 className={styles.cardTitle}>Agentes culturales</h2>
                        <p className={styles.cardBody}>Administra quiénes pueden publicar en la agenda.</p>
                        <div className={styles.cardActions}>
                            <Link className={styles.buttonPrimary} to="/admin/agentes">Gestionar agentes</Link>
                        </div>
                    </article>

                    <article className={`${styles.card} ${styles.w4}`}>
                        <h2 className={styles.cardTitle}>Estado general</h2>
                        <ul className={styles.statusList}>
                            <li className={styles.statusRow}>
                                <span>Eventos publicados</span>
                                <span className={styles.statusValue}>{stats.publicados}</span>
                            </li>
                            <li className={styles.statusRow}>
                                <span>Eventos pendientes</span>
                                <span className={styles.statusValue}>{stats.pendientes}</span>
                            </li>
                            <li className={styles.statusRow}>
                                <span>Agentes activos</span>
                                <span className={styles.statusValue}>{stats.agentes}</span>
                            </li>
                        </ul>
                        <div className={styles.cardActions}>
                            <button type="button" className={styles.buttonGhost} onClick={logout}>Cerrar sesión</button>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default AdminDashboard
