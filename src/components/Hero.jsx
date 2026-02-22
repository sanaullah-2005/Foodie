import React, { useState } from 'react';
import './Hero.css';

const Hero = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    const stats = [
        { value: '500+', label: 'Restaurants' },
        { value: '50K+', label: 'Happy Customers' },
        { value: '30 min', label: 'Avg Delivery' },
    ];

    const popularTags = ['🍔 Burgers', '🍕 Pizza', '🍣 Sushi', '🥗 Healthy', '🍛 Indian', '🍜 Noodles'];

    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <img src="/hero_banner.png" alt="Delicious food spread" className="hero-bg-img" />
                <div className="hero-overlay" />
            </div>

            <div className="hero-content container">
                <div className="hero-badge badge">🚀 Fast Delivery Guaranteed</div>
                <h1 className="hero-title">
                    Delicious Food,<br />
                    <span className="hero-title-accent">Delivered Fast</span>
                </h1>
                <p className="hero-subtitle">
                    Order from hundreds of top-rated restaurants in your city.<br />
                    Fresh meals at your doorstep in 30 minutes or less.
                </p>

                {/* Search bar */}
                <form className="hero-search" onSubmit={handleSubmit}>
                    <div className="search-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search restaurants, cuisine, or dishes..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className="search-input"
                    />
                    <button type="submit" className="btn-primary search-btn">
                        Search
                    </button>
                </form>

                {/* Popular tags */}
                <div className="hero-tags">
                    <span className="tags-label">Popular:</span>
                    <div className="tags-list">
                        {popularTags.map(tag => (
                            <button
                                key={tag}
                                className="hero-tag"
                                onClick={() => { onSearch(tag.split(' ')[1]); }}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    {stats.map(stat => (
                        <div key={stat.label} className="hero-stat">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <a href="#restaurants" className="scroll-indicator">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 10l5 5 5-5" />
                </svg>
            </a>
        </section>
    );
};

export default Hero;
