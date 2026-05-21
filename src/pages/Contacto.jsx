import { useState } from 'react'
import { sendContacto } from '../services/api'
import styles from './Contacto.module.css'

const INFO_CARDS = [
    {
        title: 'Consultas generales',
        text: 'También respondemos dudas simples sobre la plataforma, la agenda o cómo participar en las actividades.',
    },
    {
        title: 'Consultas sobre eventos',
        text: 'Si necesitas información sobre un evento específico, escríbenos y te orientamos con los detalles disponibles.',
    },
    {
        title: 'Tiempo de respuesta',
        text: 'Nuestro equipo revisa cada mensaje y responde en el menor tiempo posible según la naturaleza de la consulta.',
    },
]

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
        <section className={styles.container}>
            <div className={styles.content}>
                <header className={styles.header}>
                    <span className={styles.sectionKicker}>AlmaNatura Cultural Rural</span>
                    <h1 className={styles.sectionTitle}>Contacto y consultas</h1>
                    <p className={styles.sectionSubtitle}>
                        Escríbenos si quieres publicar una actividad, consultar por un evento o simplemente resolver dudas. Estamos para ayudarte con orientación clara y cercana.
                    </p>
                </header>

                <div className={styles.heroPanel}>
                    <h2 className={styles.panelTitle}>Qué puedes enviarnos</h2>
                    <p className={styles.panelText}>
                        Recibimos consultas de personas, organizaciones y comunidades: desde preguntas generales hasta
                        solicitudes para difundir eventos culturales en el territorio.
                    </p>
                    <div className={styles.panelCards}>
                        {INFO_CARDS.map((item) => (
                            <article key={item.title} className={styles.panelCard}>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className={styles.formGrid}>
                    <section className={styles.formCard} aria-label="Formulario de contacto">
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.subSectionTitle}>Escríbenos</h2>
                            <p className={styles.sectionDesc}>
                                Completa el formulario con tu consulta. Si tu mensaje es sobre un evento, incluye nombre,
                                fecha y localidad para responderte con mayor precisión.
                            </p>
                        </div>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <label htmlFor="nombre">Nombre</label>
                                <input id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="correo">Correo</label>
                                <input id="correo" name="correo" type="email" value={formData.correo} onChange={handleChange} required />
                            </div>
                            <div className={styles.field}>
                                <label htmlFor="mensaje">Mensaje</label>
                                <textarea id="mensaje" name="mensaje" rows="5" value={formData.mensaje} onChange={handleChange} required />
                            </div>
                            <button type="submit" className={styles.submitButton} disabled={isSending}>
                                {isSending ? 'Enviando...' : 'Enviar mensaje'}
                            </button>
                            {feedback && <p className={styles.feedback}>{feedback}</p>}
                        </form>
                    </section>

                    <aside className={styles.contactCard}>
                        <h2 className={styles.contactTitle}>Contacto directo</h2>
                        <div className={styles.contactItem}>
                            <span className={styles.contactLabel}>Correo</span>
                            <a href="mailto:contacto@almanatura.org">contacto@almanatura.org</a>
                        </div>
                        <div className={styles.contactItem}>
                            <span className={styles.contactLabel}>Enfoque</span>
                            <p>Agenda cultural rural, consultas de ciudadanía y difusión comunitaria.</p>
                        </div>
                        <div className={styles.contactItem}>
                            <span className={styles.contactLabel}>Tipos de consulta</span>
                            <p>Dudas generales, información sobre eventos y propuestas culturales para publicar.</p>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    )
}

export default Contacto
