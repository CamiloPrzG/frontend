import { ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './Pagination.module.css'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null

    const getPageNumbers = () => {
        const pages = []
        const maxVisible = 5
        const startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2))
        const endPage = Math.min(totalPages, startPage + maxVisible - 1)

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i)
        }

        return pages
    }

    const pages = getPageNumbers()

    return (
        <nav className={styles.pagination} aria-label="Paginación de eventos">
            <button
                className={styles.paginationButton}
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Página anterior"
            >
                <ChevronLeft size={18} />
                Anterior
            </button>

            <div className={styles.pageNumbers}>
                {pages.map((page) => (
                    <button
                        key={page}
                        className={`${styles.pageNumber} ${page === currentPage ? styles.active : ''}`}
                        onClick={() => onPageChange(page)}
                        aria-label={`Ir a página ${page}`}
                        aria-current={page === currentPage ? 'page' : undefined}
                    >
                        {page}
                    </button>
                ))}
            </div>

            <button
                className={styles.paginationButton}
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Página siguiente"
            >
                Siguiente
                <ChevronRight size={18} />
            </button>
        </nav>
    )
}

export default Pagination
