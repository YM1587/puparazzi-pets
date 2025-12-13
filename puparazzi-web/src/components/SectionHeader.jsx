import './SectionHeader.css';
import AnimatedIcon from './AnimatedIcon';

const SectionHeader = ({ title, subtitle, centered = false }) => {
    return (
        <div className={`section-header ${centered ? 'centered' : ''}`}>
            <h2 className="section-title">{title}</h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
            <div className="section-divider">
                <AnimatedIcon icon="kdcogpuc" size={48} colors={{ primary: "#D4AF37", secondary: "#8B5A2B" }} />
            </div>
        </div>
    );
};

export default SectionHeader;
