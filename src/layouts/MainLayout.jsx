import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import TextSizeControls from '../components/TextSizeControls'

const MainLayout = ({ children }) => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024)
    const location = useLocation()
    const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname === '/login'

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 1024)
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [location.pathname])

    if (isAdminRoute) {
        return children
    }

    return (
        <div className="app-shell">
            <Navbar isMobile={isMobile} />
            <main className="main-content" style={{ marginLeft: isMobile ? '0' : '18rem' }}>
                {children}
            </main>
            <Footer />
            <TextSizeControls isMobile={isMobile} />
        </div>
    )
}

export default MainLayout
