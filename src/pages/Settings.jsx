import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Wallet, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 250, damping: 25 } }
};

const SettingsCard = ({ title, icon: Icon, children }) => (
    <motion.div variants={itemVariants} className="theme-card p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden group">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="bg-slate-50 p-2.5 rounded-xl text-slate-500 border border-slate-200"><Icon className="w-5 h-5" /></div>
            <h3 className="text-xl font-black text-secondary">{title}</h3>
        </div>
        <div className="flex-1 space-y-6">
            {children}
        </div>
    </motion.div>
);

const SettingRow = ({ label, description, type = 'toggle', active, value }) => (
    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
        <div>
            <p className="font-bold text-secondary">{label}</p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{description}</p>
        </div>
        <div>
            {type === 'toggle' && (
                <div className={`w-12 h-6 rounded-full relative p-1 transition-colors ${active ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                    <motion.div animate={{ x: active ? 24 : 0 }} className="w-4 h-4 rounded-full bg-white shadow-sm" />
                </div>
            )}
            {type === 'action' && (
                <button className="flex items-center gap-1 text-primary font-bold text-sm bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100"><ChevronRight className="w-4 h-4" /> Edit</button>
            )}
            {type === 'value' && (
                <span className="font-bold text-slate-400">{value}</span>
            )}
        </div>
    </div>
);

const Settings = () => {
    const { currentUser } = useAuth();
    const [toggles, setToggles] = useState({
        weatherAlerts: true,
        autoRenew: true,
        marketing: false,
        pushNotifications: true,
    });

    const handleToggle = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

    return (
        <div className="max-w-7xl mx-auto h-full p-4 pb-16">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
                <h1 className="text-4xl font-black text-secondary tracking-tight mb-2">Account <span className="text-primary relative inline-block">Settings<span className="absolute bottom-1 left-0 w-full h-1.5 bg-orange-200 -z-10"></span></span></h1>
                <p className="text-slate-500 font-medium text-lg">Manage your profile, wallet, and notification preferences.</p>
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                <SettingsCard title="Profile & Security" icon={User}>
                    <div className="flex items-center gap-4 mb-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-2xl shadow-inner border-2 border-white">
                            {currentUser?.displayName?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <p className="font-black text-lg text-secondary">{currentUser?.displayName || 'Guest User'}</p>
                            <p className="text-sm font-bold text-slate-500">{currentUser?.email || 'No email attached'}</p>
                            <span className="inline-flex mt-1 items-center gap-1 text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full"><CheckCircle2 className="w-3 h-3" /> Verified</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <SettingRow label="Phone Number" description="Used for urgent delivery updates" type="value" value={currentUser?.profileData?.phone || '+91 *******892'} />
                        <SettingRow label="Change Password" description="Update your security credentials" type="action" />
                        <SettingRow label="Two-Factor Auth" description="Extra security for your wallet" type="action" />
                    </div>
                </SettingsCard>

                <SettingsCard title="Wallet & Payouts" icon={Wallet}>
                    <div className="bg-gradient-to-br from-secondary to-blue-900 rounded-2xl p-6 text-white relative overflow-hidden mb-4 shadow-xl">
                        <div className="absolute -right-8 -top-8 w-32 h-32 bg-white opacity-5 rounded-full"></div>
                        <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-1">Mēxlife Active Balance</p>
                        <p className="text-4xl font-black mb-4 flex items-center gap-2">₹1,450</p>
                        <div className="flex gap-4">
                            <button className="flex-1 bg-white text-secondary font-black py-2 rounded-xl text-sm shadow-sm hover:bg-slate-50 transition-colors">Withdraw</button>
                            <button className="flex-1 bg-white/20 hover:bg-white/30 text-white font-black py-2 rounded-xl text-sm transition-colors border border-white/20">History</button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div onClick={() => handleToggle('autoRenew')}>
                            <SettingRow label="Auto-Renew Plan" description="Automatically deduct weekly premiums" active={toggles.autoRenew} />
                        </div>
                        <SettingRow label="Payout Bank" description="HDFC Bank ending in 4421" type="action" />
                    </div>
                </SettingsCard>

                <SettingsCard title="Notifications" icon={Bell}>
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3 mb-4 text-amber-700">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-xs font-bold leading-relaxed">We recommend keeping Weather & Traffic alerts enabled. Disabling these may affect your payout triggers.</p>
                    </div>
                    <div className="space-y-2">
                        <div onClick={() => handleToggle('pushNotifications')}>
                            <SettingRow label="Push Notifications" description="Delivery disruption and payout alerts" active={toggles.pushNotifications} />
                        </div>
                        <div onClick={() => handleToggle('weatherAlerts')}>
                            <SettingRow label="Severe Weather SMS" description="Urgent zone warnings via text message" active={toggles.weatherAlerts} />
                        </div>
                        <div onClick={() => handleToggle('marketing')}>
                            <SettingRow label="Marketing Emails" description="Promotional offers and newsletters" active={toggles.marketing} />
                        </div>
                    </div>
                </SettingsCard>

                <SettingsCard title="Data & Privacy" icon={Shield}>
                    <div className="space-y-2 h-full flex flex-col">
                        <SettingRow label="Connected Platforms" description="Swiggy, Zomato API Links" type="action" />
                        <SettingRow label="Location Tracking" description="Required for accurate zone risk" type="action" />

                        <div className="mt-auto pt-6 border-t border-slate-100">
                            <button className="w-full py-3.5 bg-rose-50 text-rose-600 font-black rounded-xl border border-rose-100 hover:bg-rose-100 transition-colors shadow-sm">
                                Delete Account Permanently
                            </button>
                        </div>
                    </div>
                </SettingsCard>

            </motion.div>
        </div>
    );
};

export default Settings;
