import AnimatedIcon from './AnimatedIcon';
import './TrustBadge.css';

const TrustBadge = ({ icon, title, description }) => {
    return (
        <div className="trust-badge">
            <div className="badge-icon">
                <AnimatedIcon icon={icon} size={64} colors={{ primary: "#D4AF37", secondary: "#A7C7E7" }} trigger="loop" />
            </div>
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
    );
};

export default TrustBadge;
