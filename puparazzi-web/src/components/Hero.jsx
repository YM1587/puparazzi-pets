import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="hero-title">Find Your Perfect Companion</h1>
                <p className="hero-subtitle">Premium, healthy puppies from trusted breeders.</p>
                <div className="hero-actions">
                    <Link to="/dogs" className="btn btn-primary">Browse Puppies</Link>
                    <Link to="/contact" className="btn btn-outline">Contact Us</Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
