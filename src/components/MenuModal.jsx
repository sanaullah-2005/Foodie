import React, { useState, useEffect } from 'react';
import './MenuModal.css';

const MenuModal = ({ restaurant, onClose, onAddToCart }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [addedItems, setAddedItems] = useState({});

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    const categories = ['All', ...new Set(restaurant.menu.map(item => item.category))];

    const filtered = activeCategory === 'All'
        ? restaurant.menu
        : restaurant.menu.filter(item => item.category === activeCategory);

    const handleAdd = (item) => {
        onAddToCart({ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name });
        setAddedItems(prev => ({ ...prev, [item.id]: true }));
        setTimeout(() => setAddedItems(prev => { const n = { ...prev }; delete n[item.id]; return n; }), 1200);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="menu-modal" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="modal-header">
                    <div className="modal-restaurant-info">
                        <img src={restaurant.image} alt={restaurant.name} className="modal-rest-img" />
                        <div>
                            <h2 className="modal-rest-name">{restaurant.name}</h2>
                            <p className="modal-rest-cuisine">{restaurant.cuisine}</p>
                            <div className="modal-stats">
                                <span>⭐ {restaurant.rating}</span>
                                <span>🕐 {restaurant.deliveryTime}</span>
                                <span className={restaurant.deliveryFee === 'Free' ? 'free-text' : ''}>
                                    🚚 {restaurant.deliveryFee === 'Free' ? 'Free Delivery' : restaurant.deliveryFee}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button className="modal-close" onClick={onClose} aria-label="Close">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Category tabs */}
                <div className="menu-categories">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`cat-tab ${activeCategory === cat ? 'cat-tab-active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Menu Items */}
                <div className="menu-items-grid">
                    {filtered.map(item => (
                        <div key={item.id} className="menu-item">
                            <div className="menu-item-emoji">{item.emoji}</div>
                            <div className="menu-item-info">
                                <div className="menu-item-top">
                                    <div>
                                        <h4 className="menu-item-name">{item.name}</h4>
                                        <span className="tag tag-green menu-item-cat">{item.category}</span>
                                    </div>
                                    <span className="menu-item-price">${item.price.toFixed(2)}</span>
                                </div>
                                <p className="menu-item-desc">{item.desc}</p>
                                <button
                                    className={`add-to-cart-btn ${addedItems[item.id] ? 'added' : ''}`}
                                    onClick={() => handleAdd(item)}
                                >
                                    {addedItems[item.id] ? (
                                        <>✓ Added!</>
                                    ) : (
                                        <>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <path d="M12 5v14M5 12h14" />
                                            </svg>
                                            Add to Cart
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MenuModal;
