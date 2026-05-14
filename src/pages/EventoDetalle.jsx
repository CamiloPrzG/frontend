import { useParams } from 'react-router-dom'

/* ================= COMPONENTE DETALLE DE EVENTO ================= */

const EventoDetalle = () => {
    const { id } = useParams()

    /* ================= RENDERIZADO ================= */

    return (
        <section className="page">
            <header className="page-header">
                <h1>Detalle del evento</h1>
                <p>Evento #{id}</p>
            </header>
            <div className="page-card">
                <p>Informacion del evento en construccion.</p>
            </div>
        </section>
    )
}

export default EventoDetalle
