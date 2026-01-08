import React, { useState } from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import './App.css';

function App() {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="app">
            <header className="page-header">
                <div className="container">
                    <h1 className="page-title">Hedamo Product Disclosure System</h1>
                    <p className="page-subtitle">
                        A structured platform for producer-declared product information
                    </p>
                </div>
            </header>

            <main className="container">
                {selectedProduct ? (
                    <ProductDetail
                        product={selectedProduct}
                        onBack={() => setSelectedProduct(null)}
                    />
                ) : (
                    <ProductList onProductSelect={setSelectedProduct} />
                )}
            </main>

            <footer className="app-footer">
                <div className="container">
                    <p className="app-footer__text">
                        Hedamo is a disclosure platform. We do not verify, certify, or endorse
                        the accuracy of producer-declared information.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
