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

    useEffect(() => {
        async function fetchData() {
            const response = await api.get('/todo')
            setTodos(response.data.todos)
        }
        fetchData()
    }, [])

    // Add Todo
    const handleAdd = async (formData) => {
        try {
            const response = await api.post('/todo/create', formData)

            // Add newly created todo to the list
            setTodos((prevTodos) => [response.data.todo, ...prevTodos])
            setShowModal(false)
            toast.success(response.data.message || 'Todo added successfully')
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add todo')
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
        console.log('Edit Todo:', todo)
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
                    />
                ))}

                {todos.length === 0 && (
                    <p className="empty-message">No todos available.</p>
                )}
            </div>

            {showModal && (
                <TodoModal
                    onClose={() => setShowModal(false)}
                    onAdd={handleAdd}
                />
            )}
        </div>
    )
}

export default Dashboard
