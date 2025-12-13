import AnimatedIcon from './AnimatedIcon';
import './TrustBadge.css';

const TrustBadge = ({ icon, title, description }) => {
    return (
        <div className="trust-badge">
            <div className="badge-icon">
                {/* Assuming icon is now a Lordicon ID string, or fallback to emoji if needed. 
                    But for consistency, let's assume we will pass IDs. */}
                <AnimatedIcon icon={icon} size={48} colors={{ primary: "#D4AF37", secondary: "#A7C7E7" }} />
            </div>
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
    );
};

export default TrustBadge;
