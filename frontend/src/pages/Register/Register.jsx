import '../common.css'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../api/axios'

const Register = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    // Handle registration
    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setLoading(true)

        try {
            const response = await api.post('/auth/register', formData)
            console.log('Response : ', response)
            setSuccess(response.data.message)

            // Redirect to login after successful registration
            setTimeout(() => {
                navigate('/login', {
                    replace: true,
                    state: {
                        email: formData.email,
                    },
                })
            }, 1200)
        } catch (error) {
            setError(
                error.response?.data?.message ||
                    'Registration failed. Please try again.',
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container">
            <div className="card">
                <h2 className="heading">Create Account</h2>

                <p className="subtitle">Register to get started</p>

                {error && <div className="error">{error}</div>}

                {success && <div className="success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div className="formGroup">
                        <label className="label">Full Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            minLength={2}
                            maxLength={100}
                            required
                            className="input"
                        />
                    </div>

                    {/* Email */}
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

                    {/* Password */}
                    <div className="formGroup">
                        <label className="label">Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
                            maxLength={128}
                            required
                            className="input"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="formGroup">
                        <label className="label">Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            minLength={8}
                            maxLength={128}
                            required
                            className="input"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="button"
                        style={{
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <p className="footer">
                    Already have an account?{' '}
                    <Link to="/login" className="link">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Register
