/* ================= COMPONENTE HOME ================= */

import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { getEventos } from '../services/api'
import styles from './Home.module.css'

const ChevronLeft = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
)

const ChevronRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
    </svg>
)

const MapPin = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
)

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
)

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
)

/* ── Razones para participar ── */
const WHY_CARDS = [
    {
        color: '#c45f52',
        title: 'Visibiliza la cultura rural',
        desc: 'Damos espacio a las expresiones culturales de las comunidades que pocas veces aparecen en medios tradicionales.',
    },
    {
        color: '#b08d3b',
        title: 'Fortalece el tejido social',
        desc: 'Cada evento compartido conecta vecinos, organizaciones y territorios, construyendo comunidad desde la diversidad.',
    },
    {
        color: '#8a7c9b',
        title: 'Amplía tu convocatoria',
        desc: 'Llega a más personas interesadas en lo que ocurre cerca de ellas, de forma simple y sin costo.',
    },
    {
        color: '#5a9ca8',
        title: 'Pon tu localidad en el mapa',
        desc: 'Cada actividad publicada suma a la memoria cultural del territorio y lo posiciona ante la región.',
    },
    {
        color: '#6f849a',
        title: 'Celebra tus tradiciones',
        desc: 'Artesanía, gastronomía, música, danza: todas las expresiones tienen cabida y merecen ser compartidas.',
    },
    {
        color: '#7f907c',
        title: 'Es libre y colaborativo',
        desc: 'AlmaNatura es una plataforma sin fines de lucro, construida con y para las comunidades de la región.',
    },
]

/* ── Helpers ── */
const normalizeFecha = (fecha) => {
    if (!fecha) return ''
    const raw = String(fecha).trim()
    if (!raw) return ''

    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
        return `${raw}T12:00:00`
    }

    if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
        return raw
    }

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) {
        const [day, month, year] = raw.split('/')
        return `${year}-${month}-${day}T12:00:00`
    }

    return raw
}

const formatFecha = (fecha) => {
    if (!fecha) return ''
    const date = new Date(normalizeFecha(fecha))
    if (Number.isNaN(date.getTime())) return ''
    return new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long' }).format(date)
}

const formatHora = (hora) => {
    if (!hora) return ''
    return hora.slice(0, 5) + ' hrs'
}

/* ═══════════════════════════════════════════════ */

