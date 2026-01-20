import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import CategoryFilter from '../components/CategoryFilter';
import '../assets/css/Dashboard.css';

// Import Assets
import iconShuffle from '../assets/icon-shuffle.svg';
import iconCheck from '../assets/icon-circle-check.svg'; 
import iconReset from '../assets/icon-reset.svg'; 
import iconChevronLeft from '../assets/icon-chevron-left.svg'; 
import iconChevronRight from '../assets/icon-chevron-right.svg'; 
import statsTotal from '../assets/icon-stats-total.svg';
import statsMastered from '../assets/icon-stats-mastered.svg';
import statsInProgress from '../assets/icon-stats-in-progress.svg';
import statsNotStarted from '../assets/icon-stats-not-started.svg';

// Import Data
import { MOCK_CARDS } from '../data/mockData';

const Dashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [activeCard, setActiveCard] = useState(null);
    const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
    const [isMastered, setIsMastered] = useState(false);

    // On Load: Check if a card ID was passed via Router State
    useEffect(() => {
        if (location.state && location.state.activeCardId) {
            const foundCard = MOCK_CARDS.find(c => c.id === location.state.activeCardId);
            if (foundCard) setActiveCard(foundCard);
        } else if (MOCK_CARDS.length > 0) {
            // Fallback: If no card selected, show the first one automatically
            setActiveCard(MOCK_CARDS[0]);
        }
    }, [location.state]);

    // 2. Reset Visuals when Active Card Changes
    useEffect(() => {
        if (activeCard) {
            setIsAnswerRevealed(false);
            setIsMastered(activeCard.mastered); // Sync with data
        }
    }, [activeCard]);

    // 3. Navigation Logic
    // Find index of current card in the array
    const currentIndex = activeCard ? MOCK_CARDS.findIndex(c => c.id === activeCard.id) : 0;
    const hasNext = currentIndex < MOCK_CARDS.length - 1;
    const hasPrev = currentIndex > 0;

    const handleNext = () => {
        if (hasNext) setActiveCard(MOCK_CARDS[currentIndex + 1]);
    };

    const handlePrev = () => {
        if (hasPrev) setActiveCard(MOCK_CARDS[currentIndex - 1]);
    };

    // Flip Card Logic
    const toggleReveal = () => {
        setIsAnswerRevealed(!isAnswerRevealed);
    };

    const handleIKnowThis = () => {
        setIsMastered(true);
        setIsAnswerRevealed(true); // Usually you want to show the answer too if they know it
        // Here you would also update your database/state to save progress
    };

    const handleReset = () => {
        setIsMastered(false);
        setIsAnswerRevealed(false);
    };

    return (
        <>
            <Header />

            <div className="dashboard">
                <main className="main-panel">
                    
                    <div className="toolbar">
                        <div className="toolbar-left">
                            <CategoryFilter />
                            <label className="checkbox-label">
                                <input type="checkbox" /> Hide Mastered
                            </label>
                        </div>
                        <button className="pill-btn icon-btn" aria-label="Shuffle">
                             <img src={iconShuffle} alt="shuffle" style={{ width: '18px', height: '18px' }} />
                        </button>
                    </div>

                    <hr className="divider" />

                    {activeCard ? (
                        <>
                            <div className="study-area">
                                
                                {/* The Flashcard Component 
                                    - Adds 'revealed' class if answer is showing (changes color to blue)
                                */}
                                <div 
                                    className={`flashcard-active ${isMastered ? 'mastered' : (isAnswerRevealed ? 'revealed' : '')}`}
                                    onClick={toggleReveal}
                                >
                                    {/* Decorative Shapes (Classes handle position/color changes in CSS) */}
                                    <div className="deco-shape shape-1"></div>
                                    <div className="deco-shape shape-2"></div>

                                    {isMastered && (
                                        <div className="mastered-badge">
                                            <img src={statsMastered} alt="brain" />
                                            <span>Mastered 5/5</span>
                                        </div>
                                    )}
                                    
                                    <div className="card-tag">{activeCard.category}</div>
                                    
                                    <div className="card-content">
                                        {/* Label: "Answer:" only appears when revealed */}
                                        {(isAnswerRevealed || isMastered) && <div className="card-label">Answer:</div>}
                                        
                                        <div className="card-main-text">
                                            {(isAnswerRevealed || isMastered) ? activeCard.answer : activeCard.question}
                                        </div>
                                        
                                        {/* Hint: Only appears when NOT revealed */}
                                        {!isAnswerRevealed && !isMastered && (
                                            <p className="card-hint">Click to reveal answer</p>
                                        )}
                                    </div>

                                    {!isMastered && (
                                        <div className="card-progress">
                                            <div className="progress-track">
                                                <div 
                                                    className="progress-fill" 
                                                    style={{ width: `${(activeCard.progress / 5) * 100}%` }}
                                                ></div>
                                            </div>
                                            <span>{activeCard.progress}/5</span>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="action-row">
                                    <button 
                                        className="btn-primary-action" 
                                        onClick={handleIKnowThis}
                                        disabled={isMastered} // Optional: Disable if already mastered
                                        style={isMastered ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                                    >
                                        <img src={iconCheck} alt="check" /> 
                                        {isMastered ? "Already Mastered" : "I Know This"}
                                    </button>
                                    <button className="btn-secondary" onClick={handleReset}>
                                        <img src={iconReset} alt="reset" /> Reset Progress
                                    </button>
                                </div>

                            </div>

                            <hr className="divider" />

                            <div className="nav-footer">
                                <button 
                                    className="pill-btn"
                                    onClick={handlePrev}
                                    disabled={!hasPrev}
                                    style={{ opacity: !hasPrev ? 0.5 : 1, cursor: !hasPrev ? 'default' : 'pointer' }}
                                    >
                                    <img src={iconChevronLeft} alt="prev" /> Previous
                                </button>
                                <span className="nav-info">Card {currentIndex + 1} of {MOCK_CARDS.length}</span>
                                <button 
                                    className="pill-btn"
                                    onClick={handleNext}
                                    disabled={!hasNext}
                                    style={{ opacity: !hasNext ? 0.5 : 1, cursor: !hasNext ? 'default' : 'pointer' }}
                                >
                                    Next <img src={iconChevronRight} alt="next" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="empty-state">
                            <h2>No cards selected</h2>
                            <p>Select a card from the "All Cards" tab to start studying.</p>
                            <button 
                                className="btn-secondary"
                                onClick={() => navigate('/create')}
                            >
                                Create Card
                            </button>
                        </div>
                    )}

                </main>

                <aside className="stats-sidebar">
                    <h3>Study Statistics</h3>
                    <div className="stat-list">
                        <div className="stat-card">
                            <div className="stat-text">
                                <span>Total Cards</span>
                                <strong>{MOCK_CARDS.length}</strong>
                            </div>
                            <div className="stat-visual blue"><img src={statsTotal} alt="" /></div>
                        </div>
                        {/* Other stats remain the same... */}
                        <div className="stat-card">
                            <div className="stat-text">
                                <span>Mastered</span>
                                <strong>11</strong>
                            </div>
                            <div className="stat-visual teal"><img src={statsMastered} alt="" /></div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-text">
                                <span>In Progress</span>
                                <strong>21</strong>
                            </div>
                            <div className="stat-visual pink"><img src={statsInProgress} alt="" /></div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-text">
                                <span>Not Started</span>
                                <strong>8</strong>
                            </div>
                            <div className="stat-visual magenta"><img src={statsNotStarted} alt="" /></div>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Dashboard;