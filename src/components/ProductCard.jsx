import React from 'react';
import StatusBadge from './StatusBadge';
import { getRelativeTime } from '../data/mockData';
import './ProductCard.css';

const ProductCard = ({ product, onClick }) => {
    return (
        <article
            className="product-card"
            onClick={onClick}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onClick();
                }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${product.name}`}
        >
            <div className="product-card__header">
                <h3 className="product-card__title">{product.name}</h3>
                <StatusBadge status={product.status} />
            </div>

            <div className="product-card__meta">
                <span className="product-card__category">{product.category}</span>
                <span className="product-card__separator">•</span>
                <span className="product-card__producer">Declared by {product.producer}</span>
            </div>

            <div className="product-card__footer">
                <span className="product-card__timestamp">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7 3.5v3.5l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    {getRelativeTime(product.lastUpdated)}
                </span>
                <span className="product-card__evidence">
                    {product.evidenceCount} {product.evidenceCount === 1 ? 'document' : 'documents'} attached
                </span>
            </div>
        </article>
    );
};

export default ProductCard;
