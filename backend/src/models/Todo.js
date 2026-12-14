const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Todo title is required'],
            trim: true,
            maxlength: [200, 'Title cannot exceed 200 characters'],
        },

        description: {
            type: String,
            trim: true,
            default: '',
        },

        completed: {
            type: Boolean,
            default: false,
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    },
)

const Todo = mongoose.model('Todo', todoSchema)

module.exports = Todo
