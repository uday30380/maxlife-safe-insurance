import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2, Shield, AlertCircle, Chrome } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { login, googleLogin } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setIsSubmitting(true);
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Failed to sign in. Please check your credentials.');
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            setIsSubmitting(true);
            setError('');
            await googleLogin();
            navigate('/dashboard');
        } catch (err) {
            setError('Google sign-in failed.');
            console.error(err);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#fdfbf7] flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-3xl"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="w-full max-w-md z-10"
            >
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mb-8 font-black text-[10px] uppercase tracking-[0.2em] group">
                    <div className="p-2 rounded-xl bg-white shadow-sm border border-slate-100 group-hover:border-primary/20 transition-all">
                        <ArrowRight className="w-4 h-4 rotate-180" />
                    </div>
                    Back to Home
                </Link>

                <div className="text-center mb-8">
                    <motion.div 
                        initial={{ scale: 0.8 }} 
                        animate={{ scale: 1 }} 
                        className="inline-flex p-3 bg-primary rounded-2xl text-white shadow-xl shadow-orange-500/20 mb-4"
                    >
                        <Shield className="w-8 h-8" />
                    </motion.div>
                    <h1 className="text-4xl font-black text-secondary tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 font-medium mt-2 text-lg">Sign in to your Mēxlife account</p>
                </div>

                <div className="theme-card p-8 rounded-3xl backdrop-blur-sm bg-white/80 border border-slate-200/50 shadow-2xl shadow-slate-200/50">
                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }} 
                                animate={{ opacity: 1, height: 'auto' }} 
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-600 text-sm font-bold"
                            >
                                <AlertCircle className="w-5 h-5 shrink-0" />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-slate-400">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input 
                                    type="email" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                    placeholder="name@example.com"
                                    className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" 
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-xs font-black text-primary hover:text-orange-600 transition-colors uppercase tracking-widest">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-slate-400">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input 
                                    type="password" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    required 
                                    placeholder="••••••••"
                                    className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" 
                                />
                            </div>
                        </div>

                        <motion.button 
                            whileHover={{ scale: 1.01, translateY: -2 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting}
                            type="submit" 
                            className={`w-full bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 group transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-orange-600'}`}
                        >
                            {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                <>
                                    Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                        <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-white px-4 text-slate-400 tracking-[0.2em]">Or Secure Access</span></div>
                    </div>

                    <motion.button 
                        onClick={handleGoogleLogin}
                        whileHover={{ scale: 1.01, translateY: -2 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isSubmitting}
                        className="w-full bg-white border-2 border-slate-100 py-3.5 rounded-2xl font-bold text-secondary flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <Chrome className="w-5 h-5 text-secondary" />
                        Continue with Google
                    </motion.button>
                </div>

                <p className="text-center mt-8 text-slate-500 font-bold">
                    New to Mēxlife? <Link to="/register" className="text-primary hover:text-orange-600 transition-colors border-b-2 border-primary/20 hover:border-primary">Create an account</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
