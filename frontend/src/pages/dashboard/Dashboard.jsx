import Navbar from '../../components/Navbar'
import { useAuth } from '../../context/AuthContext'

const Dashboard = () => {
    const { user, logout } = useAuth()

    return (
        <div>
            <Navbar />
        </div>
    )
}

export default Dashboard
