import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';


export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
                scrolled
                    ? 'bg-white/80 backdrop-blur-md border-[#f0f0f0] py-3'
                    : 'bg-transparent border-transparent py-5'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/dashboard" className="flex items-center gap-2 group">
                        <img
                            src="/favicon.svg"
                            alt="ReWear Logo"
                            className="w-10 h-10 rounded-xl shadow-lg shadow-[#1a1a1a]/20 group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="text-xl font-heading font-extrabold text-[#1a1a1a] tracking-tight">
                            ReWear
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        <NavLink to="/dashboard">Home</NavLink>
                        <NavLink to="/explore">Explore</NavLink>
                        <NavLink to="/swaps">Swaps</NavLink>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">


                        <Link
                            to="/upload"
                            className="px-6 py-2.5 rounded-full bg-[#1a1a1a] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#3a4a3b] transition-colors shadow-lg shadow-[#1a1a1a]/10"
                        >
                            Upload Item
                        </Link>

                        <Link
                            to="/profile"
                            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#1a1a1a] hover:bg-gray-200 transition-colors"
                        >
                            <User className="w-5 h-5" />
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-[#1a1a1a]"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-[#f0f0f0] overflow-hidden shadow-xl"
                    >
                        <div className="px-4 py-8 space-y-4">
                            <MobileNavLink to="/dashboard">Home</MobileNavLink>
                            <MobileNavLink to="/explore">Explore</MobileNavLink>
                            <MobileNavLink to="/swaps">Swaps</MobileNavLink>
                            <MobileNavLink to="/swaps">Swaps</MobileNavLink>
                            <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
                                <Link
                                    to="/upload"
                                    className="w-full py-4 text-center rounded-xl bg-[#1a1a1a] text-white font-bold text-sm uppercase tracking-wider active:scale-95 transition-transform"
                                >
                                    Upload Item
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function NavLink({ to, children }) {
    return (
        <Link
            to={to}
            className="text-sm font-bold text-gray-500 hover:text-[#1a1a1a] uppercase tracking-wide transition-colors relative group"
        >
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1a1a1a] transition-all duration-300 group-hover:w-full" />
        </Link>
    );
}

function MobileNavLink({ to, children }) {
    return (
        <Link
            to={to}
            className="block text-2xl font-heading font-bold text-[#1a1a1a] hover:text-[#3a4a3b] hover:pl-2 transition-all"
        >
            {children}
        </Link>
    );
}
