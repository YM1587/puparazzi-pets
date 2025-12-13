import { Link } from 'react-router-dom';
import './DogCard.css';
import AnimatedIcon from './AnimatedIcon';

const DogCard = ({ dog }) => {
    return (
        <Link to={`/dogs/${dog.id}`} className="dog-card">
            <div className="dog-image-container">
                <img src={dog.image} alt={dog.breed} className="dog-image" />
                <span className="dog-price">KSH {dog.price.toLocaleString()}</span>
            </div>
            <div className="dog-info">
                <h3 className="dog-breed">{dog.breed}</h3>
                <div className="dog-details">
                    <span>{dog.gender}</span>
                    <span className="separator">•</span>
                    <span>{dog.age}</span>
                </div>
                <button className="btn-view">View Details</button>
            </div>
        </Link>
    );
};

export default DogCard;
