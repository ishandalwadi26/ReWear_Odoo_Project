import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Splash = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/login');
    };

    return (
        <motion.div
            className="flex items-center justify-center h-screen w-full bg-surface cursor-pointer"
            onClick={handleClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div className="text-center">
                <motion.h1
                    className="text-6xl md:text-8xl font-bold tracking-tighter text-base mb-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                >
                    ReWear
                </motion.h1>
                <motion.p
                    className="text-lg md:text-xl text-stone-500 font-light tracking-widest uppercase"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                >
                    Sustainable Fashion
                </motion.p>
                <motion.div
                    className="mt-12 text-sm text-stone-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    tap to enter
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Splash;
