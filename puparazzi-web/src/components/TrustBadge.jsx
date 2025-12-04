import './TrustBadge.css';

const TrustBadge = ({ icon, title, description }) => {
    return (
        <div className="trust-badge">
            <div className="badge-icon">{icon}</div>
            <h3 className="badge-title">{title}</h3>
            {description && <p className="badge-description">{description}</p>}
        </div>
    );
};

export default TrustBadge;
