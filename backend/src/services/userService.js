const User = require('../models/User')
const createError = require('../utils/response')

exports.getById = async (id) => {
    const user = await User.findById(id)

    if (!user) {
        throw createError(404, 'User not found')
    }

    return user
}

exports.getAllUsers = async () => {
    return await User.find()
}

exports.deleteUser = async (id) => {
    const user = await User.findById(id)

    if (!user) {
        throw createError(404, 'User not found')
    }
    await User.findByIdAndDelete(id)
}

exports.updateUser = async (id, body) => {
    const { name, email } = body

    if (name === undefined && email === undefined) {
        throw createError(400, 'Name or email is required')
    }

    // Validate name
    if (name !== undefined) {
        if (!name || typeof name !== 'string' || name.trim().length < 2) {
            throw createError(400, 'Name must contain at least 2 characters')
        }
    }

    // Validate email
    if (email !== undefined) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
            throw createError(400, 'Invalid email address')
        }
    }

    // Prepare update data
    const updateData = {}

    if (name !== undefined) {
        updateData.name = name.trim()
    }

    if (email !== undefined) {
        updateData.email = email.trim().toLowerCase()
    }

    const user = await User.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true },
    ).select('-password')

    if (!user) {
        throw createError(404, 'User not found')
    }

    return user
}
