import React, { useState, useRef, useEffect, useCallback } from 'react';
import './ReelsViewer.css';

// Reel data — emoji-driven food cards that look gorgeous full-screen
const REELS = [
    {
        id: 1,
        restaurant: "Burger Palace",
        dish: "Classic Smash Burger",
        tag: "Best Seller 🔥",
        emoji: "🍔",
        bg: "linear-gradient(160deg, #1a0a00 0%, #3d1a00 40%, #1a0a00 100%)",
        accent: "#f97316",
        price: "$12.99",
        desc: "Double Angus patty, cheddar, lettuce, pickles — a perfect stack.",
        badge: "#f97316",
    },
    {
        id: 2,
        restaurant: "Pizza Hub",
        dish: "Pepperoni Supreme",
        tag: "Most Ordered 🍕",
        emoji: "🍕",
        bg: "linear-gradient(160deg, #1a0005 0%, #3d0010 40%, #1a0005 100%)",
        accent: "#ef4444",
        price: "$16.99",
        desc: "Premium pepperoni, mozzarella, tomato sauce — wood-fired perfection.",
        badge: "#ef4444",
    },
    {
        id: 3,
        restaurant: "Sushi Bar",
        dish: "Dragon Roll",
        tag: "Top Rated ⭐",
        emoji: "🍣",
        bg: "linear-gradient(160deg, #00101a 0%, #00283d 40%, #00101a 100%)",
        accent: "#06b6d4",
        price: "$16.99",
        desc: "Shrimp tempura, cucumber, creamy avocado — artfully crafted.",
        badge: "#06b6d4",
    },
    {
        id: 4,
        restaurant: "Indian Spice",
        dish: "Butter Chicken",
        tag: "Fan Favourite 🌶️",
        emoji: "🍛",
        bg: "linear-gradient(160deg, #0f0800 0%, #2e1a00 40%, #0f0800 100%)",
        accent: "#f59e0b",
        price: "$15.99",
        desc: "Tender chicken in a velvety tomato-cream sauce with fragrant spices.",
        badge: "#f59e0b",
    },
    {
        id: 5,
        restaurant: "Green Bowl",
        dish: "Acai Power Bowl",
        tag: "Healthy Pick 🌿",
        emoji: "🫐",
        bg: "linear-gradient(160deg, #001a06 0%, #003d14 40%, #001a06 100%)",
        accent: "#22c55e",
        price: "$12.99",
        desc: "Acai, granola, banana, mixed berries, honey — fuel your day.",
        badge: "#22c55e",
    },
    {
        id: 6,
        restaurant: "Chinese Wok",
        dish: "Dim Sum Basket",
        tag: "Chef's Pick 🥟",
        emoji: "🥟",
        bg: "linear-gradient(160deg, #1a001a 0%, #3d003d 40%, #1a001a 100%)",
        accent: "#a855f7",
        price: "$14.99",
        desc: "Steamed pork dumplings, har gow, siu mai — 12pc of pure bliss.",
        badge: "#a855f7",
    },
];

const ReelsViewer = ({ onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [direction, setDirection] = useState('');
    const startYRef = useRef(null);
    const containerRef = useRef(null);

    const goTo = useCallback((idx, dir) => {
        if (isTransitioning) return;
        const next = (idx + REELS.length) % REELS.length;
        setDirection(dir);
        setIsTransitioning(true);
        setTimeout(() => {
            setCurrentIndex(next);
            setDirection('');
            setIsTransitioning(false);
        }, 350);
    }, [isTransitioning]);

    const goNext = useCallback(() => goTo(currentIndex + 1, 'up'), [currentIndex, goTo]);
    const goPrev = useCallback(() => goTo(currentIndex - 1, 'down'), [currentIndex, goTo]);

    // Keyboard navigation
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goPrev();
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [goNext, goPrev, onClose]);

    // Touch / swipe support
    const handleTouchStart = (e) => {
        startYRef.current = e.touches[0].clientY;
    };
    const handleTouchEnd = (e) => {
        if (startYRef.current === null) return;
        const delta = startYRef.current - e.changedTouches[0].clientY;
        if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
        startYRef.current = null;
    };

    // Scroll wheel support
    const handleWheel = useCallback((e) => {
        e.preventDefault();
        if (e.deltaY > 30) goNext();
        else if (e.deltaY < -30) goPrev();
    }, [goNext, goPrev]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        el.addEventListener('wheel', handleWheel, { passive: false });
        return () => el.removeEventListener('wheel', handleWheel);
    }, [handleWheel]);

    // Prevent body scroll while open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    const reel = REELS[currentIndex];

    return (
        <div className="reels-overlay" onClick={onClose}>
            <div
                className="reels-container"
                ref={containerRef}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button className="reels-close" onClick={onClose} aria-label="Close Reels">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {/* Reel card */}
                <div
                    className={`reel-card ${isTransitioning ? `reel-exit-${direction}` : 'reel-enter'}`}
                    style={{ background: reel.bg }}
                >
                    {/* Progress dots */}
                    <div className="reel-progress">
                        {REELS.map((_, i) => (
                            <button
                                key={i}
                                className={`reel-dot ${i === currentIndex ? 'active' : ''}`}
                                style={i === currentIndex ? { background: reel.accent } : {}}
                                onClick={() => goTo(i, i > currentIndex ? 'up' : 'down')}
                                aria-label={`Reel ${i + 1}`}
                            />
                        ))}
                    </div>

                    {/* Giant emoji */}
                    <div className="reel-emoji-wrap">
                        <div className="reel-emoji-glow" style={{ background: reel.accent }} />
                        <span className="reel-emoji">{reel.emoji}</span>
                    </div>

                    {/* Info */}
                    <div className="reel-info">
                        <span className="reel-tag" style={{ background: reel.accent + '22', color: reel.accent, border: `1px solid ${reel.accent}44` }}>
                            {reel.tag}
                        </span>
                        <h2 className="reel-dish">{reel.dish}</h2>
                        <p className="reel-restaurant">@ {reel.restaurant}</p>
                        <p className="reel-desc">{reel.desc}</p>

                        <div className="reel-footer">
                            <span className="reel-price" style={{ color: reel.accent }}>{reel.price}</span>
                            <a href="#restaurants" className="reel-order-btn" style={{ background: reel.accent }} onClick={onClose}>
                                Order Now
                            </a>
                        </div>
                    </div>

                    {/* Decorative circles */}
                    <div className="reel-circle reel-circle-1" style={{ background: reel.accent }} />
                    <div className="reel-circle reel-circle-2" style={{ background: reel.accent }} />
                </div>

                {/* Nav arrows */}
                <button className="reel-arrow reel-arrow-up" onClick={goPrev} aria-label="Previous reel">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="18 15 12 9 6 15" />
                    </svg>
                </button>
                <button className="reel-arrow reel-arrow-down" onClick={goNext} aria-label="Next reel">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>

                {/* Counter */}
                <div className="reel-counter">{currentIndex + 1} / {REELS.length}</div>
            </div>
        </div>
    );
};

export default ReelsViewer;
