import React from 'react';
import './HowItWorks.css';

const steps = [
    {
        icon: '📍',
        title: 'Choose Your Location',
        desc: 'Enter your delivery address to discover restaurants near you.',
        step: '01',
    },
    {
        icon: '🍽️',
        title: 'Select a Restaurant',
        desc: 'Browse top-rated restaurants and explore their menus.',
        step: '02',
    },
    {
        icon: '🛒',
        title: 'Add to Cart',
        desc: 'Pick your favourite dishes and customize your order.',
        step: '03',
    },
    {
        icon: '🚀',
        title: 'Fast Delivery',
        desc: 'Sit back and relax — your food arrives at your doorstep in minutes.',
        step: '04',
    },
];

const HowItWorks = () => (
    <section className="how-section" id="how-it-works">
        <div className="container">
            <div className="section-header">
                <span className="badge">✨ Simple & Easy</span>
                <h2>How FoodieX Works</h2>
                <p>Get your favourite food delivered in just 4 simple steps</p>
            </div>
            <div className="steps-grid">
                {steps.map((step, i) => (
                    <div key={step.step} className="step-card" style={{ animationDelay: `${i * 0.15}s` }}>
                        <div className="step-number">{step.step}</div>
                        <div className="step-icon">{step.icon}</div>
                        <h3 className="step-title">{step.title}</h3>
                        <p className="step-desc">{step.desc}</p>
                        {i < steps.length - 1 && <div className="step-connector" />}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default HowItWorks;
