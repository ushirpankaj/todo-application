import './todo.css'

import { useEffect, useState } from 'react'
import TodoItem from './TodoItem'
import './Todo.css'
import api from '../../api/axios'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Dashboard = () => {
    const [todos, setTodos] = useState([])

    useEffect(() => {
        async function fetchData() {
            const response = await api.get('/todo')
            setTodos(response.data.todos)
        }
        fetchData()
    }, [])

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
                <button className="add-btn">+ Add Todo</button>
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
        </div>
    )
}

export default Dashboard
