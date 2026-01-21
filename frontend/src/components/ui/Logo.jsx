export const Logo = ({ className }) => {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <path
                d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M8 12H16M16 12L13 9M16 12L13 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="rotate(180 12 12)"
                opacity="0" // Placeholder idea, let's do the actual Infinity Hanger
            />
            {/* Actual Design: Infinity loop + Leaf/Hanger vibe */}
            <path
                d="M16 9C16 7.34315 14.6569 6 13 6H11C9.34315 6 8 7.34315 8 9V10H16V9Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M3 10L5 20C5.11111 20.5556 5.66667 21 6.22222 21H17.7778C18.3333 21 18.8889 20.5556 19 20L21 10H3Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12 14V17M12 17L10 15M12 17L14 15" // A little arrow pointing down on the shirt, indicating "drop/cycle" or recycle
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

// Simplified "R" + Arrow logo for a cleaner look
export const ReWearLogo = ({ className = "w-8 h-8", color = "currentColor" }) => {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            color={color}
        >
            {/* Hanger Hook */}
            <path
                d="M20 5C20 3 24 3 24 5C24 7 21 8 20 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Hanger Body + R/W Hybrid */}
            {/* Outline: Shoulders > Vertical R Spine > W ZigZag > Right Shoulder */}
            <path
                d="M20 10 L6 16 V32 L20 18 L27 32 L34 16 L20 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};
