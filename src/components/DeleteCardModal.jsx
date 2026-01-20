import React from 'react';

const DeleteCardModal = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            {/* Prevent click bubbling */}
            <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
                
                {/* Content Section */}
                <div className="delete-content">
                    <h2>Delete this card?</h2>
                    <p>This action can’t be undone.</p>
                </div>

                {/* Hard Divider */}
                <div className="delete-divider"></div>

                {/* Action Footer */}
                <div className="delete-actions">
                    <button className="btn-cancel" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="btn-delete" onClick={onConfirm}>
                        Delete Card
                    </button>
                </div>

            </div>
        </div>
    );
};

export default DeleteCardModal;