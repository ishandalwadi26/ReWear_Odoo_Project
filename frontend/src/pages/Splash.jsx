import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Splash = () => {
    const navigate = useNavigate();
    const [isExiting, setIsExiting] = useState(false);

    const handleClick = () => {
        setIsExiting(true);
        setTimeout(() => {
            navigate('/login');
        }, 800);
    };

    return (
        <div
            className="relative flex items-center justify-center h-screen w-full bg-[#fdfdfc] overflow-hidden cursor-pointer"
            onClick={handleClick}
        >
            {/* The Expanding Circle Portal */}
            <AnimatePresence>
                {isExiting && (
                    <motion.div
                        className="absolute z-50 bg-[#1a1a1a] rounded-full"
                        initial={{ width: 0, height: 0 }}
                        animate={{
                            width: "300vmax",
                            height: "300vmax",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: "easeInOut"
                        }}
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Main Content */}
            <motion.div
                className="z-10 text-center relative"
                animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 0.9 : 1 }}
                transition={{ duration: 0.3 }}
            >
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="h-1 bg-[#1a1a1a] mb-6 mx-auto"
                    style={{ maxWidth: "180px" }}
                />

                <h1 className="font-heading text-8xl md:text-9xl font-extrabold tracking-tighter text-[#1a1a1a] mb-2 relative z-10">
                    ReWear
                </h1>

                <p className="font-body text-xl md:text-2xl text-[#3a4a3b] tracking-[0.25em] uppercase font-light relative z-10">
                    Circular Fashion
                </p>

                <div className="mt-24">
                    <motion.p
                        className="text-sm font-medium text-gray-400 tracking-[0.3em] lowercase"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        click to enter
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
};

export default Splash;
