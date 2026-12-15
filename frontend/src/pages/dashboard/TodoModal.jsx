import './modal.css'
import { useEffect, useState } from 'react'

const TodoModal = ({ onClose, onSubmit, selectedTodo }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
    })

    useEffect(() => {
        if (selectedTodo) {
            setFormData({
                _id: selectedTodo._id,
                title: selectedTodo.title || '',
                description: selectedTodo.description || '',
            })
        } else {
            setFormData({
                title: '',
                description: '',
            })
        }
    }, [selectedTodo])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        onSubmit(formData)
    }

    const isEdit = Boolean(selectedTodo)

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{isEdit ? 'Edit Todo' : 'Add New Todo'}</h2>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onClose}
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Enter todo title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            placeholder="Enter todo description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            required
                        />
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button type="submit" className="save-btn">
                            {isEdit ? 'Update Todo' : 'Add Todo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default TodoModal
