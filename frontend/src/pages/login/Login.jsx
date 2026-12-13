import '../common.css'
import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Login = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const { login } = useAuth()

    const [formData, setFormData] = useState({
        email: location.state?.email || '',
        password: '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setLoading(true)

        try {
            await login(formData.email, formData.password)

            navigate('/dashboard', { replace: true })
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    'Login failed. Please check your credentials.',
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container">
            <div className="card">
                <h2 className="heading">Welcome Back</h2>

                <p className="subtitle">Login to your account</p>

                {error && <div className="error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="formGroup">
                        <label className="label">Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                    </div>

                    <div className="formGroup">
                        <label className="label">Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="input"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="button"
                        style={{
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="footer">
                    Don't have an account?{' '}
                    <Link to="/register" className="footer">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
