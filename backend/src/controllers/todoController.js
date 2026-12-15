const { findOneAndUpdate } = require('../models/Todo')
const todoService = require('../services/todoService')

exports.create = async (req, res, next) => {
    try {
        const todo = await todoService.create(req.body, req.user.id)

        return res.status(201).json({
            success: true,
            todo,
        })
    } catch (error) {
        next(error)
    }
}

exports.getAll = async (req, res, next) => {
    try {
        const todos = await todoService.getAll(req.user.id)

        return res.status(200).json({ success: true, todos })
    } catch (error) {
        next(error)
    }
}

exports.getById = async (req, res, next) => {
    try {
        const todo = await todoService.getById(req.params.id, req.user.id)

        return res.status(200).json({ success: true, todo })
    } catch (error) {
        next(error)
    }
}

exports.update = async (req, res, next) => {
    try {
        const todo = await todoService.update(req.body, req.user.id)

        return res.status(200).json({ success: true, todo })
    } catch (error) {
        next(error)
    }
}

exports.delete = async (req, res, next) => {
    try {
        await todoService.delete(req.params.id, req.user.id)

        return res
            .status(200)
            .json({ success: true, message: 'Todo item deleted successfully' })
    } catch (error) {
        next(error)
    }
}

exports.updatecompleted = async (req, res, next) => {
    try {
        const updatedTodo = await todoService.updatecompleted(
            req.params.id,
            req.body,
            req.user.id,
        )

        return res.status(200).json({ success: true, updatedTodo })
    } catch (error) {
        next(error)
    }
}
