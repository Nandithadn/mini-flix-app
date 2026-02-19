import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    const [scrolled, setScrolled] = useState(false)
    const user = JSON.parse(localStorage.getItem('miniflixUser'))

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('miniflixUser')
        navigate('/login')
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <h1 className="nav-logo" onClick={() => navigate('/')}>MiniFlix</h1>
            <div className="nav-right">
                {user && <div className="profile-icon">{user.name.charAt(0)}</div>}
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar
