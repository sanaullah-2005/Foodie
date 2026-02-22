import React, { useEffect } from 'react';
import './CartSidebar.css';

const CartSidebar = ({ cart, onClose, onUpdateQty, onRemove }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'unset'; };
    }, []);

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = total > 0 ? 1.99 : 0;
    const grandTotal = total + deliveryFee;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <aside className="cart-sidebar" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="cart-header">
                    <div>
                        <h3 className="cart-title">🛒 Your Cart</h3>
                        <p className="cart-subtitle">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
                    </div>
                    <button className="modal-close" onClick={onClose} aria-label="Close cart">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Items */}
                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="cart-empty">
                            <div className="cart-empty-icon">🛍️</div>
                            <h4>Your cart is empty</h4>
                            <p>Add items from a restaurant to get started</p>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={`${item.id}-${item.restaurantId}`} className="cart-item">
                                <div className="cart-item-emoji">{item.emoji}</div>
                                <div className="cart-item-info">
                                    <div className="cart-item-top">
                                        <div>
                                            <p className="cart-item-name">{item.name}</p>
                                            <p className="cart-item-rest">{item.restaurantName}</p>
                                        </div>
                                        <p className="cart-item-price">${(item.price * item.qty).toFixed(2)}</p>
                                    </div>
                                    <div className="cart-item-controls">
                                        <div className="qty-controls">
                                            <button className="qty-btn" onClick={() => onUpdateQty(item, item.qty - 1)}>−</button>
                                            <span className="qty-val">{item.qty}</span>
                                            <button className="qty-btn" onClick={() => onUpdateQty(item, item.qty + 1)}>+</button>
                                        </div>
                                        <button className="remove-btn" onClick={() => onRemove(item)}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M18 6L6 18M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Summary */}
                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-summary">
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery fee</span>
                                <span>${deliveryFee.toFixed(2)}</span>
                            </div>
                            <div className="summary-row summary-total">
                                <span>Total</span>
                                <span>${grandTotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="btn-primary checkout-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                            Place Order · ${grandTotal.toFixed(2)}
                        </button>
                        <p className="checkout-note">Estimated delivery: 25–40 min</p>
                    </div>
                )}
            </aside>
        </div>
    );
};

export default CartSidebar;
