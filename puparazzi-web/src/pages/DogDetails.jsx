import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
// import { dogs } from '../data/dogsData'; // Removed static import
import { useDogs } from '../context/DogContext'; // Added Context import
import SectionHeader from '../components/SectionHeader';
import AnimatedIcon from '../components/AnimatedIcon';
import './DogDetails.css';

const DogDetails = () => {
    const { id } = useParams();
    const { dogs } = useDogs(); // Get dynamic dogs list
    const dog = dogs.find(d => d.id === parseInt(id));

    const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false);
    const [isCallHovered, setIsCallHovered] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    // Sync selected image when dog loads
    if (dog && !selectedImage) {
        setSelectedImage(dog.image);
    }

    if (!dog) {
        return (
            <div className="page-content container text-center">
                <h2>Dog not found</h2>
                <Link to="/dogs" className="btn btn-primary">Back to Dogs</Link>
            </div>
        );
    }



    const displayImages = (dog.gallery && dog.gallery.length > 0) ? dog.gallery : [dog.image, dog.image, dog.image];

    return (
        <div className="page-content container">
            <div className="dog-details-container">
                <div className="dog-gallery">
                    <img src={selectedImage || dog.image} alt={dog.name} className="main-image" />
                    <div className="thumbnail-grid">
                        {displayImages.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`${dog.name} ${index + 1}`}
                                className={`thumbnail ${selectedImage === img ? 'active' : ''}`}
                                onClick={() => setSelectedImage(img)}
                            />
                        ))}
                    </div>
                </div>

                <div className="dog-info-panel">
                    <div className="dog-header">
                        <div>
                            <h1 className="dog-name">{dog.name}</h1>
                            <p className="dog-breed-large">{dog.breed}</p>
                        </div>
                        <div className="dog-price-large">Ksh{dog.price.toLocaleString()}</div>
                    </div>

                    <div className="info-grid">
                        <div className="info-item">
                            <span className="label">Age</span>
                            <span className="value">{dog.age}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Gender</span>
                            <span className="value">{dog.gender}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Location</span>
                            <span className="value">{dog.location}</span>
                        </div>
                        <div className="info-item">
                            <span className="label">Seller</span>
                            <span className="value">{dog.seller}</span>
                        </div>
                    </div>

                    <div className="dog-description">
                        <h3>About {dog.name}</h3>
                        <p>{dog.description}</p>
                    </div>

                    <div className="health-info">
                        <h3>Health & Temperament</h3>
                        <ul>
                            <li><strong>Health:</strong> {dog.health}</li>
                            <li><strong>Temperament:</strong> {dog.temperament}</li>
                        </ul>
                    </div>

                    <div className="action-buttons">
                        <a
                            href="https://wa.me/254745037207"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp"
                            onMouseEnter={() => setIsWhatsAppHovered(true)}
                            onMouseLeave={() => setIsWhatsAppHovered(false)}
                        >
                            <span className="icon">
                                <AnimatedIcon
                                    icon="qfwytnhb"
                                    size={24}
                                    colors={isWhatsAppHovered ? { primary: "#ffffff", secondary: "#ffffff" } : { primary: "#25D366", secondary: "#25D366" }}
                                />
                            </span> WhatsApp Seller
                        </a>
                        <a
                            href="tel:+254745037207"
                            className="btn btn-call"
                            onMouseEnter={() => setIsCallHovered(true)}
                            onMouseLeave={() => setIsCallHovered(false)}
                        >
                            <span className="icon">
                                <AnimatedIcon
                                    icon="rsvfayfn"
                                    size={24}
                                    colors={isCallHovered ? { primary: "#ffffff", secondary: "#ffffff" } : { primary: "#1A1A1A", secondary: "#1A1A1A" }}
                                />
                            </span> Call Seller
                        </a>
                    </div>

                    <div className="trust-note">
                        <p className="flex-center">
                            <AnimatedIcon icon="guqkthkk" size={20} /> Verified Breeder •
                            <AnimatedIcon icon="guqkthkk" size={20} /> Health Guarantee
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DogDetails;
