import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getMe, login as apiLogin, logout as apiLogout, setAuthToken } from '../services/api'

/* ================= CONTEXTO DE AUTENTICACIÓN ================= */

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    /* ================= CARGA INICIAL DE USUARIO ================= */

    const loadUser = async () => {
        try {
            const data = await getMe()
            setUser(data)
        } catch {
            setUser(null)
            setAuthToken(null)
            localStorage.removeItem('almanatura_token')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const token = localStorage.getItem('almanatura_token')
        if (token) {
            setAuthToken(token)
            loadUser()
        } else {
            setLoading(false)
        }
    }, [])

    /* ================= ACCIONES DE AUTENTICACIÓN ================= */

    const login = async (correo, contrasena) => {
        const data = await apiLogin(correo, contrasena)
        localStorage.setItem('almanatura_token', data.token)
        setAuthToken(data.token)
        setUser(data.user)
        return data.user
    }

    const logout = async () => {
        try {
            await apiLogout()
        } finally {
            localStorage.removeItem('almanatura_token')
            setAuthToken(null)
            setUser(null)
        }
    }

    const value = useMemo(
        () => ({
            user,
            loading,
            login,
            logout,
        }),
        [user, loading]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/* ================= HOOK PERSONALIZADO ================= */

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth debe usarse dentro de AuthProvider')
    }
    return context
}
