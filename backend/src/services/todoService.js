const Todo = require('../models/Todo')
const createError = require('../utils/response')

exports.create = async (body, userId) => {
    return await Todo.create({
        title: body.title,
        description: body.description,
        userId: userId,
    })
}

exports.getAll = async (userId) => {
    return await Todo.find({ userId: userId }).sort({ createdAt: -1 })
}

exports.getById = async (id, userId) => {
    const todo = await Todo.findOne({ _id: id, userId: userId })

    if (!todo) {
        throw createError(404, 'Todo item not found')
    }

    return todo
}

exports.update = async () => {}

exports.delete = async (id, userId) => {
    await this.getById(id, userId)

    await Todo.deleteOne({ _id: id, userId: userId })
}
