import { useState } from 'react'
import { sendContacto } from '../services/api'

/* ================= COMPONENTE CONTACTO ================= */

const Contacto = () => {
    const [formData, setFormData] = useState({ nombre: '', correo: '', mensaje: '' })
    const [isSending, setIsSending] = useState(false)
    const [feedback, setFeedback] = useState('')

    /* ================= MANEJO DE ESTADOS ================= */

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    /* ================= ENVÍO DEL FORMULARIO ================= */

    const handleSubmit = async (event) => {
        event.preventDefault()
        setFeedback('')
        setIsSending(true)
        try {
            const response = await sendContacto(formData)
            setFeedback(response.message || 'Mensaje enviado.')
            setFormData({ nombre: '', correo: '', mensaje: '' })
        } catch {
            setFeedback('No se pudo enviar el mensaje. Intenta nuevamente.')
        } finally {
            setIsSending(false)
        }
    }
    /* ================= RENDERIZADO ================= */

    return (
        <section className="page">
            <header className="page-header">
                <h1>Contacto</h1>
                <p>Escribenos y te responderemos pronto.</p>
            </header>
            <div className="page-card">
                <form className="admin-form" onSubmit={handleSubmit} aria-label="Formulario de contacto">
                    <div className="form-field">
                        <label htmlFor="nombre">Nombre</label>
                        <input id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="correo">Correo</label>
                        <input id="correo" name="correo" type="email" value={formData.correo} onChange={handleChange} required />
                    </div>
                    <div className="form-field">
                        <label htmlFor="mensaje">Mensaje</label>
                        <textarea id="mensaje" name="mensaje" rows="4" value={formData.mensaje} onChange={handleChange} required />
                    </div>
                    <button type="submit" className="primary-button" disabled={isSending}>
                        {isSending ? 'Enviando...' : 'Enviar mensaje'}
                    </button>
                    {feedback && <p className="helper-text">{feedback}</p>}
                </form>
            </div>
        </section>
    )
}

export default Contacto
