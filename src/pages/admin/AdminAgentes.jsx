import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createAgente, deleteAgente, getAgentes, updateAgente } from '../../services/api'

/* ================= COMPONENTE GESTIÓN DE AGENTES ================= */

const AdminAgentes = () => {
    const [agentes, setAgentes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        correo_electronico: '',
        contrasena: '',
        esta_activo: true,
    })
    const [error, setError] = useState('')

    /* ================= CARGA DE DATOS ================= */

    const loadAgentes = async () => {
        try {
            const data = await getAgentes()
            setAgentes(Array.isArray(data) ? data : [])
        } catch {
            setError('No se pudo cargar la lista de agentes.')
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        loadAgentes()
    }, [])

    /* ================= MANEJO DE FORMULARIO ================= */

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    /* ================= ACCIONES (CREAR, ACTUALIZAR, ELIMINAR) ================= */

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        try {
            await createAgente(formData)
            setFormData({
                nombre: '',
                apellido: '',
                correo_electronico: '',
                contrasena: '',
                esta_activo: true,
            })
            await loadAgentes()
        } catch {
            setError('No se pudo crear el agente. Revisa los datos.')
        }
    }

    const toggleActivo = async (agente) => {
        try {
            await updateAgente(agente.id, { esta_activo: !agente.esta_activo })
            await loadAgentes()
        } catch {
            setError('No se pudo actualizar el estado del agente.')
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Eliminar agente?')) {
            return
        }
        try {
            await deleteAgente(id)
            await loadAgentes()
        } catch {
            setError('No se pudo eliminar el agente.')
        }
    }

    /* ================= RENDERIZADO ================= */

    return (
        <section className="page">
            <header className="page-header">
                <h1>Gestion de agentes culturales</h1>
                <p>Crea y administra quienes pueden publicar eventos.</p>
            </header>
            <div className="admin-actions">
                <Link className="secondary-button" to="/admin">Volver al panel</Link>
            </div>
            <div className="page-card">
                <h2>Nuevo agente</h2>
                <form className="admin-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="nombre">Nombre</label>
                        <input id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="apellido">Apellido</label>
                        <input id="apellido" name="apellido" value={formData.apellido} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="correo_electronico">Correo</label>
                        <input
                            id="correo_electronico"
                            name="correo_electronico"
                            type="email"
                            value={formData.correo_electronico}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="contrasena">Contrasena</label>
                        <input
                            id="contrasena"
                            name="contrasena"
                            type="password"
                            value={formData.contrasena}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <label className="checkbox-row">
                        <input
                            type="checkbox"
                            name="esta_activo"
                            checked={formData.esta_activo}
                            onChange={handleChange}
                        />
                        Activar agente
                    </label>
                    <button type="submit" className="primary-button">Guardar agente</button>
                    {error && <p className="helper-text error-text">{error}</p>}
                </form>
            </div>
            <div className="page-card">
                <h2>Agentes registrados</h2>
                {isLoading ? (
                    <p>Cargando agentes...</p>
                ) : (
                    <ul className="admin-list">
                        {agentes.map((agente) => (
                            <li key={agente.id}>
                                <div>
                                    <strong>{agente.nombre} {agente.apellido}</strong>
                                    <p>{agente.correo_electronico}</p>
                                </div>
                                <div className="admin-actions">
                                    <button
                                        type="button"
                                        className="secondary-button"
                                        onClick={() => toggleActivo(agente)}
                                    >
                                        {agente.esta_activo ? 'Desactivar' : 'Activar'}
                                    </button>
                                    <button
                                        type="button"
                                        className="danger-button"
                                        onClick={() => handleDelete(agente.id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    )
}

export default AdminAgentes
