import React from 'react';
import { Facebook, Instagram, Send, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-col">
                        <h3><span className="footer-brand">Enzur-Ethio</span> Travel Agency </h3>
                        <p className="footer-text">Providing authentic Ethiopian travel experiences since 2015. Discover the hidden gems of the Land of Origins.</p>
                        <div className="social-links">
                            <a href="#"><Facebook size={18} /></a>
                            <a href="#"><Instagram size={18} /></a>
                            <a href="#"><Send size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/packages">Tour Packages</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-col">
                        <h4>Contact Us</h4>
                        <div className="contact-item">
                            <MapPin size={18} />
                            <span>Addis Ababa, Ethiopia</span>
                        </div>
                        <div className="contact-item">
                            <Phone size={18} />
                            <span>+251 911 000 000</span>
                        </div>
                        <div className="contact-item">
                            <Mail size={18} />
                            <span>info@enzurethio.com</span>
                        </div>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <p>&copy; 2024 Enzur-Ethio Travel Agency. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;