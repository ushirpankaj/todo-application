const User = require('../models/User')
const Session = require('../models/Session')
const bcrypt = require('bcrypt')
const createError = require('../utils/response')
const {
    generateAccessToken,
    generateRefreshToken,
    hashToken,
} = require('../utils/token')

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

exports.login = async (userData, userAgent, ipAddress) => {
    const { email, password } = userData

    const user = await User.findOne({
        email: email.toLowerCase(),
    }).select('+password')

    if (!user || !user.isActive) {
        throw createError(401, 'Invalid credentials')
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
        throw createError(401, 'Invalid credentials')
    }

    // Create session
    const session = await Session.create({
        userId: user._id,
        refreshTokenHash: 'pending',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        userAgent: userAgent,
        ipAddress: ipAddress,
    })

    const accessToken = generateAccessToken(user._id, session._id)

    const refreshToken = generateRefreshToken(user._id, session._id)

    session.refreshTokenHash = hashToken(refreshToken)
    await session.save()

    return { accessToken, refreshToken, user }
}
