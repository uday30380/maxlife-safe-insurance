import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Phone, Briefcase, MapPin, IndianRupee, Clock, ArrowRight, Loader2, Shield, AlertCircle, CheckCircle2, Chrome } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', 
        phone: '', platform: 'Swiggy', city: 'Bangalore',
        avgIncome: '700', hoursWorked: '8'
    });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { signup, googleLogin } = useAuth();
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        try {
            setIsSubmitting(true);
            setError('');
            await googleLogin();
        } catch (err) {
            setError('Google sign-up failed. Please check if pop-ups are blocked.');
            if (err.code !== 'auth/popup-closed-by-user') {
                console.error(err);
            }
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
            return;
        }

        try {
            setError('');
            setIsSubmitting(true);
            const { email, password, ...profileData } = formData;
            await signup(email, password, profileData);
            navigate('/dashboard');
        } catch (err) {
            let userFriendlyMessage = 'Failed to create account.';
            if (err.code === 'auth/email-already-in-use') {
                userFriendlyMessage = 'This email is already in use. Try signing in instead.';
            } else if (err.message) {
                userFriendlyMessage = err.message;
            }
            setError(userFriendlyMessage);
            // Only log if it's NOT a common/handled error
            if (err.code !== 'auth/email-already-in-use') {
                console.error(err);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const platforms = ['Swiggy', 'Zomato', 'Amazon', 'Zepto', 'Uber', 'Porter', 'Other'];
    const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune'];

    const stepVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -50 }
    };

    const ProgressBar = () => (
        <div className="flex items-center justify-between mb-10 w-full max-w-xs mx-auto">
            {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs transition-all ${step >= s ? 'bg-primary text-white scale-110 shadow-lg shadow-orange-500/20' : 'bg-slate-100 text-slate-400'}`}>
                        {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                    </div>
                    {s < 3 && <div className={`h-1 flex-1 mx-2 rounded-full transition-all ${step > s ? 'bg-primary' : 'bg-slate-100'}`}></div>}
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen w-full bg-[#fdfbf7] flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] bg-secondary/5 rounded-full blur-3xl"></div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl z-10">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mb-8 font-black text-[10px] uppercase tracking-[0.2em] group">
                    <div className="p-2 rounded-xl bg-white shadow-sm border border-slate-100 group-hover:border-primary/20 transition-all">
                        <ArrowRight className="w-4 h-4 rotate-180" />
                    </div>
                    Back to Home
                </Link>

                <div className="text-center mb-8">
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="inline-flex p-3 bg-secondary rounded-2xl text-white shadow-xl shadow-blue-900/10 mb-4">
                        <Shield className="w-8 h-8" />
                    </motion.div>
                    <h1 className="text-4xl font-black text-secondary tracking-tight">Create Your Account</h1>
                    <p className="text-slate-500 font-medium mt-2 text-lg">Join the future of gig worker protection</p>
                </div>

                <div className="theme-card p-8 md:p-10 rounded-3xl backdrop-blur-sm bg-white/80 border border-slate-200/50 shadow-2xl shadow-slate-200/50">
                    <ProgressBar />

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex flex-col gap-2 text-rose-600 text-sm font-bold">
                                <div className="flex items-center gap-3">
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    {error}
                                </div>
                                {error.includes('already in use') && (
                                    <Link to="/login" className="ml-8 text-xs underline hover:text-rose-700">Go to Sign In page</Link>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div key="step1" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Full Name</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-slate-400"><User className="w-5 h-5" /></div>
                                                <input name="name" type="text" value={formData.name} onChange={handleChange} required placeholder="Sandeep Rao" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Email Address</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-slate-400"><Mail className="w-5 h-5" /></div>
                                                <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="sandeep@example.com" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Secure Password</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors text-slate-400"><Lock className="w-5 h-5" /></div>
                                            <input name="password" type="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div key="step2" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Phone Number</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-indigo-500 transition-colors text-slate-400"><Phone className="w-5 h-5" /></div>
                                            <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required placeholder="+91 99887 76655" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-lg" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Gig Platform</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-500 transition-colors"><Briefcase className="w-5 h-5" /></div>
                                                <select name="platform" value={formData.platform} onChange={handleChange} className="block w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all appearance-none text-lg">
                                                    {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Current City</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-rose-500 transition-colors"><MapPin className="w-5 h-5" /></div>
                                                <select name="city" value={formData.city} onChange={handleChange} className="block w-full pl-12 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all appearance-none text-lg">
                                                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div key="step3" variants={stepVariants} initial="hidden" animate="visible" exit="exit" className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Daily Avg Income (₹)</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-600"><IndianRupee className="w-5 h-5" /></div>
                                            <input name="avgIncome" type="number" value={formData.avgIncome} onChange={handleChange} required placeholder="700" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all text-lg" />
                                        </div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1 px-1">Used for benefit calculations</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-slate-700 uppercase tracking-widest ml-1">Daily Work Hours</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500"><Clock className="w-5 h-5" /></div>
                                            <input name="hoursWorked" type="number" value={formData.hoursWorked} onChange={handleChange} required placeholder="8" className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-secondary font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-lg" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex gap-4 mt-8">
                            {step > 1 && (
                                <button type="button" onClick={() => setStep(step - 1)} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black text-lg hover:bg-slate-200 transition-all">Back</button>
                            )}
                            <motion.button whileHover={{ scale: 1.01, translateY: -2 }} whileTap={{ scale: 0.98 }} disabled={isSubmitting} type="submit" className={`flex-[2] bg-primary text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-orange-600'}`}>
                                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                    <>
                                        {step === 3 ? "Complete Registration" : "Continue"} <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </motion.button>
                        </div>

                        {step === 1 && (
                            <>
                                <div className="relative my-8">
                                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                                    <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-white px-4 text-slate-400 tracking-[0.2em]">Or Quick Join</span></div>
                                </div>

                                <motion.button 
                                    type="button"
                                    onClick={handleGoogleLogin}
                                    whileHover={{ scale: 1.01, translateY: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={isSubmitting}
                                    className="w-full bg-white border-2 border-slate-100 py-3.5 rounded-2xl font-bold text-secondary flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-sm"
                                >
                                    <Chrome className="w-5 h-5 text-secondary" />
                                    Sign up with Google
                                </motion.button>
                            </>
                        )}
                    </form>
                </div>

                <p className="text-center mt-8 text-slate-500 font-bold">
                    Already have an account? <Link to="/login" className="text-primary hover:text-orange-600 transition-colors border-b-2 border-primary/20 hover:border-primary">Sign in instead</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
