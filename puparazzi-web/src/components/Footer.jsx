import { Link } from 'react-router-dom';
import './Footer.css';
import AnimatedIcon from './AnimatedIcon';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Puparazzi Pets</h3>
                        <p>Premium, healthy puppies from trusted breeders.</p>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/dogs">Available Dogs</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Connect</h4>
                        <ul>
                            <li><a href="#"><AnimatedIcon icon="ewswvzmw" size={32} colors={{ primary: "#D4AF37", secondary: "#8B5A2B" }} /> Instagram</a></li>
                            <li><a href="#"><AnimatedIcon icon="ynayazze" size={32} colors={{ primary: "#D4AF37", secondary: "#8B5A2B" }} /> TikTok</a></li>
                            <li><a href="#"><AnimatedIcon icon="qfwytnhb" size={32} colors={{ primary: "#D4AF37", secondary: "#8B5A2B" }} /> WhatsApp</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Puparazzi Pets. All rights reserved.</p>
                    <p className="disclaimer">All puppies are health-checked, but buyers are encouraged to verify veterinary records.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
