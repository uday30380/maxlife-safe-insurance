import React from 'react';
import { Shield, Bell, User, Menu, LogOut, Settings, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-100 h-20 flex items-center justify-between px-6 px-10"
        >
            <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-xl shadow-slate-900/10 group-hover:scale-105 transition-all duration-500">
                    <Shield className="w-6 h-6" />
                </div>
                <div className="font-black text-2xl tracking-tighter text-slate-900 flex items-center">
                    Mēx<span className="text-primary">life</span>
                    <span className="text-slate-400 font-bold text-[10px] uppercase ml-2 leading-tight border-l-2 border-slate-100 pl-2 tracking-widest hidden sm:block">Safe<br />Insurance</span>
                </div>
            </Link>

            <div className="hidden lg:flex items-center gap-10">
                {[
                    { label: 'Dashboard', path: '/dashboard' },
                    { label: 'Insurance', path: '/plans' },
                    { label: 'Risk Profile', path: '/risk' },
                    { label: 'Claims', path: '/claims' }
                ].map((item) => (
                    <Link 
                        key={item.path} 
                        to={item.path} 
                        className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-6">
                <AnimatePresence mode="wait">
                    {currentUser ? (
                        <motion.div 
                            key="user-controls"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4"
                        >
                            <button className="relative hidden sm:flex p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
                            </button>
                            
                            <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                                <div className="hidden md:flex flex-col text-right">
                                    <span className="text-xs font-black text-slate-900 leading-tight truncate max-w-[120px]">
                                        {currentUser.profileData?.name || currentUser.displayName || 'User'}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Verified
                                    </span>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm overflow-hidden">
                                    {currentUser.photoURL ? (
                                        <img src={currentUser.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-5 h-5" />
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="login-controls"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-4"
                        >
                            <Link to="/login" className="hidden sm:block text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
                                Sign In
                            </Link>
                            <Link to="/register" className="bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-2xl text-sm font-black shadow-xl shadow-slate-900/10 transition-all hover:-translate-y-0.5 active:scale-95">
                                Join Now
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button className="lg:hidden text-slate-900 p-2 bg-slate-50 rounded-xl">
                    <Menu className="w-6 h-6" />
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;

