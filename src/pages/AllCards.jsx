import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import CardMenu from '../components/CardMenu';
import UpdateCardModal from '../components/UpdateCardModal';
import DeleteCardModal from '../components/DeleteCardModal';
import Toast from '../components/Toast';
import Header from '../components/Header';
import '../assets/css/AllCards.css';

// IMPORT DATA
import { MOCK_CARDS } from '../data/mockData';
import iconBrain from '../assets/icon-mastered.svg'; 

const AllCards = () => {
  const navigate = useNavigate();
  const [hideMastered, setHideMastered] = useState(false);

  // ... (Keep existing modal state logic: isEditModalOpen, currentCard, etc.) ...
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentCard, setCurrentCard] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [cardToDelete, setCardToDelete] = useState(null);
  const [toast, setToast] = useState({ show: false, message: ''});

  // Filter Logic
  const visibleCards = hideMastered 
    ? MOCK_CARDS.filter(card => !card.mastered) 
    : MOCK_CARDS;

  // ... (Keep existing handlers: handleEditClick, handleUpdateCard, etc.) ...
  const showToast = (message) => setToast({ show: true, message });
  
  const handleEditClick = (card) => {
      setCurrentCard(card);
      setIsEditModalOpen(true);
  };
  
  const handleDeleteClick = (card) => {
      setCardToDelete(card);
      setIsDeleteModalOpen(true);
  };

  const handleUpdateCard = () => { setIsEditModalOpen(false); showToast("Card updated successfully."); };
  const handleConfirmDelete = () => { setIsDeleteModalOpen(false); showToast("Card deleted."); };

  // NEW: Navigate to Study Mode with the selected card
  const handleCardClick = (card) => {
      navigate('/', { state: { activeCardId: card.id } });
  };

  return (
    <>
      <Header />
      <div className="app-container">
        <main className="card-dashboard">
          <div className="toolbar">
            {/* ... Filters ... */}
            <div className="filters">
              <CategoryFilter />
              <label className="checkbox-container">
                <input type="checkbox" checked={hideMastered} onChange={() => setHideMastered(!hideMastered)} /> 
                <span className="checkmark"></span> Hide Mastered
              </label>
            </div>
            <button className="btn-outline">Shuffle 🔀</button>
          </div>

          <div className="divider"></div>

          <div className="card-grid">
            {visibleCards.map((card) => (
              <article 
                key={card.id} 
                className={`flashcard ${card.mastered ? 'mastered' : ''}`}
                onClick={() => handleCardClick(card)} // <--- CLICK HANDLER ADDED
                style={{ cursor: 'pointer' }} // Add pointer cursor
              >
                <div className="card-header">
                  <h3>{card.question}</h3>
                </div>
                
                <div className="card-body">
                  <span className="label">Answer:</span>
                  <p>{card.answer}</p>
                </div>
                
                <div className="card-footer">
                  <span className="tag">{card.category}</span>
                  
                  {card.mastered ? (
                    <div className="status-badge">
                      <img src={iconBrain} alt="Brain" className="brain-icon" />
                      <span>Mastered 5/5</span>
                    </div>
                  ) : (
                    <div className="status">
                      <div className="progress-bar">
                        <div className="fill" style={{ width: `${(card.progress / 5) * 100}%` }}></div>
                      </div>
                      <span className="score">{card.progress}/5</span>
                    </div>
                  )}

                  {/* CardMenu handles e.stopPropagation internally, 
                      so clicking it won't trigger handleCardClick */}
                  <CardMenu 
                    onEdit={() => handleEditClick(card)} 
                    onDelete={() => handleDeleteClick(card)}
                  />
                </div>
              </article>
            ))}

            <div className="create-card-btn" onClick={(e) => { e.stopPropagation(); navigate('/create'); }}>
              <div className="icon">+</div>
              <span>Create Card</span>
            </div>
          </div>
        </main>

        {/* ... Keep Modals and Toast components here ... */}
        <UpdateCardModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} initialData={currentCard} onUpdate={handleUpdateCard} />
        <DeleteCardModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleConfirmDelete} />
        {toast.show && <Toast message={toast.message} onClose={() => setToast({ ...toast, show: false })} />}
      </div>
    </>
  );
};

export default AllCards;