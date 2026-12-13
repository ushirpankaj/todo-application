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
