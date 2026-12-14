import './navbar.css'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const { logout } = useAuth()
    const navigate = useNavigate()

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
        <header className="header">
            <h2 className="logo">TODO</h2>
            <button onClick={handleLogout} className="logoutButton">
                Logout
            </button>
        </header>
    )
}

export default Navbar
