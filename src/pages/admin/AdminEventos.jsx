import { useEffect, useMemo, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    createEvento,
    deleteEvento,
    getCategorias,
    getEventos,
    updateEvento,
} from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import styles from './AdminPanel.module.css'

/* ================= COMPONENTE GESTIÓN DE EVENTOS ================= */

const AdminEventos = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [eventos, setEventos] = useState([])
    const [categorias, setCategorias] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const tituloRef = useRef(null)
    const [formData, setFormData] = useState({
        titulo: '',
        descripcion: '',
        fecha: '',
        hora: '',
        imagen_url: '',
        mapa_url: '',
        localidad_texto: '',
        asistencia_real: '',
        categoria_id: '',
    })
    const [editingId, setEditingId] = useState(null)
    const [error, setError] = useState('')

    /* ================= CARGA DE DATOS ================= */

    const loadData = async () => {
        try {
            const [eventosData, categoriasData] = await Promise.all([
                getEventos(true),
                getCategorias(),
            ])
            setEventos(Array.isArray(eventosData) ? eventosData : [])
            setCategorias(Array.isArray(categoriasData) ? categoriasData : [])
        } catch {
            setError('No se pudieron cargar los eventos.')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    /* ================= MANEJO DE FORMULARIO ================= */

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    /* ================= ACCIONES (CREAR, ACTUALIZAR, ELIMINAR, APROBAR) ================= */

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        try {
            const payload = {
                ...formData,
                categoria_id: Number(formData.categoria_id),
            }

            if (editingId) {
                await updateEvento(editingId, payload)
            } else {
                await createEvento(payload)
            }

            setFormData({
                titulo: '',
                descripcion: '',
                fecha: '',
                hora: '',
                imagen_url: '',
                mapa_url: '',
                localidad_texto: '',
                asistencia_real: '',
                categoria_id: '',
            })
            setEditingId(null)
            await loadData()
        } catch {
            setError('No se pudo guardar el evento. Revisa los datos.')
        }
    }

    const handleEdit = (evento) => {
        setEditingId(evento.id)
        setFormData({
            titulo: evento.titulo || '',
            descripcion: evento.descripcion || '',
            fecha: evento.fecha ? evento.fecha.slice(0, 10) : '',
            hora: evento.hora ? evento.hora.slice(0, 5) : '',
            imagen_url: evento.imagen_url || '',
            mapa_url: evento.mapa_url || '',
            localidad_texto: evento.localidad_texto || '',
            asistencia_real: evento.asistencia_real?.toString() || '',
            categoria_id: evento.categoria_id?.toString() || '',
        })
        tituloRef.current?.focus()
        tituloRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Eliminar evento?')) {
            return
        }
        try {
            await deleteEvento(id)
            await loadData()
        } catch {
            setError('No se pudo eliminar el evento.')
        }
    }

    const handleApprove = async (evento) => {
        try {
            await updateEvento(evento.id, { estado: 'publicado' })
            await loadData()
        } catch {
            setError('No se pudo aprobar el evento.')
        }
    }

    const canApprove = user?.rol === 'administrador'

    const formTitle = editingId ? 'Editar evento' : 'Nuevo evento'

    const eventosOrdenados = useMemo(() => {
        const query = searchQuery.toLowerCase().trim()
        const filtrados = eventos.filter((evento) => {
            const creadorNombre = evento.usuario
                ? `${evento.usuario.nombre} ${evento.usuario.apellido}`
                : ''
            const creadorCorreo = evento.usuario?.correo_electronico || ''
            return (
                (evento.titulo || '').toLowerCase().includes(query) ||
                (evento.descripcion || '').toLowerCase().includes(query) ||
                (evento.localidad_texto || '').toLowerCase().includes(query) ||
                creadorNombre.toLowerCase().includes(query) ||
                creadorCorreo.toLowerCase().includes(query)
            )
        })
        return filtrados.sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))
    }, [eventos, searchQuery])

    const getMetricPercent = (value, maxValue) => {
        if (!maxValue) return 0
        return Math.max(6, Math.round((value / maxValue) * 100))
    }

    /* ================= RENDERIZADO ================= */

    return (
        <section className={styles.container}>
            <div className={styles.content}>
                <span className={styles.sectionKicker}>AlmaNatura · Gestión Cultural</span>

                <header className={styles.header}>
                    <h1 className={styles.title}>Gestión de eventos</h1>
                    <p className={styles.subtitle}>
                        Crea, edita o elimina actividades culturales para mantener la agenda actualizada.
                    </p>
                </header>

                <div className={styles.toolbar}>
                    {user?.rol === 'administrador' ? (
                        <Link className={styles.buttonSecondary} to="/admin">Volver al panel</Link>
                    ) : (
                        <button
                            className={styles.buttonSecondary}
                            onClick={() => {
                                logout()
                                navigate('/login')
                            }}
                        >
                            Cerrar sesión
                        </button>
                    )}
                </div>

                <div className={styles.cardGrid}>
                    <article className={`${styles.card} ${styles.w8}`}>
                        <h2 className={styles.cardTitle}>{formTitle}</h2>
                        <p className={styles.cardBody}>Completa la información del evento y guarda los cambios.</p>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.formGrid}>
                                <div className={styles.field}>
                                    <label htmlFor="titulo">Título</label>
                                    <input id="titulo" name="titulo" ref={tituloRef} value={formData.titulo} onChange={handleChange} required />
                                </div>

                                <div className={`${styles.field} ${styles.half}`}>
                                    <label htmlFor="fecha">Fecha</label>
                                    <input id="fecha" name="fecha" type="date" value={formData.fecha} onChange={handleChange} required />
                                </div>

                                <div className={`${styles.field} ${styles.half}`}>
                                    <label htmlFor="hora">Hora</label>
                                    <input id="hora" name="hora" type="time" value={formData.hora} onChange={handleChange} required />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="descripcion">Descripción</label>
                                    <textarea id="descripcion" name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" required />
                                </div>

                                <div className={`${styles.field} ${styles.half}`}>
                                    <label htmlFor="categoria_id">Categoría</label>
                                    <select id="categoria_id" name="categoria_id" value={formData.categoria_id} onChange={handleChange} required>
                                        <option value="">Selecciona</option>
                                        {categorias.map((categoria) => (
                                            <option key={categoria.id} value={categoria.id}>{categoria.nombre_categoria}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={`${styles.field} ${styles.half}`}>
                                    <label htmlFor="localidad_texto">Localidad</label>
                                    <input
                                        id="localidad_texto"
                                        name="localidad_texto"
                                        value={formData.localidad_texto}
                                        onChange={handleChange}
                                        placeholder="Ej: San Pedro, Región Metropolitana"
                                        required
                                    />
                                </div>

                                <div className={`${styles.field} ${styles.half}`}>
                                    <label htmlFor="asistencia_real">Asistencia real</label>
                                    <input
                                        id="asistencia_real"
                                        name="asistencia_real"
                                        type="number"
                                        min="0"
                                        value={formData.asistencia_real}
                                        onChange={handleChange}
                                        placeholder="Cantidad de personas que asistieron"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="imagen_url">Imagen (link)</label>
                                    <input id="imagen_url" name="imagen_url" value={formData.imagen_url} onChange={handleChange} required />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="mapa_url">Mapa (link)</label>
                                    <input id="mapa_url" name="mapa_url" value={formData.mapa_url} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className={styles.actions}>
                                <button type="submit" className={styles.buttonPrimary}>Guardar</button>
                                {editingId && (
                                    <button type="button" className={styles.buttonSecondary} onClick={() => setEditingId(null)}>
                                        Cancelar
                                    </button>
                                )}
                            </div>

                            {error && <p className={styles.errorText}>{error}</p>}
                        </form>
                    </article>

                    <article className={`${styles.card} ${styles.w4}`}>
                        <h2 className={styles.cardTitle}>Consejos para publicar</h2>
                        <p className={styles.helperText}>Usa textos claros y datos verificables para facilitar la asistencia. Luego podrás comparar las vistas con la asistencia real.</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>Usa un título corto y claro.</li>
                            <li className={styles.listItem}>Incluye fecha, hora y lugar exactos.</li>
                            <li className={styles.listItem}>Agrega imagen y mapa cuando sea posible.</li>
                        </ul>
                    </article>

                    <article className={`${styles.card} ${styles.w12}`}>
                        <h2 className={styles.cardTitle}>Eventos registrados</h2>
                        
                        <div className={styles.searchBar}>
                            <input
                                type="text"
                                className={styles.searchInput}
                                placeholder="Buscar por título, descripción o localidad..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {isLoading ? (
                            <p className={styles.cardBody}>Cargando eventos...</p>
                        ) : eventosOrdenados.length === 0 ? (
                            <p className={styles.cardBody}>
                                {searchQuery ? 'No se encontraron eventos para esta búsqueda.' : 'No hay eventos registrados.'}
                            </p>
                        ) : (
                            <ul className={styles.list}>
                                {eventosOrdenados.map((evento) => (
                                    <li key={evento.id} className={styles.listItem}>
                                        <div className={styles.eventItemMain}>
                                            <div>
                                                <strong>{evento.titulo}</strong>
                                                <p className={styles.itemMeta}>
                                                    {evento.fecha?.slice(0, 10)} · {evento.estado}
                                                    {evento.usuario && ` · Creado por: ${evento.usuario.nombre} ${evento.usuario.apellido} (${evento.usuario.correo_electronico})`}
                                                </p>
                                            </div>

                                            <div className={styles.metricsBlock}>
                                                <div className={styles.metricsHeader}>
                                                    <span className={styles.metricsLabel}>Impacto de la publicación</span>
                                                    <span className={styles.metricsValue}>{evento.vistas || 0} vistas / {evento.asistencia_real || 0} asistentes</span>
                                                </div>

                                                <div className={styles.metricsChart}>
                                                    {(() => {
                                                        const views = Number(evento.vistas || 0)
                                                        const attendance = Number(evento.asistencia_real || 0)
                                                        const maxValue = Math.max(views, attendance, 1)

                                                        return (
                                                            <>
                                                                <div className={styles.metricRow}>
                                                                    <span>Vistas</span>
                                                                    <div className={styles.metricBarTrack}>
                                                                        <div
                                                                            className={`${styles.metricBar} ${styles.metricBarViews}`}
                                                                            style={{ width: `${getMetricPercent(views, maxValue)}%` }}
                                                                        />
                                                                    </div>
                                                                    <strong>{views}</strong>
                                                                </div>

                                                                <div className={styles.metricRow}>
                                                                    <span>Asistencia</span>
                                                                    <div className={styles.metricBarTrack}>
                                                                        <div
                                                                            className={`${styles.metricBar} ${styles.metricBarAttendance}`}
                                                                            style={{ width: `${getMetricPercent(attendance, maxValue)}%` }}
                                                                        />
                                                                    </div>
                                                                    <strong>{attendance}</strong>
                                                                </div>
                                                            </>
                                                        )
                                                    })()}
                                                </div>
                                            </div>
                                        </div>
                                        <div className={styles.actions}>
                                            {canApprove && evento.estado === 'pendiente' && (
                                                <button type="button" className={styles.buttonSecondary} onClick={() => handleApprove(evento)}>
                                                    Aprobar
                                                </button>
                                            )}
                                            <button type="button" className={styles.buttonSecondary} onClick={() => handleEdit(evento)}>
                                                Editar
                                            </button>
                                            <button type="button" className={styles.buttonDanger} onClick={() => handleDelete(evento.id)}>
                                                Eliminar
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </article>
                </div>
            </div>
        </section>
    )
}

export default AdminEventos