const Home = () => {
    const [eventos, setEventos] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [currentSlide, setCurrentSlide] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        let mounted = true
        const load = async () => {
            try {
                const data = await getEventos({ per_page: 2 })
                const eventosData = Array.isArray(data) ? data : data.data
                if (mounted) setEventos(Array.isArray(eventosData) ? eventosData.slice(0, 2) : [])
            } catch {
                if (mounted) setEventos([])
            } finally {
                if (mounted) setIsLoading(false)
            }
        }
        load()
        return () => { mounted = false }
    }, [])

    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) => (prev + 1) % eventos.length)
    }, [eventos.length])

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + eventos.length) % eventos.length)
    }

    // Auto-avance (comportamiento original)
    useEffect(() => {
        if (eventos.length > 1) {
            const id = setInterval(nextSlide, 5500)
            return () => clearInterval(id)
        }
    }, [eventos.length, nextSlide])

    /* ── Loading ── */
    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner} />
                </div>
            </div>
        )
    }

    /* ── Render ── */
    return (
        <div className={styles.container}>
            <div className={styles.content}>

                <span className={styles.sectionKicker}>
                    AlmaNatura · Cultura Rural
                </span>

                {/* ── HEADER ── */}
                <header className={styles.header}>
                    <br />
                    <h1 className={styles.sectionTitle}>Fundación AlmaNatura</h1>
                    <p className={styles.sectionSubtitle}>
                        Agenda cultural rural para visibilizar, compartir y fortalecer la cultura de los territorios.
                    </p>
                </header>

                {/* ── CARRUSEL PRÓXIMOS EVENTOS ── */}
                <section className={styles.carouselSection}>
                    <p className={styles.carouselLabelDesktop}>Próximos eventos:</p>
                    <br />
                    <p className={styles.carouselLabelMobile}>Próximos eventos</p>

                    {eventos.length === 0 ? (
                        <div className={styles.emptyState}>
                            Aún no hay eventos publicados. Vuelve pronto 🌿
                        </div>
                    ) : (
                        <div className={styles.carousel}>
                            {/* Track deslizante */}
                            <div
                                className={styles.carouselTrack}
                                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                            >
                                {eventos.map((evento) => (
                                    <div
                                        key={evento.id}
                                        className={styles.carouselSlide}
                                        onClick={() => navigate('/eventos')}
                                        role="link"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault()
                                                navigate('/eventos')
                                            }
                                        }}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {/* Imagen */}
                                        {evento.imagen_url ? (
                                            <div className={styles.carouselImage}>
                                                <img
                                                    src={evento.imagen_url}
                                                    alt={evento.titulo}
                                                    loading="eager"
                                                />
                                            </div>
                                        ) : (
                                            <div className={styles.carouselImagePlaceholder}>
                                                🌿
                                            </div>
                                        )}

                                        {/* Texto */}
                                        <div className={styles.carouselContent}>
                                            {evento.categoria && (
                                                <span className={styles.carouselBadge}>
                                                    {evento.categoria.nombre_categoria}
                                                </span>
                                            )}
                                            <h2 className={styles.carouselTitle}>{evento.titulo}</h2>

                                            <div className={styles.carouselMeta}>
                                                {evento.fecha && (
                                                    <div className={styles.carouselMetaRow}>
                                                        <CalendarIcon />
                                                        <span>{formatFecha(evento.fecha)}</span>
                                                    </div>
                                                )}
                                                {evento.hora && (
                                                    <div className={styles.carouselMetaRow}>
                                                        <ClockIcon />
                                                        <span>{formatHora(evento.hora)}</span>
                                                    </div>
                                                )}
                                                {evento.localidad_texto && (
                                                    <div className={styles.carouselMetaRow}>
                                                        <MapPin />
                                                        <span>{evento.localidad_texto}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <p className={styles.carouselDescription}>
                                                {evento.descripcion}
                                            </p>

                                            <span className={styles.carouselLink}>
                                                Ver agenda completa →
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Botones y dots (solo si hay más de 1) */}
                            {eventos.length > 1 && (
                                <>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); prevSlide() }}
                                        className={`${styles.carouselBtn} ${styles.carouselBtnPrev}`}
                                        aria-label="Anterior"
                                    >
                                        <ChevronLeft />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); nextSlide() }}
                                        className={`${styles.carouselBtn} ${styles.carouselBtnNext}`}
                                        aria-label="Siguiente"
                                    >
                                        <ChevronRight />
                                    </button>
                                    <div className={styles.carouselDots}>
                                        {eventos.map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={(e) => { e.stopPropagation(); setCurrentSlide(i) }}
                                                className={`${styles.dot} ${currentSlide === i ? styles.dotActive : ''}`}
                                                aria-label={`Ir a evento ${i + 1}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </section>

                {/* ── POR QUÉ PARTICIPAR ── */}
                <section className={styles.whySection}>
                    <h2 className={styles.whySectionTitle}>¿Por qué participar en AlmaNatura?</h2>
                    <p className={styles.whySectionDesc}>
                        La Fundación AlmaNatura impulsa esta agenda cultural rural para dar visibilidad a los eventos,
                        conectar comunidades y poner en valor la cultura de cada territorio.
                    </p>
                    <div className={styles.whyGrid}>
                        {WHY_CARDS.map((card) => (
                            <div
                                key={card.title}
                                className={styles.whyCard}
                                style={{
                                    '--card-color': card.color,
                                    '--card-color-soft': `${card.color}1a`,
                                    '--card-color-border': `${card.color}33`,
                                }}
                            >
                                <span className={styles.whyAccent} />
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    )
}

export default Home
