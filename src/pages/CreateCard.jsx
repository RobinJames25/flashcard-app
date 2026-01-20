import React, { useState } from 'react';
import Toast from '../components/Toast';
import Header from '../components/Header'; // <--- IMPORT
import '../assets/css/CreateCard.css';
// import logoLarge removed (not needed here anymore)

const CreateCard = () => {
    const [showToast, setShowToast] = useState(false);

    const handleCreateCard = () => {
        // Logic to save card would go here...
        setShowToast(true);
    }

  return (
    <>
      {/* Reusable Header */}
      <Header />

      {/* Main Content Wrapper */}
      <div className="create-wrapper">
        
        {/* Form Section */}
        <section className="form-card">
          
          <div className="form-group">
            <label htmlFor="question">Question</label>
            <input 
              type="text" 
              id="question" 
              className="input-field" 
              placeholder="e.g., What is the capital of France?" 
            />
          </div>

          <div className="form-group">
            <label htmlFor="answer">Answer</label>
            <textarea 
              id="answer" 
              className="input-field textarea-field" 
              placeholder="e.g., Paris"
            ></textarea>
          </div>

            <div className="form-group">
            <label htmlFor="category">Category</label>
            <input 
                type="text" 
                id="category" 
                className="input-field" 
                placeholder="e.g., Geography" 
            />
            </div>

            <div className="form-actions">
            <button className="btn-primary-action" onClick={handleCreateCard}>
                <span className="plus-icon">+</span> Create Card
            </button>
            </div>

        </section>

        {/* List Section (Empty State) */}
        <section className="list-section">
            <h2>No cards yet</h2>
            <p>Add your first card using the form above and it will show up here.</p>
        </section>

      </div>

      {showToast && (
        <Toast 
            message="Card created successfully."
            onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
};

export default CreateCard;