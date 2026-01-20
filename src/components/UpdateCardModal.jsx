import React, { useState, useEffect } from 'react';
import iconClose from '../assets/icon-cross.svg'; // Ensure you have a close icon or use text "X"

const UpdateCardModal = ({ isOpen, onClose, initialData, onUpdate }) => {
    // 1. Local state for form fields
    const [formData, setFormData] = useState({
        question: '',
        answer: '',
        category: ''
    });

    // 2. When the modal opens or data changes, update the form state
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData, isOpen]);

    // 3. Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // 4. Handle Submit
    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData); // Send updated data back to parent
        onClose(); // Close modal
    };

    // If modal is closed, do not render anything
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            {/* Stop click propagation so clicking inside the box doesn't close it */}
            <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
                
                {/* Header */}
                <div className="modal-header">
                    <h2>Edit your card</h2>
                    <button className="btn-close" onClick={onClose}>
                        {/* Use your SVG or a simple X */}
                        {iconClose ? <img src={iconClose} alt="Close" /> : <span>✕</span>}
                    </button>
                </div>

                {/* Form */}
                <form className="edit-form" onSubmit={handleSubmit}>
                    
                    {/* Question */}
                    <div className="form-group">
                        <label htmlFor="edit-question">Question</label>
                        <input 
                            type="text" 
                            id="edit-question" 
                            name="question"
                            className="input-field" 
                            value={formData.question}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Answer */}
                    <div className="form-group">
                        <label htmlFor="edit-answer">Answer</label>
                        <textarea 
                            id="edit-answer" 
                            name="answer"
                            className="input-field textarea-field" 
                            value={formData.answer}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    {/* Category */}
                    <div className="form-group">
                        <label htmlFor="edit-category">Category</label>
                        <input 
                            type="text" 
                            id="edit-category" 
                            name="category"
                            className="input-field" 
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="modal-actions">
                        <button type="submit" className="btn-primary-action">
                            Update Card
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default UpdateCardModal;