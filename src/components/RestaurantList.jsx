import React, { useState } from 'react';
import './RestaurantList.css';

const RestaurantList = ({ restaurants, onSelectRestaurant, searchQuery }) => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Burgers', 'Pizza', 'Sushi', 'Indian', 'Chinese', 'Healthy'];

    const filtered = restaurants.filter(r => {
        const matchSearch = !searchQuery ||
            r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchFilter = activeFilter === 'All' || r.tags.some(t => t.toLowerCase() === activeFilter.toLowerCase());
        return matchSearch && matchFilter;
    });

    return (
        <section className="restaurant-section" id="restaurants">
            <div className="container">
                <div className="section-header">
                    <span className="badge">🍽️ Choose Your Favourite</span>
                    <h2>Top Restaurants Near You</h2>
                    <p>Explore handpicked restaurants with amazing food and fast delivery</p>
                </div>

                {/* Filters */}
                <div className="filter-bar">
                    {filters.map(f => (
                        <button
                            key={f}
                            className={`filter-btn ${activeFilter === f ? 'filter-btn-active' : ''}`}
                            onClick={() => setActiveFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {filtered.length > 0 ? (
                    <div className="restaurant-grid">
                        {filtered.map((restaurant, idx) => (
                            <RestaurantCard
                                key={restaurant.id}
                                restaurant={restaurant}
                                onSelect={onSelectRestaurant}
                                delay={idx * 0.1}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="no-results">
                        <div className="no-results-emoji">🔍</div>
                        <h3>No restaurants found</h3>
                        <p>Try a different search term or filter</p>
                        <button className="btn-primary" onClick={() => setActiveFilter('All')}>
                            Show All
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

const RestaurantCard = ({ restaurant, onSelect, delay }) => {
    return (
        <div
            className="restaurant-card"
            style={{ animationDelay: `${delay}s` }}
            onClick={() => onSelect(restaurant)}
        >
            {/* Image */}
            <div className="card-image-wrap">
                <img src={restaurant.image} alt={restaurant.name} className="card-image" />
                {restaurant.badge && (
                    <span className="card-badge">{restaurant.badge}</span>
                )}
                <div className="card-image-overlay" />
                <div className="card-delivery-info">
                    <span className="delivery-chip">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        {restaurant.deliveryTime}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="card-content">
                <div className="card-header">
                    <div>
                        <h3 className="card-name">{restaurant.name}</h3>
                        <p className="card-cuisine">{restaurant.cuisine}</p>
                    </div>
                    <div className="card-rating">
                        <span className="rating-star">⭐</span>
                        <span className="rating-value">{restaurant.rating}</span>
                        <span className="rating-count">({restaurant.reviews.toLocaleString()})</span>
                    </div>
                </div>
                <p className="card-desc">{restaurant.description}</p>
                <div className="card-tags">
                    {restaurant.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="tag tag-green">{tag}</span>
                    ))}
                </div>
                <div className="card-footer">
                    <div className="card-meta">
                        <span className={`delivery-fee ${restaurant.deliveryFee === 'Free' ? 'free' : ''}`}>
                            {restaurant.deliveryFee === 'Free' ? '🎉 Free delivery' : `Delivery: ${restaurant.deliveryFee}`}
                        </span>
                        <span className="min-order">Min: {restaurant.minOrder}</span>
                    </div>
                    <button className="btn-primary card-order-btn" onClick={(e) => { e.stopPropagation(); onSelect(restaurant); }}>
                        Order Now
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RestaurantList;
