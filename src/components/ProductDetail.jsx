import React, { useEffect } from 'react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../data/mockData';
import './ProductDetail.css';

const ProductDetail = ({ product, onBack }) => {
    // Handle ESC key to go back
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                onBack();
            }
        };

        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onBack]);

    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="product-detail">
            <button className="btn btn-ghost product-detail__back" onClick={onBack}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M12 16l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to Products
            </button>

            <div className="product-detail__header">
                <div>
                    <h1 className="product-detail__title">{product.name}</h1>
                    <div className="product-detail__meta">
                        <span className="product-detail__category">{product.category}</span>
                    </div>
                </div>
                <StatusBadge status={product.status} />
            </div>

            <div className="product-detail__disclaimer">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M10 6v4M10 14h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p>
                    <strong>Important:</strong> This page presents producer-declared information.
                    Hedamo does not verify, certify, or endorse the accuracy of the information provided.
                    All claims and evidence are the responsibility of the producer.
                </p>
            </div>

            <div className="product-detail__content">
                <section className="product-detail__section">
                    <h2 className="product-detail__section-title">Disclosure Summary</h2>
                    <div className="disclosure-summary">
                        <div className="disclosure-item">
                            <span className="disclosure-item__label">Declared by</span>
                            <span className="disclosure-item__value">{product.producer}</span>
                        </div>
                        <div className="disclosure-item">
                            <span className="disclosure-item__label">Declaration date</span>
                            <span className="disclosure-item__value">{formatDate(product.declaredDate)}</span>
                        </div>
                        <div className="disclosure-item">
                            <span className="disclosure-item__label">Last updated</span>
                            <span className="disclosure-item__value">{formatDate(product.lastUpdated)}</span>
                        </div>
                        <div className="disclosure-item">
                            <span className="disclosure-item__label">Supporting evidence</span>
                            <span className="disclosure-item__value">
                                {product.evidenceCount === 0
                                    ? 'No documents attached'
                                    : `${product.evidenceCount} ${product.evidenceCount === 1 ? 'document' : 'documents'} attached by producer`}
                            </span>
                        </div>
                    </div>
                </section>

                <section className="product-detail__section">
                    <h2 className="product-detail__section-title">Producer-Reported Information</h2>
                    <p className="product-detail__description">{product.description}</p>
                </section>

                <section className="product-detail__section">
                    <h2 className="product-detail__section-title">Version History</h2>
                    <div className="version-history">
                        {product.versions.map((version, index) => (
                            <div key={index} className="version-item">
                                <div className="version-item__header">
                                    <span className="version-item__number">Version {version.version}</span>
                                    <StatusBadge status={version.status} />
                                </div>
                                <div className="version-item__date">{formatDate(version.date)}</div>
                                <div className="version-item__changes">{version.changes}</div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ProductDetail;
