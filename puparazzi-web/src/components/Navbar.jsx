import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import AnimatedIcon from './AnimatedIcon';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <span className="paw-icon"><AnimatedIcon icon="kdcogpuc" size={40} colors={{ primary: "#D4AF37", secondary: "#8B5A2B" }} /></span>
                    Puparazzi Pets
                </Link>

                <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
                    <Link to="/" className={isActive('/')} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link to="/dogs" className={isActive('/dogs')} onClick={() => setIsMobileMenuOpen(false)}>Available Dogs</Link>
                    <Link to="/contact" className={isActive('/contact')} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                </div>

                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    <span className="hamburger"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
