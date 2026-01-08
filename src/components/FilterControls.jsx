import React from 'react';
import { categories, statuses } from '../data/mockData';
import './FilterControls.css';

const FilterControls = ({ selectedCategories, selectedStatuses, onCategoryChange, onStatusChange, onClearFilters }) => {
    const hasActiveFilters = selectedCategories.length > 0 || selectedStatuses.length > 0;

    const handleCategoryToggle = (category) => {
        if (selectedCategories.includes(category)) {
            onCategoryChange(selectedCategories.filter(c => c !== category));
        } else {
            onCategoryChange([...selectedCategories, category]);
        }
    };

    const handleStatusToggle = (status) => {
        if (selectedStatuses.includes(status)) {
            onStatusChange(selectedStatuses.filter(s => s !== status));
        } else {
            onStatusChange([...selectedStatuses, status]);
        }
    };

    return (
        <div className="filter-controls">
            <div className="filter-group">
                <label className="filter-label">Category</label>
                <div className="filter-options">
                    {categories.map(category => (
                        <label key={category} className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() => handleCategoryToggle(category)}
                            />
                            <span className="filter-checkbox__label">{category}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <label className="filter-label">Status</label>
                <div className="filter-options">
                    {statuses.map(status => (
                        <label key={status} className="filter-checkbox">
                            <input
                                type="checkbox"
                                checked={selectedStatuses.includes(status)}
                                onChange={() => handleStatusToggle(status)}
                            />
                            <span className="filter-checkbox__label">{status}</span>
                        </label>
                    ))}
                </div>
            </div>

            {hasActiveFilters && (
                <button className="btn btn-ghost filter-clear" onClick={onClearFilters}>
                    Clear all filters
                </button>
            )}
        </div>
    );
};

export default FilterControls;
