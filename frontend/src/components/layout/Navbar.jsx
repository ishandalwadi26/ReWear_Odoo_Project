import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react';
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
                    ? 'bg-slate-950/80 backdrop-blur-md border-white/10 py-3'
                    : 'bg-transparent border-transparent py-5'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
                            <ShoppingBag className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                            ReWear
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <NavLink to="/explore">Explore</NavLink>
                        <NavLink to="/swaps">Swaps</NavLink>
                        <NavLink to="/community">Community</NavLink>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-white transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link
                            to="/login"
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors text-sm font-medium text-white"
                        >
                            <User className="w-4 h-4" />
                            <span>Sign In</span>
                        </Link>
                        <Link
                            to="/upload"
                            className="px-5 py-2 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-slate-200 transition-colors shadow-lg shadow-white/5"
                        >
                            Upload Item
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-slate-300 hover:text-white"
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
                        className="md:hidden bg-slate-950 border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4">
                            <MobileNavLink to="/explore">Explore</MobileNavLink>
                            <MobileNavLink to="/swaps">Swaps</MobileNavLink>
                            <MobileNavLink to="/community">Community</MobileNavLink>
                            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                                <Link
                                    to="/login"
                                    className="w-full py-2.5 text-center rounded-lg border border-white/10 text-white font-medium active:scale-95 transition-transform"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/upload"
                                    className="w-full py-2.5 text-center rounded-lg bg-white text-slate-900 font-bold active:scale-95 transition-transform"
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
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group"
        >
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-violet-500 transition-all duration-300 group-hover:w-full" />
        </Link>
    );
}

function MobileNavLink({ to, children }) {
    return (
        <Link
            to={to}
            className="block text-lg font-medium text-slate-300 hover:text-white hover:pl-2 transition-all"
        >
            {children}
        </Link>
    );
}
