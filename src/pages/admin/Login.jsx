import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './Login.module.css'

/* ================= COMPONENTE LOGIN ================= */

const Login = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [formData, setFormData] = useState({ correo: '', contrasena: '' })
    const [error, setError] = useState('')

    /* ================= MANEJO DE ESTADOS ================= */

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    /* ================= INICIO DE SESIÓN ================= */

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        try {
            const user = await login(formData.correo, formData.contrasena)
            if (user.rol === 'administrador') {
                navigate('/admin', { replace: true })
            } else {
                navigate('/admin/eventos', { replace: true })
            }
        } catch {
            setError('Credenciales invalidas o usuario desactivado.')
        }
    }

    /* ================= RENDERIZADO ================= */

    return (
        <section className={styles.container}>
            <div className={styles.content}>
                <span className={styles.sectionKicker}>AlmaNatura · Gestión Cultural</span>

                <header className={styles.header}>
                    <h1 className={styles.title}>Acceso administrativo</h1>
                    <p className={styles.subtitle}>
                        Ingresa con tus credenciales para gestionar eventos, agentes y contenidos de la agenda cultural.
                    </p>
                </header>

                <form className={styles.form} aria-label="Formulario de acceso" onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="correo">Correo</label>
                        <input
                            id="correo"
                            name="correo"
                            type="email"
                            value={formData.correo}
                            onChange={handleChange}
                            placeholder="admin@almanatura.com"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="contrasena">Contraseña</label>
                        <input
                            id="contrasena"
                            name="contrasena"
                            type="password"
                            value={formData.contrasena}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.submitButton}>Ingresar</button>

                    <Link className={styles.backButton} to="/">Volver al inicio</Link>
                </form>

                {error && <p className={styles.errorText}>{error}</p>}

                <p className={styles.helperText}>
                    Si eres agente cultural y no tienes acceso, solicita habilitación a un administrador.
                </p>
            </div>
        </section>
    )
}

export default Login
