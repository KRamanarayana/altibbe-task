import React from 'react';
import './EmptyState.css';

const EmptyState = ({ message = "No products found", description = "Try adjusting your search or filter criteria" }) => {
    return (
        <div className="empty-state">
            <svg className="empty-state__icon" width="64" height="64" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M32 20v24M20 32h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <h3 className="empty-state__title">{message}</h3>
            <p className="empty-state__description">{description}</p>
        </div>
    );
};

export default EmptyState;
