import React, { useState, useEffect } from 'react';
import { Shield, Bell, User, Menu, X, LayoutDashboard, Activity, ShieldCheck, AlertTriangle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
            setIsMobileMenuOpen(false);
        } catch (error) {
            console.error(error);
        }
    }



    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Activity, label: 'Risk Assessment', path: '/risk' },
        { icon: ShieldCheck, label: 'Insurance Plans', path: '/plans' },
        { icon: AlertTriangle, label: 'Claims & Alerts', path: '/claims' }
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-100 h-20 flex items-center justify-between px-4 sm:px-10"
            >
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-xl shadow-slate-900/10 group-hover:scale-105 transition-all duration-500">
                        <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="font-black text-xl sm:text-2xl tracking-tighter text-slate-900 flex items-center">
                        Mēx<span className="text-primary">life</span>
                        <span className="text-slate-400 font-bold text-[10px] uppercase ml-2 leading-tight border-l-2 border-slate-100 pl-2 tracking-widest hidden sm:block">Safe<br />Insurance</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-10">
                    {menuItems.map((item) => (
                        <Link 
                            key={item.path} 
                            to={item.path} 
                            className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-3 sm:gap-6">
                    <AnimatePresence mode="wait">
                        {currentUser ? (
                            <motion.div 
                                key="user-controls"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 sm:gap-4"
                            >
                                <button className="relative hidden sm:flex p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                    <Bell className="w-5 h-5" />
                                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
                                </button>
                                
                                <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-100">
                                    <div className="hidden md:flex flex-col text-right">
                                        <span className="text-xs font-black text-slate-900 leading-tight truncate max-w-[120px]">
                                            {currentUser.profileData?.name || currentUser.displayName || 'User'}
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Verified
                                        </span>
                                    </div>
                                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm overflow-hidden">
                                        {currentUser.photoURL ? (
                                            <img src={currentUser.photoURL} alt="Avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-4 h-4 sm:w-5 sm:h-5" />
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="login-controls"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 sm:gap-4"
                            >
                                <Link to="/login" className="hidden sm:block text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
                                    Sign In
                                </Link>
                                <Link to="/register" className="bg-slate-900 hover:bg-black text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black shadow-xl shadow-slate-900/10 transition-all hover:-translate-y-0.5 active:scale-95">
                                    Join Now
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden text-slate-900 p-2 bg-slate-50 rounded-xl"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[55] lg:hidden"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-[280px] bg-white z-[60] lg:hidden shadow-2xl flex flex-col p-6"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <div className="font-black text-xl tracking-tighter text-slate-900">
                                    Mēx<span className="text-primary">life</span>
                                </div>
                                <button 
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2 bg-slate-50 rounded-xl text-slate-900"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex flex-col gap-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                                    Navigation
                                </p>
                                {menuItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center gap-4 px-4 py-4 rounded-2xl font-bold text-sm transition-all ${location.pathname === item.path ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'text-slate-500 hover:bg-slate-50'}`}
                                    >
                                        <item.icon className="w-5 h-5" />
                                        {item.label}
                                    </Link>
                                ))}
                            </div>

                            <div className="mt-auto pt-6 border-t border-slate-100">
                                {currentUser ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 px-2">
                                            <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden">
                                                {currentUser.photoURL ? <img src={currentUser.photoURL} className="w-full h-full object-cover" /> : <User className="w-5 h-5 text-slate-400" />}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-900 leading-tight">{currentUser.profileData?.name || currentUser.displayName || 'User'}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified Member</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl text-rose-500 font-bold text-sm hover:bg-rose-50 transition-all"
                                        >
                                            <LogOut className="w-5 h-5" />
                                            Sign Out
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3">
                                        <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center py-4 bg-slate-50 text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest">Log In</Link>
                                        <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20">Join</Link>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

