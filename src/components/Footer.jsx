import React from 'react';
import './Footer.css';

const Footer = () => {
    const links = {
        Company: ['About Us', 'Careers', 'Blog', 'Press'],
        Explore: ['Browse Restaurants', 'Popular Cuisines', 'Deals & Offers', 'Gift Cards'],
        Support: ['Help Center', 'Partner with Us', 'Privacy Policy', 'Terms of Service'],
    };

    return (
        <footer className="footer" id="about">
            <div className="footer-top container">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span>🥗</span>
                        <span>FoodieX<span className="footer-dot">.</span></span>
                    </div>
                    <p className="footer-tagline">
                        Bringing your favourite meals from top local restaurants straight to your door — fresh, fast, and delicious.
                    </p>
                    <div className="footer-social">
                        {['📘', '🐦', '📸', '▶️'].map((icon, i) => (
                            <button key={i} className="social-btn" aria-label="Social">{icon}</button>
                        ))}
                    </div>
                    <div className="footer-badges">
                        <div className="app-badge">
                            <span>📱</span>
                            <div>
                                <div className="badge-small">Download on the</div>
                                <div className="badge-big">App Store</div>
                            </div>
                        </div>
                        <div className="app-badge">
                            <span>🤖</span>
                            <div>
                                <div className="badge-small">Get it on</div>
                                <div className="badge-big">Google Play</div>
                            </div>
                        </div>
                    </div>
                </div>

                {Object.entries(links).map(([section, items]) => (
                    <div key={section} className="footer-col">
                        <h4 className="footer-col-title">{section}</h4>
                        <ul className="footer-links">
                            {items.map(item => (
                                <li key={item}><a href="#" className="footer-link">{item}</a></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-inner">
                    <p>© 2025 FoodieX. All rights reserved.</p>
                    <div className="footer-payment">
                        {['💳', '🏦', '📲', '💰'].map((icon, i) => (
                            <span key={i} className="payment-icon">{icon}</span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
