import React from 'react';
import './LoadingState.css';

const LoadingState = () => {
    return (
        <div className="loading-state">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="loading-card">
                    <div className="loading-card__header">
                        <div className="skeleton skeleton--title"></div>
                        <div className="skeleton skeleton--badge"></div>
                    </div>
                    <div className="skeleton skeleton--text"></div>
                    <div className="skeleton skeleton--text skeleton--text-short"></div>
                    <div className="loading-card__footer">
                        <div className="skeleton skeleton--small"></div>
                        <div className="skeleton skeleton--small"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LoadingState;
