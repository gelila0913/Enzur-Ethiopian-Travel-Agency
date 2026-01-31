import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Package, Images, Phone, Menu, X } from 'lucide-react';
import './NavBar.css';

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="container">
                <nav className="navbar">
                    <div className="logo">
                        <a href="/">
                            <h1><span className="brand">Enzur-Ethio </span>Travel Agency</h1>
                            <p className="tagline">Discover Ethiopia's Hidden Games</p>
                        </a>
                    </div>

                    <ul className={`nav-menu ${isMenuOpen ? 'show' : ''}`}>
                        <li><NavLink to="/" end><Home size={18} /> Home</NavLink></li>
                        <li><NavLink to="/packages"><Package size={18} /> Packages</NavLink></li>
                        <li><NavLink to="/about"><Images size={18} /> About</NavLink></li>
                        <li><NavLink to="/contact"><Phone size={18} /> Contact</NavLink></li>
                    </ul>

                    <div className="mobile-toggle" onClick={toggleMenu}>
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default NavBar;