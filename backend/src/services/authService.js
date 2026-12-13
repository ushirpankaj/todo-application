const User = require('../models/User')
const bcrypt = require('bcrypt')
const createError = require('../utils/response')

exports.register = async (userData) => {
    const { name, email, password, confirmPassword } = userData

    // 1. Validate required fields
    if (!name || !email || !password || !confirmPassword) {
        throw createError(400, 'All fields are required')
    }

    // 2. Validate name
    const trimmedName = name.trim()

    if (trimmedName.length < 2 || trimmedName.length > 100) {
        throw createError(400, 'Name must be between 2 and 100 characters')
    }

    // 3. Validate email
    const normalizedEmail = email.trim().toLowerCase()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(normalizedEmail)) {
        throw createError(400, 'Please enter a valid email address')
    }

    // 4. Validate password
    if (password.length < 8 || password.length > 128) {
        throw createError(400, 'Password must be between 8 and 128 characters')
    }

    if (password !== confirmPassword) {
        throw createError(400, 'Passwords do not match')
    }

    // 5. Check existing user
    const existingUser = await User.findOne({
        email: normalizedEmail,
    })

    if (existingUser) {
        throw createError(409, 'Email is already registered')
    }

    // 6. Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // 7. Create user
    const user = await User.create({
        name: trimmedName,
        email: normalizedEmail,
        password: hashedPassword,
    })

    return user
}
