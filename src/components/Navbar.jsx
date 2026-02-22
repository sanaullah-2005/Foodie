import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ cartCount, onCartOpen, onReelsOpen }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'Restaurants', href: '#restaurants' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'About', href: '#about' },
    ];

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
                <div className="nav-container container">
                    {/* Logo */}
                    <a href="#home" className="nav-logo"> <h2 className='nav-logo nav-logo-text'>🍽️Foodie</h2>
                        {/* <img src="/logo.png" alt="Logo" className="nav-logo-img" /> */}
                    </a>

                    {/* Desktop Links */}
                    <ul className="nav-links">
                        {navLinks.map(link => (
                            <li key={link.label}>
                                <a href={link.href} className="nav-link">{link.label}</a>
                            </li>
                        ))}
                    </ul>

                    {/* Right side */}
                    <div className="nav-right">
                        {/* Reels button — before cart, same style as Order Now */}
                        <button className="btn-primary nav-reels-btn" onClick={onReelsOpen} aria-label="Reels">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
                                <polygon points="10,8 17,12 10,16" />
                            </svg>
                            Reels
                        </button>

                        <button className="cart-btn" onClick={onCartOpen} aria-label="Cart">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </button>

                        <a href="#restaurants" className="btn-primary nav-order-btn">Order Now</a>

                        {/* Hamburger */}
                        <button
                            className={`hamburger ${menuOpen ? 'open' : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Menu"
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {menuOpen && (
                    <div className="mobile-menu">
                        {navLinks.map(link => (
                            <a key={link.label} href={link.href} className="mobile-link" onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </a>
                        ))}
                        <a href="#restaurants" className="btn-primary mobile-order-btn" onClick={() => setMenuOpen(false)}>
                            Order Now
                        </a>
                    </div>
                )}
            </nav>

            {/* ── Mobile / Tablet: Bottom Navbar ── */}
            <div className="mobile-bottom-nav">
                <a href="#restaurants" className="mob-btn mob-order-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                    </svg>
                    Order
                </a>
                <button className="mob-btn mob-reels-btn" onClick={onReelsOpen}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
                        <polygon points="10,8 17,12 10,16" fill="currentColor" />
                    </svg>
                    Reels
                </button>
            </div>
        </>
    );
};

export default Navbar;
