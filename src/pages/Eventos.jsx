/* ================= COMPONENTE EVENTOS ================= */

import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { getEvento, getEventos, getCategorias } from '../services/api'
import EventFilters from '../components/EventFilters'
import Pagination from '../components/Pagination'
import styles from './Eventos.module.css'

const MapPin = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
)

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
)

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
)

const getGoogleMapsEmbed = (ubicacionCode) => {
    if (!ubicacionCode) return null

    try {
        const srcMatch = ubicacionCode.match(/src="([^"]+)"/)
        if (srcMatch && srcMatch[1]) return srcMatch[1]
        if (ubicacionCode.startsWith('http')) return ubicacionCode
        return null
    } catch (error) {
        console.error('Error procesando ubicación:', error)
        return null
    }
}

const normalizeFecha = (fecha) => {
    if (!fecha) return ''
    const raw = String(fecha).trim()
    if (!raw) return ''

    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return `${raw}T12:00:00`
    if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) return raw
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) {
        const [day, month, year] = raw.split('/')
        return `${year}-${month}-${day}T12:00:00`
    }

    return raw
}

const Eventos = () => {
    const [eventos, setEventos] = useState([])
    const [categorias, setCategorias] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isSearching, setIsSearching] = useState(false)
    const [error, setError] = useState(null)
    const [selectedEvento, setSelectedEvento] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [filters, setFilters] = useState({ q: '', localidad: '', fecha: '', categoria_id: '' })
    const [currentPage, setCurrentPage] = useState(1)
    const [pagination, setPagination] = useState({ total: 0, last_page: 1 })
    const modalRef = useRef(null)
    const closeButtonRef = useRef(null)
    const lastFocusedElement = useRef(null)
    const eventsPerPage = 6

    useEffect(() => {
        let isMounted = true

        const loadCategorias = async () => {
            try {
                const categoriasData = await getCategorias()
                if (isMounted) {
                    setCategorias(Array.isArray(categoriasData) ? categoriasData : [])
                }
            } catch {
                if (isMounted) {
                    setError('No pudimos cargar la búsqueda. Intenta nuevamente.')
                }
            }
        }

        loadCategorias()

        return () => {
            isMounted = false
        }
    }, [])

    useEffect(() => {
        let isMounted = true

        const loadEventos = async () => {
            setError(null)
            setIsSearching(true)

            try {
                const params = {
                    page: currentPage,
                    per_page: eventsPerPage,
                }

                Object.entries(filters).forEach(([key, value]) => {
                    const cleanValue = String(value).trim()
                    if (cleanValue) params[key] = cleanValue
                })

                const eventosData = await getEventos(params)

                if (!isMounted) return

                if (Array.isArray(eventosData)) {
                    setEventos(eventosData)
                    setPagination({ total: eventosData.length, last_page: 1 })
                } else {
                    setEventos(Array.isArray(eventosData.data) ? eventosData.data : [])
                    setPagination({
                        total: Number(eventosData.total || 0),
                        last_page: Number(eventosData.last_page || 1),
                    })
                }
            } catch {
                if (isMounted) {
                    setError('No pudimos cargar los eventos. Intenta nuevamente.')
                    setEventos([])
                    setPagination({ total: 0, last_page: 1 })
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                    setIsSearching(false)
                }
            }
        }

        loadEventos()

        return () => {
            isMounted = false
        }
    }, [filters, currentPage])

    const formatFecha = (fecha) => {
        if (!fecha) return ''
        const date = new Date(normalizeFecha(fecha))
        if (Number.isNaN(date.getTime())) return ''

        return new Intl.DateTimeFormat('es-CL', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date)
    }

    const formatHora = (hora) => {
        if (!hora) return ''
        return `${hora.slice(0, 5)} hrs`
    }

    const openModal = async (evento) => {
        lastFocusedElement.current = document.activeElement
        setSelectedEvento(evento)
        setIsModalOpen(true)

        try {
            const updatedEvento = await getEvento(evento.id)
            setEventos((prev) => prev.map((item) => (item.id === updatedEvento.id ? updatedEvento : item)))
            setSelectedEvento(updatedEvento)
        } catch {
            console.warn('No se pudo cargar el detalle del evento.')
        }
    }

    const closeModal = useCallback(() => {
        setIsModalOpen(false)
        setSelectedEvento(null)
        lastFocusedElement.current?.focus?.()
    }, [])

    const handleFilterChange = (key, value) => {
        setCurrentPage(1)
        setFilters((prev) => ({ ...prev, [key]: value }))
    }

    const clearFilters = () => {
        setCurrentPage(1)
        setFilters({ q: '', localidad: '', fecha: '', categoria_id: '' })
    }

    useEffect(() => {
        if (!isModalOpen) return undefined

        const focusableSelector = [
            'a[href]',
            'button:not([disabled])',
            'textarea:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            '[tabindex]:not([tabindex="-1"])',
        ].join(',')

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeModal()
                return
            }

            if (event.key !== 'Tab') return

            const focusableElements = Array.from(modalRef.current?.querySelectorAll(focusableSelector) || [])
            if (focusableElements.length === 0) return

            const firstElement = focusableElements[0]
            const lastElement = focusableElements[focusableElements.length - 1]

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault()
                lastElement.focus()
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault()
                firstElement.focus()
            }
        }

        document.body.style.overflow = 'hidden'
        closeButtonRef.current?.focus()
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [closeModal, isModalOpen])

    const modal = isModalOpen && selectedEvento && typeof document !== 'undefined'
        ? createPortal(
            <div className={styles.modalOverlay} role="presentation" onClick={closeModal}>
                <div
                    className={styles.modalCard}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="evento-modal-title"
                    aria-describedby="evento-modal-description"
                    ref={modalRef}
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className={styles.modalHeader}>
                        <div>
                            <p className={styles.modalKicker}>Detalle del evento</p>
                            <h3 id="evento-modal-title" className={styles.modalTitle}>
                                {selectedEvento.titulo}
                            </h3>
                        </div>
                        <button type="button" className={styles.modalCloseButton} onClick={closeModal} ref={closeButtonRef}>
                            Cerrar
                        </button>
                    </div>

                    <div className={styles.modalBody}>
                        <p id="evento-modal-description" className={styles.modalDescription}>{selectedEvento.descripcion}</p>

                        <div className={styles.modalMeta}>
                            {selectedEvento.fecha && <span>{formatFecha(selectedEvento.fecha)}</span>}
                            {selectedEvento.hora && <span>{formatHora(selectedEvento.hora)}</span>}
                            {selectedEvento.localidad_texto && <span>{selectedEvento.localidad_texto}</span>}
                        </div>
                    </div>
                </div>
            </div>,
            document.body,
        )
        : null

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner} />
                    <p>Cargando eventos...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <p>{error}</p>
                </div>
            </div>
        )
    }

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.sectionHeader}>
                    <h1 className={styles.title}>Eventos y Actividades</h1>
                    <span className={styles.sectionKicker}>AlmaNatura · Cultura Rural</span>
                </div>

                <p className={styles.subtitle}>
                    Descubre las próximas actividades culturales, ferias y encuentros en diferentes localidades.
                    Acompáñanos a vivir la cultura rural, conocer nuevas expresiones y fortalecer nuestras tradiciones.
                </p>

                <EventFilters
                    categories={categorias}
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onClearFilters={clearFilters}
                />

                <p className={styles.resultsSummary} aria-live="polite">
                    {isSearching
                        ? 'Buscando eventos...'
                        : `${pagination.total} evento${pagination.total === 1 ? '' : 's'} encontrado${pagination.total === 1 ? '' : 's'}.`}
                </p>

                <div className={styles.eventosGrid}>
                    {eventos.length === 0 ? (
                        <div className={styles.emptyState}>
                            No encontramos eventos con esa búsqueda. Prueba con menos filtros.
                        </div>
                    ) : (
                        eventos.map((evento) => {
                            const mapUrl = getGoogleMapsEmbed(evento.mapa_url)

                            return (
                                <article key={evento.id} className={styles.eventoCard}>
                                    <div className={`${styles.eventoContent} ${!mapUrl ? styles.noMap : ''}`}>
                                        <div className={styles.leftTop}>
                                            <h2 className={styles.eventoTitle}>{evento.titulo}</h2>

                                            <div className={styles.badgeRow}>
                                                {evento.fecha && (
                                                    <div className={styles.badge}>
                                                        <CalendarIcon />
                                                        {formatFecha(evento.fecha)}
                                                    </div>
                                                )}
                                                {evento.hora && (
                                                    <div className={styles.badge}>
                                                        <ClockIcon />
                                                        {formatHora(evento.hora)}
                                                    </div>
                                                )}
                                            </div>

                                            {evento.localidad_texto && (
                                                <div className={styles.location}>
                                                    <MapPin />
                                                    <span>{evento.localidad_texto}</span>
                                                </div>
                                            )}

                                            <button type="button" className={styles.moreInfoButton} onClick={() => openModal(evento)}>
                                                Más Información
                                            </button>
                                        </div>

                                        <div className={styles.rightTop}>
                                            {evento.imagen_url ? (
                                                <div className={styles.imageContainer}>
                                                    <img
                                                        src={evento.imagen_url}
                                                        alt={evento.titulo}
                                                        className={styles.image}
                                                        loading="lazy"
                                                    />
                                                </div>
                                            ) : (
                                                <div className={styles.mediaPlaceholder}>Sin imagen</div>
                                            )}
                                        </div>

                                        <div className={styles.map}>
                                            {mapUrl ? (
                                                <div className={styles.mapContainer}>
                                                    <iframe
                                                        title={`Mapa de ${evento.titulo}`}
                                                        width="100%"
                                                        height="100%"
                                                        style={{ border: 0 }}
                                                        loading="lazy"
                                                        referrerPolicy="no-referrer-when-downgrade"
                                                        src={mapUrl}
                                                    />
                                                </div>
                                            ) : (
                                                <div className={styles.mediaPlaceholder}>Sin mapa</div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            )
                        })
                    )}

                </div>

                {eventos.length > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={pagination.last_page}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
            {modal}
        </div>
    )
}

export default Eventos
