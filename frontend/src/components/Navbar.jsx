import { useState } from 'react'
import './navbar.css'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { logout } = useAuth()

    // Logout
    const handleLogout = async () => {
        try {
            await logout()
            navigate('/login', { replace: true })
        } catch (error) {
            console.error('Logout failed:', error)
        }
    }

    return (
        <nav className="navbar">
            <div className="nav-logo">TODO</div>
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                ☰
            </button>
            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                <li>
                    <a onClick={handleLogout}>Logout</a>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
