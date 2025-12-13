import { useEffect, useRef } from 'react';

const AnimatedIcon = ({ icon, size = 32, trigger = "hover", colors }) => {
    // Uses web component <lord-icon> injected via script in index.html
    const iconRef = useRef(null);

    useEffect(() => {
        if (iconRef.current) {
            // Force refresh if needed
        }
    }, [icon]);

    const style = {
        width: `${size}px`,
        height: `${size}px`,
    };

    // Lordicon colors format: primary:#121331,secondary:#08a88a
    // We can accept colors prop strings
    const colorAttr = colors ? `primary:${colors.primary},secondary:${colors.secondary}` : undefined;

    return (
        <lord-icon
            ref={iconRef}
            src={`https://cdn.lordicon.com/${icon}.json`}
            trigger={trigger}
            colors={colorAttr}
            style={style}
        >
        </lord-icon>
    );
};

export default AnimatedIcon;

// Common Icons Map (for reference in other files):
// Search: "msoeawqm"
// Phone: "rsvfayfn" (or similar)
// Email: "dijjrjon" (envelope)
// Location: "surcxhka" (map pin)
// User: "kthelypq" (avatar)
// Heart/Like: "ulnswmkk"
// Chat: "zpxybbhl"
// Dog/Paw: "zncllhmn" (paw print - need to verify if valid, using generic if not)
// Check/Shield: "guqkthkk"
