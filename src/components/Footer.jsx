import styles from './Footer.module.css'

/* ================= COMPONENTE FOOTER ================= */

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.brandSection}>
                    <img src="/images/almaLogo.jpg" alt="Fundacion AlmaNatura" className={styles.logo} />
                    <p className={styles.tagline}>FUNDACION ALMANATURA · AGENDA CULTURAL RURAL</p>
                </div>

            </div>

            <div className={styles.divider}></div>

            <div className={styles.bottom}>
                <p className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Fundacion AlmaNatura. Todos los derechos reservados.
                </p>
            </div>
        </div>
    </footer>
)

export default Footer
