import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    createEvento,
    deleteEvento,
    getCategorias,
    getEventos,
    updateEvento,
} from '../../services/api'
import { useAuth } from '../../context/AuthContext'

/* ================= COMPONENTE GESTIÓN DE EVENTOS ================= */

const AdminEventos = () => {
    const { user } = useAuth()
    const [eventos, setEventos] = useState([])
    const [categorias, setCategorias] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [formData, setFormData] = useState({
        titulo: '',
        descripcion: '',
        fecha: '',
        hora: '',
        imagen_url: '',
        mapa_url: '',
        localidad_texto: '',
        categoria_id: '',
    })
    const [editingId, setEditingId] = useState(null)
    const [error, setError] = useState('')

    /* ================= CARGA DE DATOS ================= */

    const loadData = async () => {
        try {
            const [eventosData, categoriasData] = await Promise.all([
                getEventos(),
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
            categoria_id: evento.categoria_id?.toString() || '',
        })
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
        return [...eventos].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''))
    }, [eventos])

    /* ================= RENDERIZADO ================= */

    return (
        <section className="page">
            <header className="page-header">
                <h1>Gestion de eventos</h1>
                <p>Crea, edita o elimina actividades culturales.</p>
            </header>
            <div className="admin-actions">
                <Link className="secondary-button" to="/">Volver a inicio</Link>
            </div>
            <div className="page-card">
                <h2>{formTitle}</h2>
                <form className="admin-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="titulo">Titulo</label>
                        <input id="titulo" name="titulo" value={formData.titulo} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="descripcion">Descripcion</label>
                        <textarea id="descripcion" name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="fecha">Fecha</label>
                        <input id="fecha" name="fecha" type="date" value={formData.fecha} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="hora">Hora</label>
                        <input id="hora" name="hora" type="time" value={formData.hora} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="categoria_id">Categoria</label>
                        <select id="categoria_id" name="categoria_id" value={formData.categoria_id} onChange={handleChange} required>
                            <option value="">Selecciona</option>
                            {categorias.map((categoria) => (
                                <option key={categoria.id} value={categoria.id}>{categoria.nombre_categoria}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-field">
                        <label htmlFor="localidad_texto">Localidad</label>
                        <input
                            id="localidad_texto"
                            name="localidad_texto"
                            value={formData.localidad_texto}
                            onChange={handleChange}
                            placeholder="Ej: San Pedro, Region Metropolitana"
                            required
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="imagen_url">Imagen (link)</label>
                        <input id="imagen_url" name="imagen_url" value={formData.imagen_url} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="mapa_url">Mapa (link)</label>
                        <input id="mapa_url" name="mapa_url" value={formData.mapa_url} onChange={handleChange} required />
                    </div>
                    <div className="admin-actions">
                        <button type="submit" className="primary-button">Guardar</button>
                        {editingId && (
                            <button type="button" className="secondary-button" onClick={() => setEditingId(null)}>
                                Cancelar
                            </button>
                        )}
                    </div>
                    {error && <p className="helper-text error-text">{error}</p>}
                </form>
            </div>
            <div className="page-card">
                <h2>Eventos registrados</h2>
                {isLoading ? (
                    <p>Cargando eventos...</p>
                ) : eventosOrdenados.length === 0 ? (
                    <p>No hay eventos registrados.</p>
                ) : (
                    <ul className="admin-list">
                        {eventosOrdenados.map((evento) => (
                            <li key={evento.id}>
                                <div>
                                    <strong>{evento.titulo}</strong>
                                    <p>{evento.fecha?.slice(0, 10)} - {evento.estado}</p>
                                </div>
                                <div className="admin-actions">
                                    {canApprove && evento.estado === 'pendiente' && (
                                        <button type="button" className="secondary-button" onClick={() => handleApprove(evento)}>
                                            Aprobar
                                        </button>
                                    )}
                                    <button type="button" className="secondary-button" onClick={() => handleEdit(evento)}>
                                        Editar
                                    </button>
                                    <button type="button" className="danger-button" onClick={() => handleDelete(evento.id)}>
                                        Eliminar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <div className="page-card">
                <h2>Consejos para publicar</h2>
                <ul className="steps-list">
                    <li>Usa un titulo corto y claro.</li>
                    <li>Incluye fecha, hora y lugar exactos.</li>
                    <li>Si puedes, agrega un mapa o referencia simple.</li>
                </ul>
            </div>
        </section>
    )
}

export default AdminEventos
