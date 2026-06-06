/* ================= CONFIGURACIÓN DE AXIOS ================= */

import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
    headers: {
        Accept: 'application/json',
    },
})

export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common.Authorization = `Bearer ${token}`
    } else {
        delete api.defaults.headers.common.Authorization
    }
}

const savedToken = localStorage.getItem('almanatura_token')
if (savedToken) {
    setAuthToken(savedToken)
}

/* ================= SERVICIOS DE AUTENTICACIÓN ================= */

export const login = async (correo_electronico, contrasena) => {
    const response = await api.post('/login', { correo_electronico, contrasena })
    return response.data
}

export const logout = async () => {
    const response = await api.post('/logout')
    return response.data
}

export const getMe = async () => {
    const response = await api.get('/me')
    return response.data
}

/* ================= SERVICIOS DE EVENTOS ================= */

export const getEventos = async (options = false) => {
    const params = typeof options === 'boolean'
        ? (options ? { gestion: 1 } : {})
        : options

    const response = await api.get('/eventos', { params })
    return response.data
}

export const getEvento = async (id) => {
    const response = await api.get(`/eventos/${id}`)
    return response.data
}

export const createEvento = async (payload) => {
    const response = await api.post('/eventos', payload)
    return response.data
}

export const updateEvento = async (id, payload) => {
    const response = await api.put(`/eventos/${id}`, payload)
    return response.data
}

export const deleteEvento = async (id) => {
    const response = await api.delete(`/eventos/${id}`)
    return response.data
}

/* ================= SERVICIOS DE CATEGORÍAS ================= */

export const getCategorias = async () => {
    const response = await api.get('/categorias')
    return response.data
}

/* ================= SERVICIOS DE AGENTES ================= */

export const getAgentes = async () => {
    const response = await api.get('/agentes')
    return response.data
}

export const createAgente = async (payload) => {
    const response = await api.post('/agentes', payload)
    return response.data
}

export const updateAgente = async (id, payload) => {
    const response = await api.put(`/agentes/${id}`, payload)
    return response.data
}

export const deleteAgente = async (id) => {
    const response = await api.delete(`/agentes/${id}`)
    return response.data
}

/* ================= SERVICIOS DE CONTACTO ================= */

export const sendContacto = async (payload) => {
    const response = await api.post('/contacto', payload)
    return response.data
}

export default api
