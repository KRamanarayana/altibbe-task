import React, { useState, useEffect } from 'react';
import { products as allProducts } from '../data/mockData';
import ProductCard from './ProductCard';
import SearchBar from './SearchBar';
import FilterControls from './FilterControls';
import SortControls from './SortControls';
import LoadingState from './LoadingState';
import EmptyState from './EmptyState';
import './ProductList.css';

const ProductList = ({ onProductSelect }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedStatuses, setSelectedStatuses] = useState([]);
    const [sortBy, setSortBy] = useState('date-desc');
    const [isLoading, setIsLoading] = useState(true);
    const [products, setProducts] = useState([]);

    // Simulate loading state
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setProducts(allProducts);
            setIsLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    // Filter and sort products
    const filteredProducts = products
        .filter(product => {
            // Search filter
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                product.name.toLowerCase().includes(searchLower) ||
                product.category.toLowerCase().includes(searchLower) ||
                product.producer.toLowerCase().includes(searchLower);

            // Category filter
            const matchesCategory = selectedCategories.length === 0 ||
                selectedCategories.includes(product.category);

            // Status filter
            const matchesStatus = selectedStatuses.length === 0 ||
                selectedStatuses.includes(product.status);

            return matchesSearch && matchesCategory && matchesStatus;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'date-desc':
                    return new Date(b.lastUpdated) - new Date(a.lastUpdated);
                case 'date-asc':
                    return new Date(a.lastUpdated) - new Date(b.lastUpdated);
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                default:
                    return 0;
            }
        });

    const handleClearFilters = () => {
        setSelectedCategories([]);
        setSelectedStatuses([]);
    };

    return (
        <div className="product-list-container">
            <div className="product-list-header">
                <div className="product-list-header__top">
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Search by product name, category, or producer..."
                    />
                    <SortControls sortBy={sortBy} onSortChange={setSortBy} />
                </div>

                <FilterControls
                    selectedCategories={selectedCategories}
                    selectedStatuses={selectedStatuses}
                    onCategoryChange={setSelectedCategories}
                    onStatusChange={setSelectedStatuses}
                    onClearFilters={handleClearFilters}
                />
            </div>

            {isLoading ? (
                <LoadingState />
            ) : filteredProducts.length === 0 ? (
                <EmptyState
                    message="No products found"
                    description="Try adjusting your search or filter criteria to find what you're looking for."
                />
            ) : (
                <>
                    <div className="product-list-results">
                        <span className="product-list-count">
                            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                        </span>
                    </div>
                    <div className="product-list-grid">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onClick={() => onProductSelect(product)}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductList;
