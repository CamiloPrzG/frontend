import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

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
        <section className="page">
            <header className="page-header">
                <h1>Acceso administrativo</h1>
                <p>Ingresa con tus credenciales para gestionar eventos y agentes.</p>
            </header>
            <div className="page-card">
                <form className="admin-form" aria-label="Formulario de acceso" onSubmit={handleSubmit}>
                    <div className="form-field">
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
                    <button type="submit" className="primary-button">Ingresar</button>
                </form>
                {error && <p className="helper-text error-text">{error}</p>}
                <p className="helper-text">Si eres agente cultural, solicita acceso a un administrador.</p>
            </div>
        </section>
    )
}

export default Login
