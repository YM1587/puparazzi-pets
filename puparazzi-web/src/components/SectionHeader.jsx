import './SectionHeader.css';

const SectionHeader = ({ title, subtitle, centered = false }) => {
    return (
        <div className={`section-header ${centered ? 'centered' : ''}`}>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
            <div className="section-divider">
                <span className="paw-divider">🐾</span>
            </div>
        </div>
    );
};

export default SectionHeader;
