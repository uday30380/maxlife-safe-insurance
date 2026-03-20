import React from 'react';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  Activity, 
  AlertTriangle, 
  Settings, 
  LogOut,
  ChevronRight,
  User
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Activity, label: 'Risk Assessment', path: '/risk' },
        { icon: ShieldCheck, label: 'Insurance Plans', path: '/plans' },
        { icon: AlertTriangle, label: 'Claims & Alerts', path: '/claims' }
    ];

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-72 bg-white border-r border-slate-100 hidden md:flex flex-col h-[calc(100vh-80px)] sticky top-[80px] z-40"
        >
            <div className="flex-1 py-10 px-6 flex flex-col gap-1.5">
                <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">
                    Management
                </p>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            group relative flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 font-bold text-sm
                            ${isActive
                                ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 active-link'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                        `}
                    >
                        <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${({isActive}) => isActive ? 'text-orange-400' : ''}`} />
                        <span className="flex-1">{item.label}</span>
                        <ChevronRight className={`w-4 h-4 transition-all duration-300 transform ${(({isActive}) => isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0')}`} />
                        
                        {/* Subtle active indicator for inactive links on hover */}
                        <div className="absolute left-0 w-1 h-4 bg-primary rounded-r-full opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-[.active-link]:hidden" />
                    </NavLink>
                ))}
            </div>

            {/* User Profile & Actions */}
            <div className="p-6 mt-auto">
                <div className="bg-slate-50 rounded-[2rem] p-4 border border-slate-100">
                    <div className="flex items-center gap-3 mb-4 px-1 pt-1">
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm overflow-hidden">
                            {currentUser?.photoURL ? (
                                <img src={currentUser.photoURL} alt="User" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-5 h-5" />
                            )}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-black text-slate-800 truncate">
                                {currentUser?.displayName || currentUser?.profileData?.name || 'User'}
                            </p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                                {currentUser?.email?.split('@')[0] || 'Member'}
                            </p>
                        </div>
                    </div>
                    
                    <div className="space-y-1">
                        <NavLink 
                            to="/settings" 
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 hover:bg-white transition-all font-bold text-xs border border-transparent hover:border-slate-100 hover:shadow-sm"
                        >
                            <Settings className="w-4 h-4" />
                            <span>Settings</span>
                        </NavLink>
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-500 hover:bg-rose-50 transition-all font-bold text-xs w-full text-left"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
