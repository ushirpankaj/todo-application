const { setRefreshCookie, clearRefreshCookie } = require('../utils/cookie')
const createError = require('../utils/response')
const authService = require('../services/authService')

exports.register = async (req, res, next) => {
    try {
        const user = await authService.register(req.body)

        return res.status(201).json({
            success: true,
            message: 'Registration successful. Please login.',
            user: { name: user.name, email: user.email },
        })
    } catch (error) {
        // Handle duplicate email race condition
        if (error.code === 11000) {
            throw createError(409, 'Email is already registered')
        }

        console.error('Registration error:', error)

        next(error)
    }
}

exports.login = async (req, res, next) => {
    try {
        const userAgent = req.get('user-agent')
        const ipAddress = req.ip
        const userData = await authService.login(req.body, userAgent, ipAddress)

        setRefreshCookie(res, userData.refreshToken)

        return res.status(200).json({
            message: 'Login successful',
            accessToken: userData.accessToken,
            user: {
                id: userData.user._id,
                name: userData.user.name,
                email: userData.user.email,
            },
        })
    } catch (error) {
        next(error)
    }
}

exports.refresh = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            throw createError(401, 'Refresh token missing')
        }

        const { newRefreshToken, newAccessToken, user } =
            await authService.refresh(refreshToken)

        setRefreshCookie(res, newRefreshToken)

        return res.status(200).json({
            accessToken: newAccessToken,
            user: user,
        })
    } catch (error) {
        clearRefreshCookie(res)
        next(error)
    }
}

exports.logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if (!refreshToken) {
            throw createError(401, 'refresh token missing')
        }

        await authService.logout(refreshToken)
        clearRefreshCookie(res)

        return res.status(200).json({
            message: 'Logout successful',
        })
    } catch (error) {
        next(error)
    }
}
