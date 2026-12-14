import { Outlet } from 'react-router-dom'
import Header from '../components/Navbar'
import Footer from '../components/Footer'

const Layout = () => {
    return (
        <>
            <Header />

            <main style={{ margin: '50px' }}>
                <Outlet />
            </main>

            <Footer />
        </>
    )
}

export default Layout
