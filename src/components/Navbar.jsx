import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Camera, LogIn, Mail, MessageCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import styles from './Navbar.module.css'

/* ================= CONFIGURACIÓN Y DATOS ================= */

const sectionData = {
    '/': { color: '#c45f52', label: 'Inicio' },
    '/eventos': { color: '#b08d3b', label: 'Eventos' },
    '/nosotros': { color: '#8a7c9b', label: 'Nosotros' },
    '/contacto': { color: '#5a9ca8', label: 'Contacto' },
    '/login': { color: '#6f849a', label: 'Acceso' }
}

const links = [
    { to: '/', label: 'Inicio' },
    { to: '/eventos', label: 'Eventos' },
    { to: '/nosotros', label: 'Nosotros' },
    { to: '/contacto', label: 'Contacto' }
]

const getLogoRing = (color) => {
    if (!color || color === 'rgba(0, 0, 0, 0.9)') return 'rgba(255, 255, 255, 0.25)'
    const hex = color.replace('#', '')
    const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex
    const value = parseInt(full, 16)
    const r = (value >> 16) & 255
    const g = (value >> 8) & 255
    const b = value & 255
    return `rgba(${r}, ${g}, ${b}, 0.45)`
}

/* ================= COMPONENTE NAVBAR PRINCIPAL ================= */

const Navbar = ({ isMobile }) => {
    const location = useLocation()
    const currentSection = sectionData[location.pathname] || { color: 'rgba(0, 0, 0, 0.9)', label: '' }

    if (isMobile) {
        return <NavbarMobile currentSection={currentSection} />
    }

    return <NavbarDesktop />
}

/* ================= COMPONENTE NAVBAR MOBILE ================= */

const NavbarMobile = ({ currentSection }) => {
    const [isOpen, setIsOpen] = useState(false)
    const drawerRef = useRef(null)
    const menuButtonRef = useRef(null)
    const firstLinkRef = useRef(null)

    const toggleMenu = () => setIsOpen((open) => !open)
    const closeMenu = useCallback(() => {
        setIsOpen(false)
        menuButtonRef.current?.focus()
    }, [])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }

        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    useEffect(() => {
        if (!isOpen) return undefined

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
                closeMenu()
                return
            }

            if (event.key !== 'Tab') return

            const focusableElements = Array.from(drawerRef.current?.querySelectorAll(focusableSelector) || [])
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

        firstLinkRef.current?.focus()
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [closeMenu, isOpen])

    const logoRingColor = getLogoRing(currentSection.color)

    return (
        <>
            <header className={styles.mobileHeader}>
                <NavLink to="/login" className={styles.mobileLoginButton} aria-label="Acceder">
                    <LogIn size={24} />
                </NavLink>

                <img src="/images/almaLogo.jpg" alt="Fundacion AlmaNatura" className={styles.mobileLogo} />

                <button
                    ref={menuButtonRef}
                    className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
                    onClick={toggleMenu}
                    aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isOpen}
                    aria-controls="menu-principal-movil"
                >
                    Menú
                </button>
            </header>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            className={styles.overlay}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={closeMenu}
                        />
                        <motion.nav
                            id="menu-principal-movil"
                            ref={drawerRef}
                            className={styles.drawer}
                            aria-label="Menú principal"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ duration: 0.3 }}
                            style={{
                                '--active-color': currentSection.color,
                                '--logo-ring': logoRingColor
                            }}
                        >
                            <div className={styles.backgroundText} data-text={currentSection.label}>
                                {currentSection.label}
                            </div>
                            <div className={styles.activeColorOverlay} />

                            <div className={styles.logoContainer}>
                                <img src="/images/almaLogo.jpg" alt="Fundacion AlmaNatura" className={styles.logo} />
                            </div>

                            <div className={styles.navContent}>
                                {links.map((link, index) => (
                                    <NavLink
                                        key={link.to}
                                        ref={index === 0 ? firstLinkRef : undefined}
                                        to={link.to}
                                        className={({ isActive }) =>
                                            `${styles.navLink} ${isActive ? styles.active : ''}`
                                        }
                                        onClick={closeMenu}
                                    >
                                        {link.label}
                                    </NavLink>
                                ))}
                                <NavLink
                                    to="/login"
                                    className={({ isActive }) =>
                                        `${styles.navLink} ${isActive ? styles.active : ''}`
                                    }
                                    onClick={closeMenu}
                                >
                                    Acceso
                                </NavLink>
                            </div>

                            <div className={styles.socialLinks}>
                                <a
                                    href="https://wa.me/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.socialIcon}
                                    aria-label="WhatsApp"
                                >
                                    <MessageCircle size={28} />
                                </a>
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.socialIcon}
                                    aria-label="Instagram"
                                >
                                    <Camera size={28} />
                                </a>
                                <a
                                    href="mailto:contacto@almanatura.org"
                                    className={styles.socialIcon}
                                    aria-label="Correo"
                                >
                                    <Mail size={28} />
                                </a>
                            </div>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

