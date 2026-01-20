import React, { useState, useEffect, useRef } from 'react';
import iconMenu from '../assets/icon-menu.svg';
import iconEdit from '../assets/icon-edit.svg';
import iconDelete from '../assets/icon-delete.svg';
import '../assets/css/CardMenu.css';
// 1. Accept onEdit and onDelete as props
const CardMenu = ({ onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="menu-wrapper" ref={menuRef}>
            <button 
                className="card-menu-btn" 
                onClick={(e) => {
                    e.stopPropagation(); // Prevent card click
                    setIsOpen(!isOpen);
                }}
            >
                <img src={iconMenu} alt="options" />
            </button>

            {isOpen && (
                <div className="actions-menu">
                    {/* 2. Attach the onEdit prop here */}
                    <button 
                        className="menu-item" 
                        onClick={(e) => {
                            e.stopPropagation();
                            onEdit();      // Trigger the parent function
                            setIsOpen(false); // Close the menu
                        }}
                    >
                        <img src={iconEdit} alt="" className="menu-icon" />
                        <span>Edit</span>
                    </button>

                    <div className="menu-divider"></div>

                    <button 
                        className="menu-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onDelete) onDelete();
                            setIsOpen(false);
                        }}
                    >
                        <img src={iconDelete} alt="" className="menu-icon" />
                        <span>Delete</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default CardMenu;