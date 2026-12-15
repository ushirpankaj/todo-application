import './todo.css'

import { useEffect, useState } from 'react'
import TodoItem from './TodoItem'
import './Todo.css'
import api from '../../api/axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TodoModal from './TodoModal'

const Dashboard = () => {
    const [todos, setTodos] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [selectedTodo, setSelectedTodo] = useState(null)

    useEffect(() => {
        async function fetchData() {
            const response = await api.get('/todo')
            setTodos(response.data.todos)
        }
        fetchData()
    }, [])

    // Add/Edit Todo
    const handleSubmit = async (formData) => {
        try {
            let response

            if ('_id' in formData) {
                // Update existing Todo
                response = await api.put('/todo/update', formData)

                setTodos((prevTodos) =>
                    prevTodos.map((todo) =>
                        todo._id === formData._id ? response.data.todo : todo,
                    ),
                )

                toast.success(
                    response.data.message || 'Todo updated successfully',
                )
            } else {
                // Create new Todo
                response = await api.post('/todo/create', formData)

                setTodos((prevTodos) => [response.data.todo, ...prevTodos])

                toast.success(
                    response.data.message || 'Todo added successfully',
                )
            }

            setShowModal(false)
            setSelectedTodo(null)
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong')
        }
    }

    // Delete Todo
    const handleDelete = async (id) => {
        const response = await api.delete(`/todo/${id}`)
        setTodos((prevTodos) => prevTodos.filter((todo) => todo._id !== id))
        toast.success(response.data.message)
    }

    // Edit Todo
    const handleEdit = (todo) => {
        setSelectedTodo(todo)
        setShowModal(true)
    }

    const onCloseModal = () => {
        setShowModal(false)
        setSelectedTodo(null)
    }

    const handleToggle = async (id, completed) => {
        try {
            const response = await api.patch(`/todo/updatecompleted/${id}`, {
                completed,
            })

            setTodos((prevTodos) =>
                prevTodos.map((todo) =>
                    todo._id === id ? { ...todo, completed } : todo,
                ),
            )

            toast.success('Todo status updated')
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Failed to update status',
            )
        }
    }

    return (
        <div className="todo-container">
            <ToastContainer />
            <div className="todo-header">
                <h2>My Todos</h2>
                <button className="add-btn" onClick={() => setShowModal(true)}>
                    + Add Todo
                </button>
            </div>

            <div className="todo-list">
                {todos.map((todo) => (
                    <TodoItem
                        key={todo._id}
                        todo={todo}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onToggle={handleToggle}
                    />
                ))}

                {todos.length === 0 && (
                    <p className="empty-message">No todos available.</p>
                )}
            </div>

            {showModal && (
                <TodoModal
                    onClose={onCloseModal}
                    onSubmit={handleSubmit}
                    selectedTodo={selectedTodo}
                />
            )}
        </div>
    )
}

export default Dashboard
