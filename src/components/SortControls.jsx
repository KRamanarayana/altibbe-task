import React from 'react';
import './SortControls.css';

const SortControls = ({ sortBy, onSortChange }) => {
    return (
        <div className="sort-controls">
            <label htmlFor="sort-select" className="sort-label">Sort by:</label>
            <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
            >
                <option value="date-desc">Date (Newest First)</option>
                <option value="date-asc">Date (Oldest First)</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
            </select>
        </div>
    );
};

export default SortControls;
