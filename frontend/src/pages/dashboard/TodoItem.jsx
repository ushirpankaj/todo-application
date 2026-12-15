import './todo.css'

import React from 'react'

const TodoItem = ({ todo, onDelete, onEdit, onToggle }) => {
    return (
        <div className="todo-item">
            <div className="todo-content">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id, !todo.completed)}
                />

                <div className="todo-details">
                    <h3>{todo.title}</h3>
                    <p>{todo.description}</p>
                </div>
            </div>

            <div className="todo-actions">
                <button className="edit-btn" onClick={() => onEdit(todo)}>
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(todo._id)}
                >
                    Delete
                </button>
            </div>
        </div>
    )
}

export default TodoItem
