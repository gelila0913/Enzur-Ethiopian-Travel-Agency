import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import NavBar from '../../components/NavBar/NavBar';
import Footer from '../../components/Footer/Footer';
// 1. Import Lucide Icons
import { 
  Globe, 
  Handshake, 
  Award, 
  Users, 
  Leaf, 
  Landmark, 
  ShieldCheck 
} from 'lucide-react';

const About = () => {
    // Scroll to top on mount
     

    const stats = [
        { number: "9+", label: "Years of Excellence" },
        { number: "5,000+", label: "Happy Travelers" },
        { number: "50+", label: "Expert Guides" },
        { number: "100%", label: "Ethiopian Owned" }
    ];

    const missionPoints = [
        {
            icon: <Globe size={28} />, 
            title: "Sustainable Tourism",
            desc: "We're committed to eco-friendly practices and supporting local communities."
        },
        {
            icon: <Handshake size={28} />, 
            title: "Authentic Experiences",
            desc: "We connect travelers with genuine cultural experiences beyond typical tourism."
        },
        {
            icon: <Award size={28} />, 
            title: "Excellence in Service",
            desc: "From planning to execution, we ensure seamless, memorable journeys."
        }
    ];

    const coreValues = [
        {
            icon: <Users size={32} />, 
            title: "Community First",
            desc: "We prioritize local partnerships and ensure tourism benefits Ethiopian communities directly."
        },
        {
            icon: <Leaf size={32} />, 
            title: "Eco-Conscious",
            desc: "Minimal environmental impact through sustainable practices and conservation support."
        },
        {
            icon: <Landmark size={32} />, 
            title: "Cultural Respect",
            desc: "We promote respectful cultural exchanges that honor Ethiopian traditions."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Safety & Trust",
            desc: "Your safety and comfort are our top priorities on every journey."
        }
    ];

    return (
        <div className="about-page">
            <NavBar />

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="container">
                    <div className="hero-content-glass">
                        <h1 className="page-title">About Enzur Ethio-Travel</h1>
                        <p className="page-subtitle">Discover the story behind Ethiopia's most trusted travel agency</p>
                    </div>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="section our-story">
                <div className="container">
                    <div className="story-grid">
                        <div className="story-text">
                            <span className="section-badge">Since 2015</span>
                            <h2>Our Story</h2>
                            <p>Founded in 2015 in the heart of Addis Ababa, Enzur-Ethio Travel Agency began with a simple mission: to share the authentic beauty of Ethiopia with the world.</p>
                            <p>Our name, "Enzur-Ethio," combines the Amharic word for "journey" with our beloved country's name, reflecting our commitment to authentic Ethiopian travel experiences.</p>
                            
                            <div className="story-stats">
                                {stats.map((stat, index) => (
                                    <div key={index} className="stat-item">
                                        <span className="stat-number">{stat.number}</span>
                                        <span className="stat-label">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                    </div>
                </div>
            </section>

            {/* MISSION SECTION */}
            <section className="section mission-bg">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-image-wrapper">
                        </div>
                        <div className="mission-text">
                            <h2>Our Mission & Vision</h2>
                            <p>We provide travelers with authentic, unforgettable Ethiopian experiences while promoting sustainable tourism practices.</p>
                            
                            <div className="mission-list">
                                {missionPoints.map((point, index) => (
                                    <div key={index} className="mission-card">
                                        <div className="mission-icon">
                                            {point.icon}
                                        </div>
                                        <div>
                                            <h3>{point.title}</h3>
                                            <p>{point.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* VALUES SECTION */}
            <section className="section values-section">
                <div className="container text-center">
                    <h2 className="section-title">Our Core Values</h2>
                    <p className="section-subtitle">The principles that guide every journey we create</p>
                    
                    <div className="values-grid">
                        {coreValues.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-icon">
                                    {value.icon}
                                </div>
                                <h3>{value.title}</h3>
                                <p>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;