const userService = require('../services/userService')
const mongoose = require('mongoose')

exports.getById = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID',
            })
        }

        const user = await userService.getById(id)

        return res.status(200).json({
            success: true,
            message: 'User fetched successfully',
            user,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers()

        return res.status(200).json({
            success: true,
            message: 'All users fetched successfully',
            users,
        })
    } catch (error) {
        next(error)
    }
}

exports.deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID',
            })
        }

        await userService.deleteUser(id)

        return res.status(200).json({
            success: true,
            message: 'User delete successfully',
        })
    } catch (error) {
        next(error)
    }
}

exports.updateUser = async (req, res, next) => {
    try {
        const { id } = req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid user ID',
            })
        }

        const updatedUser = await userService.updateUser(id, req.body)

        return res.status(200).json({
            success: true,
            message: 'User update successfully',
            user: updatedUser,
        })
    } catch (error) {
        next(error)
    }
}
