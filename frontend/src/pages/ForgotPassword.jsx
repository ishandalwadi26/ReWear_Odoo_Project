import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

// Bouncing Dots Loading Component
const BouncingDots = () => {
    const dotVariants = {
        initial: { y: 0 },
        animate: { y: -6 }
    };

    const containerVariants = {
        initial: { transition: { staggerChildren: 0.1 } },
        animate: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <motion.div
            className="flex space-x-1 justify-center items-center h-5"
            variants={containerVariants}
            initial="initial"
            animate="animate"
        >
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-1.5 h-1.5 bg-white rounded-full"
                    variants={dotVariants}
                    transition={{
                        duration: 0.4,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                        delay: i * 0.1
                    }}
                />
            ))}
        </motion.div>
    );
};

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email, 2: OTP & New Password
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // Step 1: Send OTP
    const handleGetOtp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/forgotpassword', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await response.json();

            if (response.ok) {
                setSuccessMsg('OTP sent successfully to your email.');
                setStep(2);
            } else {
                setError(data.message || 'Something went wrong.');
            }
        } catch (err) {
            setError('Failed to connect to server.');
        } finally {
            setIsLoading(false);
        }
    };

    // Step 2: Verify OTP and Reset
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setIsLoading(true);

        try {
            // Artificial delay to show off the animation nicely (optional, remove in production if desired)
            await new Promise(resolve => setTimeout(resolve, 1500));

            const response = await fetch('http://localhost:5000/api/auth/resetpassword', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp, password: newPassword }),
            });
            const data = await response.json();

            if (response.ok) {
                setSuccessMsg('Password reset successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                setError(data.message || 'OTP was wrong try again');
                setIsLoading(false); // Only stop loading on error, keep loading on success for redirect
            }
        } catch (err) {
            setError('Something went wrong.');
            setIsLoading(false);
        }
    };

    const handleResendOtp = async () => {
        setError('');
        setSuccessMsg('');
        // We can use a simpler loading state for this button or just text
        const btn = document.getElementById('resend-btn');
        if (btn) btn.innerText = "Sending...";

        try {
            const response = await fetch('http://localhost:5000/api/auth/forgotpassword', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await response.json();
            if (response.ok) {
                setSuccessMsg('OTP resent successfully.');
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Failed to resend OTP.');
        } finally {
            if (btn) btn.innerText = "Did not receive OTP? Send Again";
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fdfdfc] p-4">
            <motion.div
                className="w-full max-w-[480px] flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-center mb-10">
                    <h1 className="font-heading text-4xl font-extrabold tracking-tighter text-[#1a1a1a] mb-2">
                        ReWear
                    </h1>
                    <p className="font-body text-[#3a4a3b] text-xs tracking-[0.3em] uppercase">Account Recovery</p>
                </div>

                <div className="w-full bg-white p-10 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-[#f0f0f0] rounded-3xl relative">

                    <div className="mb-8">
                        <Link to="/login" className="inline-flex items-center text-xs text-gray-400 hover:text-[#1a1a1a] mb-4 transition-colors">
                            <ArrowLeft size={14} className="mr-1" /> Back to Login
                        </Link>
                        <h2 className="font-heading text-2xl font-bold text-[#1a1a1a]">
                            {step === 1 ? 'Forgot Password?' : 'Reset Password'}
                        </h2>
                        <p className="text-gray-400 text-sm mt-2">
                            {step === 1
                                ? 'Enter your email to receive a verification code.'
                                : 'Enter the code sent to your email.'}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm font-semibold border-l-4 border-red-500 rounded">
                            {error}
                        </div>
                    )}
                    {successMsg && (
                        <div className="mb-6 p-4 bg-green-50 text-green-600 text-sm font-semibold border-l-4 border-green-500 rounded">
                            {successMsg}
                        </div>
                    )}

                    {step === 1 && (
                        <form onSubmit={handleGetOtp} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-4 bg-[#1a1a1a] text-white font-bold tracking-[0.1em] uppercase text-sm rounded-xl hover:bg-[#3a4a3b] hover:shadow-lg transition-all duration-300 transform active:scale-[0.99] mt-4 disabled:opacity-80 flex justify-center items-center h-[56px]"
                            >
                                {isLoading ? <BouncingDots /> : 'Get OTP'}
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleResetPassword} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">OTP Code</label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400 tracking-widest"
                                    placeholder="123456"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a] ml-1">New Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full px-5 py-4 bg-[#f9f9f9] border border-transparent rounded-xl focus:bg-white focus:border-[#1a1a1a] focus:ring-4 focus:ring-[#1a1a1a]/5 outline-none transition-all font-body text-base text-[#1a1a1a] placeholder-gray-400 pr-12"
                                        placeholder="Min. 6 characters"
                                        required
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
                                disabled={isLoading}
                                className="w-full py-4 bg-[#1a1a1a] text-white font-bold tracking-[0.1em] uppercase text-sm rounded-xl hover:bg-[#3a4a3b] hover:shadow-lg transition-all duration-300 transform active:scale-[0.99] mt-4 disabled:opacity-80 flex justify-center items-center h-[56px]"
                            >
                                {isLoading ? <BouncingDots /> : 'Reset Password'}
                            </button>

                            <div className="text-center mt-4">
                                <button
                                    id="resend-btn"
                                    type="button"
                                    onClick={handleResendOtp}
                                    className="text-xs font-bold text-[#3a4a3b] hover:underline"
                                >
                                    Did not receive OTP? Send Again
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
