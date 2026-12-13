import React, { createContext, useContext, useEffect, useState } from 'react'

import api, { setAccessToken } from '../api/axios'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Restore session on page refresh
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const response = await api.post('/auth/refresh')

                setAccessToken(response.data.accessToken)

                const userResponse = await api.get('/auth/me')

                setUser(userResponse.data.user)
            } catch (error) {
                setAccessToken(null)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        initializeAuth()
    }, [])

    // Login
    const login = async (email, password) => {
        const response = await api.post('/auth/login', {
            email,
            password,
        })

        setAccessToken(response.data.accessToken)

        const userResponse = await api.get('/auth/me')

        setUser(userResponse.data.user)
    }

    // Logout
    const logout = async () => {
        try {
            await api.post('/auth/logout')
        } finally {
            setAccessToken(null)
            setUser(null)
        }
    }

    useEffect(() => {
        const handleLogout = () => {
            setAccessToken(null)
            setUser(null)
        }

        window.addEventListener('auth:logout', handleLogout)

        return () => {
            window.removeEventListener('auth:logout', handleLogout)
        }
    }, [])

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
