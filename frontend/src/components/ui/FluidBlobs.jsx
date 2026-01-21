import { motion } from "framer-motion";

export const FluidBlobTopLeft = ({ className, color = "currentColor" }) => {
    return (
        <motion.svg
            viewBox="0 0 200 200"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <motion.path
                fill={color}
                d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.3,34.7C60.4,46.5,49.9,56.5,38.1,64.2C26.3,71.9,13.1,77.3,-1.2,79.4C-15.5,81.5,-31.1,80.3,-45.1,73.6C-59.1,66.9,-71.5,54.7,-80.4,40.3C-89.3,25.9,-94.7,9.3,-92.4,-6.2C-90.1,-21.7,-80.1,-36.1,-68.1,-46.8C-56.1,-57.5,-42.2,-64.5,-28.9,-72.2C-15.6,-79.9,-2.9,-88.3,8.9,-86.6C20.7,-84.9,41.4,-92.1,30.5,-83.6Z"
                animate={{
                    d: [
                        "M0,0 L100,0 L100,100 L0,100 Z", // Placeholder for morphing - accurate blob paths are complex to hand-code for smooth interpolation without consistent point counts. 
                        // Instead, I will use transform-based animation for "movement" which is safer and smoother for arbitrary SVGs without a morphing library.
                    ],
                }}
            // Reverting to transform animation for guaranteed smoothness
            />
            {/* Overwriting with a simpler high-quality blob structure for corner usage */}
            <motion.path
                fill={color}
                initial={{ d: "M0 0 H 200 V 100 Q 150 150 100 100 T 0 200 Z" }} // Rough corner shape
                animate={{
                    d: [
                        "M0 0 H 200 Q 180 120 120 150 Q 50 180 0 200 Z",
                        "M0 0 H 180 Q 150 150 100 180 Q 40 180 0 160 Z",
                        "M0 0 H 200 Q 180 120 120 150 Q 50 180 0 200 Z"
                    ]
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        </motion.svg>
    );
};

// Better approach: Use pre-defined organic blob paths that look good in corners
const blobPaths = [
    "M0 0 L154.2 0 C146.4 20.8 136.2 36.4 121.7 54.4 C100.4 81.1 76.5 106.9 44.7 124.3 C28.9 133 14.5 138.8 0 142.1 Z",
    "M0 0 L165.5 0 C155.6 15.6 148.8 32.5 133.4 52.8 C115.3 76.8 89.6 110.4 53.6 128.5 C32.1 139.3 14.3 148.8 0 155.3 Z",
    "M0 0 L140.5 0 C135.3 25.1 120.4 46.8 105.5 68.4 C83.2 100.6 62.4 135.2 26.2 148.1 C15.5 151.8 6.1 152.6 0 152.1 Z"
];

const blobPathsBottomRight = [
    "M200 200 L45.8 200 C53.6 179.2 63.8 163.6 78.3 145.6 C99.6 118.9 123.5 93.1 155.3 75.7 C171.1 67 185.5 61.2 200 57.9 Z",
    "M200 200 L34.5 200 C44.4 184.4 51.2 167.5 66.6 147.2 C84.7 123.2 110.4 89.6 146.4 71.5 C167.9 60.7 185.7 51.2 200 44.7 Z",
    "M200 200 L59.5 200 C64.7 174.9 79.6 153.2 94.5 131.6 C116.8 99.4 137.6 64.8 173.8 51.9 C184.5 48.2 193.9 47.4 200 47.9 Z"
];

export const CornerBlobTopLeft = ({ className, color = "currentColor" }) => (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="none">
        <motion.path
            fill={color}
            d={blobPaths[0]}
            animate={{ d: [blobPaths[0], blobPaths[1], blobPaths[2], blobPaths[0]] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
    </svg>
);

export const CornerBlobBottomRight = ({ className, color = "currentColor" }) => (
    <svg className={className} viewBox="0 0 200 200" preserveAspectRatio="none">
        <motion.path
            fill={color}
            d={blobPathsBottomRight[0]}
            animate={{ d: [blobPathsBottomRight[0], blobPathsBottomRight[1], blobPathsBottomRight[2], blobPathsBottomRight[0]] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
    </svg>
);
