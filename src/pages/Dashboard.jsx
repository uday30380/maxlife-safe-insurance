import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, MapPin, User, Shield, AlertTriangle, TrendingUp, Activity, ChevronRight, Umbrella, Award, Plus, FileText, Phone, Settings, ArrowUpRight, ArrowDownRight, CheckCircle2, Loader2, Zap, AlertCircle } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip as ChartTooltip, Legend, Filler } from 'chart.js';
import { useAuth } from '../context/AuthContext';
import { simulateRazorpayPayout, sendSMSAlert } from '../services/apiServices';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, ChartTooltip, Legend, Filler);

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 28 } } };

const StatCard = ({ title, value, subtitle, icon: Icon, accent, trend }) => (
    <motion.div variants={fadeUp} whileHover={{ y: -4 }} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer">
        <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
                <Icon className="w-5 h-5" />
            </div>
            {trend && (
                <span className={`text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
                    {trend > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(trend)}%
                </span>
            )}
        </div>
        <p className="text-2xl font-black text-slate-800 mb-0.5">{value}</p>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{title}</p>
        {subtitle && <p className="text-[11px] text-slate-400 mt-2">{subtitle}</p>}
    </motion.div>
);

const TxRow = ({ title, date, amount, type }) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
        <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${type === 'credit' ? 'bg-emerald-50' : 'bg-slate-100'}`}>
                {type === 'credit' ? <ArrowDownRight className="w-4 h-4 text-emerald-500" /> : <ArrowUpRight className="w-4 h-4 text-slate-400" />}
            </div>
            <div>
                <p className="text-sm font-semibold text-slate-700">{title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{date}</p>
            </div>
        </div>
        <span className={`text-sm font-bold ${type === 'credit' ? 'text-emerald-600' : 'text-slate-500'}`}>
            {type === 'credit' ? '+' : '-'}₹{amount}
        </span>
    </div>
);

const Dashboard = () => {
    const { currentUser } = useAuth();
    const [loading, setLoading] = useState(true);
    const [payoutState, setPayoutState] = useState({ isProcessing: false, success: false, amount: 0, transactionId: null });

    useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t); }, []);

    const earningsData = {
        labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
        datasets: [{ data: [200, 450, 300, 700, 400, 850, 600], borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.08)', tension: 0.4, fill: true, pointRadius: 0 }]
    };
    const chartOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { display: false }, x: { display: false } } };

    const handleInstantClaim = async () => {
        setPayoutState({ isProcessing: true, success: false, amount: 0, transactionId: null });
        try {
            const amount = 350;
            const receiptId = `rcpt_${Date.now()}`;
            const res = await simulateRazorpayPayout(amount, receiptId);
            if (res.success) {
                const phone = currentUser?.profileData?.phone || '+919999999999';
                await sendSMSAlert(phone, `Mēxlife: ₹${amount} claim successful`);
                setPayoutState({ isProcessing: false, success: true, amount, transactionId: res.transactionId });
                setTimeout(() => setPayoutState(p => ({ ...p, success: false })), 5000);
            }
        } catch (e) {
            console.error(e);
            setPayoutState({ isProcessing: false, success: false, amount: 0, transactionId: null });
        }
    };

    return (
        <div className="max-w-[1400px] mx-auto p-6 pb-16">
            {/* Page Header */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800">Good morning, <span className="text-primary">{currentUser?.profileData?.name || currentUser?.displayName || 'Rider'}</span> 👋</h1>
                    <p className="text-sm text-slate-400 mt-1">Here's your financial overview for today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-semibold border border-emerald-100">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        APIs Live
                    </div>
                    <motion.button onClick={handleInstantClaim} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="btn-primary text-sm px-5 py-2.5 flex items-center gap-2">
                        {payoutState.isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Zap className="w-4 h-4" /> Test Claim</>}
                    </motion.button>
                </div>
            </motion.div>

            {/* Success Banner */}
            <AnimatePresence>
                {payoutState.success && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-bold text-emerald-800">₹{payoutState.amount} Payout Successful</p>
                            <p className="text-xs text-emerald-600 mt-0.5">Txn: {payoutState.transactionId} • SMS sent via Twilio</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Prototype Banner */}
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="mb-8 p-4 bg-slate-900 rounded-2xl text-white flex items-center justify-between gap-4 overflow-hidden relative border border-slate-800 shadow-2xl">
                <div className="absolute right-0 bottom-0 opacity-10"><Shield className="w-32 h-32 rotate-12" /></div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><AlertCircle className="w-5 h-5 text-orange-400" /></div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-widest text-orange-400">Prototype Phase 1</p>
                        <p className="text-[11px] text-slate-400 font-medium max-w-lg mt-0.5">Operating with simulated risk vectors. Real-time data sync scheduled for Phase 2.</p>
                    </div>
                </div>
                <div className="hidden md:block">
                    <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors tracking-widest">Phase 2 Roadmap</button>
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {!loading && (
                    <motion.div key="dashboard" variants={stagger} initial="hidden" animate="show" className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
                        {/* Main Column */}
                        <div className="flex flex-col gap-6">
                            {/* Stat Cards */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <StatCard title="Total Claims" value="₹3,450" subtitle="Paid to wallet" icon={IndianRupee} accent="bg-emerald-50 text-emerald-600" trend={12} />
                                <StatCard title="Approved" value="14" subtitle="Lifetime" icon={TrendingUp} accent="bg-orange-50 text-primary" trend={24} />
                                <StatCard title="Cover Level" value="Standard" subtitle="AI Reviewed" icon={Umbrella} accent="bg-blue-50 text-blue-600" />
                                <StatCard title="API Latency" value="14ms" subtitle="Optimized" icon={Activity} accent="bg-slate-100 text-slate-500" trend={-5} />
                            </div>

                            {/* Chart Card */}
                            <motion.div variants={fadeUp} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <h2 className="text-base font-black text-slate-800">Income Protection History</h2>
                                        <p className="text-xs text-slate-400 mt-0.5">Automated compensation over time</p>
                                    </div>
                                    <div className="flex gap-1.5">
                                        {['1W', '1M', '3M', '1Y'].map(t => (
                                            <button key={t} className={`px-3 py-1.5 rounded-lg text-xs font-bold ${t === '1M' ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>{t}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-baseline gap-3 mb-6">
                                    <span className="text-4xl font-black text-slate-800">₹3,450</span>
                                    <span className="text-sm font-semibold text-emerald-500">+12.5% this month</span>
                                </div>
                                <div className="h-48">
                                    <Line data={earningsData} options={chartOpts} />
                                </div>
                            </motion.div>

                            {/* Bottom row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <motion.div variants={fadeUp} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="font-black text-slate-800">Recent Activity</h3>
                                        <button className="text-xs font-bold text-primary hover:text-orange-600">View all</button>
                                    </div>
                                    {payoutState.success && <TxRow title="Simulated Claim" date="Just now" amount={payoutState.amount} type="credit" />}
                                    <TxRow title="Rain Delay Payout" date="Mar 18, 4:32 PM" amount="150" type="credit" />
                                    <TxRow title="Weekly Premium" date="Mar 17, 8:00 AM" amount="50" type="debit" />
                                    <TxRow title="AQI Danger Payout" date="Mar 14, 2:15 PM" amount="200" type="credit" />
                                    <TxRow title="Traffic Gridlock Comp" date="Mar 12, 6:45 PM" amount="150" type="credit" />
                                </motion.div>

                                <motion.div variants={fadeUp} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                    <h3 className="font-black text-slate-800 mb-1">GigWorker Score</h3>
                                    <p className="text-xs text-slate-400 mb-5">Impacts AI premium calculations</p>
                                    <div className="flex items-center gap-6">
                                        <div className="relative w-28 h-28 flex items-center justify-center">
                                            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                                <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="10" fill="none" />
                                                <motion.circle initial={{ strokeDasharray: '0,300' }} animate={{ strokeDasharray: '213,300' }} transition={{ duration: 1.5, ease: 'easeOut' }} cx="50" cy="50" r="40" stroke="#1e3a8a" strokeWidth="10" fill="none" strokeLinecap="round" />
                                            </svg>
                                            <div className="absolute flex flex-col items-center">
                                                <span className="text-2xl font-black text-slate-800">85</span>
                                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Score</span>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">On-Time</p>
                                                <p className="text-sm font-black text-emerald-600">92%</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cancellations</p>
                                                <p className="text-sm font-black text-slate-700">1.2%</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="flex flex-col gap-4">
                            <motion.div variants={fadeUp} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                                <div className="h-1.5 w-full bg-primary"></div>
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                                                <User className="w-5 h-5 text-slate-400" />
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800 text-sm">{currentUser?.profileData?.name || 'User'}</p>
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">#{currentUser?.uid?.substring(0, 6)?.toUpperCase() || 'MX-5892'}</p>
                                            </div>
                                        </div>
                                        <button className="p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                            <Settings className="w-4 h-4 text-slate-400" />
                                        </button>
                                    </div>
                                    <div className="space-y-2.5">
                                        {[
                                            { label: 'Tier', value: 'Elite Partner' },
                                            { label: 'Zone', value: currentUser?.profileData?.city || 'Bangalore' },
                                            { label: 'Platform', value: currentUser?.profileData?.platform || 'Swiggy' },
                                        ].map(r => (
                                            <div key={r.label} className="flex justify-between items-center text-sm py-2 border-b border-slate-50 last:border-0">
                                                <span className="text-slate-400 font-medium">{r.label}</span>
                                                <span className="font-bold text-slate-700">{r.value}</span>
                                            </div>
                                        ))}
                                        <div className="flex justify-between items-center text-sm pt-1">
                                            <span className="text-slate-400 font-medium">Status</span>
                                            <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Active
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUp} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                                <h3 className="font-black text-slate-800 mb-4">Quick Actions</h3>
                                <div className="grid grid-cols-3 gap-3 mb-5">
                                    {[
                                        { icon: FileText, label: 'File Claim', color: 'text-blue-600 bg-blue-50' },
                                        { icon: Plus, label: 'Top Up', color: 'text-emerald-600 bg-emerald-50' },
                                        { icon: Phone, label: 'Support', color: 'text-rose-500 bg-rose-50' },
                                    ].map(a => (
                                        <motion.button key={a.label} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} className="flex flex-col items-center gap-2">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${a.color}`}>
                                                <a.icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{a.label}</span>
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div variants={fadeUp} className="bg-slate-900 rounded-2xl p-6 text-white overflow-hidden relative">
                                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full"></div>
                                <Shield className="w-7 h-7 text-orange-400 mb-3 relative z-10" />
                                <h4 className="font-black text-base mb-1 relative z-10">Upgrade to Premium</h4>
                                <p className="text-slate-400 text-xs leading-relaxed mb-4 relative z-10">Get 100% equipment damage coverage and priority payouts.</p>
                                <button className="w-full py-2.5 bg-white text-slate-900 text-sm font-black rounded-xl hover:bg-slate-100 transition-colors relative z-10">Explore Plans</button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default Dashboard;
