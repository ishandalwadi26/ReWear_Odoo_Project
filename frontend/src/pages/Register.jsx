import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const validateForm = () => {
        if (!name.trim() || !email || !password) {
            setError('All fields are required');
            return false;
        }
        if (name.trim().length < 2) {
            setError('Name must be at least 2 characters long');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return false;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long');
            return false;
        }
        return true;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) return;

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('userToken', data.token);
                localStorage.setItem('userInfo', JSON.stringify(data));
                navigate('/dashboard');
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fdfdfc] p-4">
            {/* Main Container - Vertical Layout */}
            <motion.div
                className="w-full max-w-[480px] flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Brand Header */}
                <div className="text-center mb-10">
                    <h1 className="font-heading text-6xl font-extrabold tracking-tighter text-[#1a1a1a] mb-2">
                        ReWear
                    </h1>
                    <p className="font-body text-[#3a4a3b] text-sm tracking-[0.3em] uppercase">Join the Movement</p>
                </div>

                {/* Form Card */}
                <div className="w-full bg-white p-10 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-[#f0f0f0] rounded-3xl relative">
                    <div className="mb-8 text-center md:text-left">
                        <h2 className="font-heading text-3xl font-bold text-[#1a1a1a]">Create Account</h2>
                        <p className="text-gray-400 text-sm mt-2">Sign up to start swapping and saving.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm font-semibold border-l-4 border-red-500 rounded">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400 pr-12"
                                    placeholder="Min. 6 characters"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1a1a1a] transition-colors p-1"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-[#3a4a3b] text-white font-bold tracking-[0.1em] uppercase text-sm rounded-xl hover:bg-[#1a1a1a] hover:shadow-lg hover:shadow-[#1a1a1a]/20 transition-all duration-300 transform active:scale-[0.99] mt-4 shadow-xl shadow-black/5"
                        >
                            Get Started
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="text-[#1a1a1a] font-bold hover:underline transition-all">
                        Log In
                    </Link>
                </div>

            </motion.div>
        </div>
    );
};

export default Register;
