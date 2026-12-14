import { Outlet } from 'react-router-dom'
import Header from '../components/Navbar'
import Footer from '../components/Footer'

const Layout = () => {
    return (
        <>
            <Header />

            <main className="main-content">
                <Outlet />
            </main>

            <Footer />
        </>
    )
}

export default Layout
