/* ================= COMPONENTE EVENTOS ================= */

import { useState, useEffect } from 'react';
import { getEventos } from '../services/api';
import styles from './Eventos.module.css';

const MapPin = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
)

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
)

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
)

const getGoogleMapsEmbed = (ubicacionCode) => {
    if (!ubicacionCode) return null;
    try {
        const srcMatch = ubicacionCode.match(/src="([^"]+)"/);
        if (srcMatch && srcMatch[1]) {
            return srcMatch[1];
        }
        if (ubicacionCode.startsWith('http')) {
            return ubicacionCode;
        }
        return null;
    } catch (err) {
        console.error('Error procesando ubicación:', err);
        return null;
    }
};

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

const Eventos = () => {
    const [eventos, setEventos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const loadEventos = async () => {
            try {
                const data = await getEventos();
                if (isMounted) {
                    setEventos(Array.isArray(data) ? data : []);
                }
            } catch {
                if (isMounted) {
                    setError('Error al cargar los eventos. Por favor, intenta más tarde.');
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadEventos();

        return () => {
            isMounted = false;
        };
    }, []);

    const formatFecha = (fecha) => {
        if (!fecha) return ''
        const date = new Date(normalizeFecha(fecha))
        if (Number.isNaN(date.getTime())) return ''
        return new Intl.DateTimeFormat('es-CL', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(date)
    }

    const formatHora = (hora) => {
        if (!hora) return ''
        return hora.slice(0, 5) + ' hrs'
    }

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Cargando eventos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                {/* ================= CABECERA ================= */}
                <div className={styles.sectionHeader}>
                    <h1 className={styles.title}>Eventos y Actividades</h1>
                    <span className={styles.sectionKicker}>
                        AlmaNatura · Cultura Rural
                    </span>
                </div>

                <p className={styles.subtitle}>
                    Descubre las próximas actividades culturales, ferias y encuentros en diferentes localidades.
                    Acompáñanos a vivir la cultura rural, conocer nuevas expresiones y fortalecer nuestras tradiciones.
                </p>

                {/* ================= CUADRÍCULA DE EVENTOS ================= */}
                <div className={styles.eventosGrid}>
                    {eventos.length === 0 ? (
                        <div className={styles.emptyState}>
                            Aún no hay eventos publicados. Vuelve pronto 🌿
                        </div>
                    ) : (
                        eventos.map((evento) => {
                            const mapUrl = getGoogleMapsEmbed(evento.mapa_url);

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
                                        </div>

                                        <div className={styles.leftBottom}>
                                            {evento.descripcion && (
                                                <p className={styles.description}>
                                                    {evento.descripcion}
                                                </p>
                                            )}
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

                                        <div className={styles.rightBottom}>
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
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default Eventos;