/* ================= COMPONENTE NAVBAR DESKTOP ================= */

const NavbarDesktop = () => {
    const [topOffset, setTopOffset] = useState(0)
    const [hovered, setHovered] = useState(null)
    const navRef = useRef(null)
    const ticking = useRef(false)
    const location = useLocation()

    const hoverMap = [
        { label: 'Inicio', color: '#c45f52' },
        { label: 'Eventos', color: '#b08d3b' },
        { label: 'Nosotros', color: '#8a7c9b' },
        { label: 'Contacto', color: '#5a9ca8' },
        { label: 'Acceso', color: '#6f849a' }
    ]

    const updatePosition = useCallback(() => {
        const footer = document.querySelector('footer')
        const nav = navRef.current
        if (!footer || !nav) {
            setTopOffset(0)
            ticking.current = false
            return
        }

        const footerTop = footer.getBoundingClientRect().top
        const navHeight = nav.getBoundingClientRect().height
        const navTop = 12
        const margin = 16
        const navBottomNormal = navTop + navHeight

        if (window.scrollY <= 0 || footerTop <= 0) {
            setTopOffset(0)
            ticking.current = false
            return
        }

        if (footerTop >= window.innerHeight + margin) {
            setTopOffset(0)
            ticking.current = false
            return
        }

        if (footerTop < navBottomNormal + margin) {
            const overlap = navBottomNormal + margin - footerTop
            setTopOffset(-Math.max(0, overlap))
        } else {
            setTopOffset(0)
        }

        ticking.current = false
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            if (!ticking.current) {
                requestAnimationFrame(updatePosition)
                ticking.current = true
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', updatePosition)
        updatePosition()

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', updatePosition)
        }
    }, [updatePosition])

    useLayoutEffect(() => {
        setTopOffset(0)
        ticking.current = false
        updatePosition()
    }, [location.pathname, updatePosition])

    return (
        <nav
            ref={navRef}
            className={styles.sidebar}
            style={{
                transform: topOffset ? `translateY(${topOffset}px)` : 'none',
                '--hover-color': hovered?.color || 'transparent',
                '--logo-ring': getLogoRing(hovered?.color)
            }}
        >
            <div
                className={`${styles.hoverOverlay} ${hovered ? styles.hoverOverlayActive : ''}`}
                data-text={hovered?.label || ''}
            />
            <div className={styles.logoContainer}>
                <img src="/images/almaLogo.jpg" alt="Fundacion AlmaNatura" className={styles.logo} />
            </div>
            <div className={styles.navContent}>
                {links.map((link, index) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                        }
                        onMouseEnter={() => setHovered(hoverMap[index])}
                        onMouseLeave={() => setHovered(null)}
                    >
                        {link.label}
                    </NavLink>
                ))}
                <NavLink
                    to="/login"
                    className={({ isActive }) =>
                        isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                    }
                    onMouseEnter={() => setHovered(hoverMap[4])}
                    onMouseLeave={() => setHovered(null)}
                >
                    Acceso
                </NavLink>
            </div>
        </nav>
    )
}

export default Navbar
