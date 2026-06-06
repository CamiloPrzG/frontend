import { X } from 'lucide-react'
import styles from './EventFilters.module.css'

const EventFilters = ({ categories, filters, onFilterChange, onClearFilters }) => {
    const hasFilters = Boolean(filters.q || filters.localidad || filters.fecha || filters.categoria_id)

    return (
        <section className={styles.filtersContainer} aria-labelledby="event-filters-title">
            <div className={styles.filtersHeader}>
                <h2 id="event-filters-title" className={styles.filtersTitle}>Busca eventos</h2>
                {hasFilters && (
                    <button
                        type="button"
                        className={styles.clearButton}
                        onClick={onClearFilters}
                        aria-label="Limpiar búsqueda"
                    >
                        <X size={16} />
                        Limpiar
                    </button>
                )}
            </div>

            <div className={styles.searchGrid}>
                <label className={styles.field} htmlFor="event-search">
                    Palabra clave
                    <input
                        id="event-search"
                        type="search"
                        value={filters.q}
                        onChange={(event) => onFilterChange('q', event.target.value)}
                        placeholder="Nombre o tema del evento"
                    />
                </label>

                <label className={styles.field} htmlFor="event-location">
                    Localidad
                    <input
                        id="event-location"
                        type="search"
                        value={filters.localidad}
                        onChange={(event) => onFilterChange('localidad', event.target.value)}
                        placeholder="Comuna, sector o región"
                    />
                </label>

                <label className={styles.field} htmlFor="event-date">
                    Fecha
                    <input
                        id="event-date"
                        type="date"
                        value={filters.fecha}
                        onChange={(event) => onFilterChange('fecha', event.target.value)}
                    />
                </label>
            </div>

            <div className={styles.filtersList} aria-label="Categorías de eventos">
                <button
                    type="button"
                    className={`${styles.filterButton} ${!filters.categoria_id ? styles.active : ''}`}
                    onClick={() => onFilterChange('categoria_id', '')}
                    aria-pressed={!filters.categoria_id}
                >
                    Todas
                </button>
                {categories.map((category) => (
                    <button
                        type="button"
                        key={category.id}
                        className={`${styles.filterButton} ${Number(filters.categoria_id) === category.id ? styles.active : ''}`}
                        onClick={() => onFilterChange('categoria_id', String(category.id))}
                        aria-pressed={Number(filters.categoria_id) === category.id}
                    >
                        {category.nombre_categoria}
                    </button>
                ))}
            </div>
        </section>
    )
}

export default EventFilters
