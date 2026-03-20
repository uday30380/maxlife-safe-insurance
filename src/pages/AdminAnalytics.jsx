import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Shield, AlertTriangle, Activity, Settings, BellRing, Map, TrendingUp } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 26 } } };

const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <motion.div variants={item} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
            {change && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">{change}</span>}
        </div>
        <p className="text-2xl font-black text-slate-800 mb-0.5">{value}</p>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{title}</p>
    </motion.div>
);

const AdminAnalytics = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ workers: 12450, policies: 8920, claims: 142, fraud: '0.0%' });

    useEffect(() => {
        const fetch = async () => {
            try {
                const snap = await getDocs(collection(db, 'users'));
                if (snap.size > 0) setStats(p => ({ ...p, workers: snap.size + 12000, policies: snap.size + 8000 }));
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetch();
    }, []);

    const disruptionData = {
        labels: ['Bangalore Central', 'Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout'],
        datasets: [
            { label: 'Weather', data: [120, 85, 90, 45, 110], backgroundColor: '#1e3a8a', borderRadius: 4, stack: 'S0' },
            { label: 'Traffic', data: [45, 130, 60, 95, 80], backgroundColor: '#f97316', borderRadius: 4, stack: 'S0' },
        ]
    };

    const payoutData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{ label: 'Payouts (₹)', data: [1200, 2500, 1800, 5000, 2100, 4200, 1300], borderColor: '#f97316', backgroundColor: 'rgba(249,115,22,0.08)', fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: '#fff', pointBorderColor: '#f97316', pointBorderWidth: 2 }]
    };

    const chartOpts = {
        responsive: true, maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top', align: 'end', labels: { color: '#94a3b8', usePointStyle: true, boxWidth: 6, font: { weight: '600', size: 11 } } },
            tooltip: { backgroundColor: '#1e293b', titleColor: '#fff', bodyColor: '#cbd5e1', padding: 12, cornerRadius: 8 }
        },
        scales: {
            y: { grid: { color: '#f8fafc' }, ticks: { color: '#cbd5e1', font: { size: 11 } }, border: { display: false } },
            x: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 11 } }, border: { display: false } }
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-6 pb-16">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800">Admin <span className="text-primary">Command</span></h1>
                    <p className="text-sm text-slate-400 mt-1">Platform-wide risk exposure and automated payout analytics.</p>
                </div>
                <div className="flex items-center gap-2 bg-rose-50 text-rose-600 border border-rose-100 px-4 py-2 rounded-xl text-sm font-bold">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                    Live Demo
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div key="loader" className="h-48 flex flex-col items-center justify-center gap-3">
                        <div className="w-10 h-10 border-4 border-slate-100 border-t-secondary rounded-full animate-spin"></div>
                        <p className="text-sm text-slate-400 animate-pulse">Initializing command center...</p>
                    </motion.div>
                ) : (
                    <motion.div key="content" variants={stagger} initial="hidden" animate="show" className="space-y-6">
                        {/* Stats */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <StatCard title="Network Workers" value={stats.workers.toLocaleString()} icon={Users} color="bg-secondary/10 text-secondary" change="+8.2%" />
                            <StatCard title="Active Policies" value={stats.policies.toLocaleString()} icon={Shield} color="bg-emerald-50 text-emerald-600" change="+3.1%" />
                            <StatCard title="Claims (24h)" value={stats.claims} icon={AlertTriangle} color="bg-rose-50 text-rose-500" />
                            <StatCard title="Fraud Prevented" value={stats.fraud} icon={Activity} color="bg-blue-50 text-blue-600" />
                        </div>

                        {/* Charts Row */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Bar Chart */}
                            <motion.div variants={item} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 col-span-2">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                        <TrendingUp className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-slate-800 text-sm">Disruption Frequency by Zone</h3>
                                        <p className="text-xs text-slate-400">Stacked weather + traffic triggers</p>
                                    </div>
                                </div>
                                <div className="h-64">
                                    <Bar data={disruptionData} options={{ ...chartOpts, scales: { x: { stacked: true, grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 10 } }, border: { display: false } }, y: { stacked: true, grid: { color: '#f8fafc' }, ticks: { color: '#cbd5e1', font: { size: 11 } }, border: { display: false } } } }} />
                                </div>
                            </motion.div>

                            {/* Payout Card */}
                            <motion.div variants={item} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-black text-slate-800 text-sm">Weekly Payouts</h3>
                                    <div className="w-8 h-8 bg-orange-50 text-primary rounded-lg flex items-center justify-center">
                                        <BellRing className="w-4 h-4" />
                                    </div>
                                </div>
                                <p className="text-3xl font-black text-slate-800 mt-1">₹18,100</p>
                                <p className="text-xs text-slate-400 mt-1 mb-4 leading-relaxed">Total volume auto-disbursed this week.</p>
                                <div className="flex-1 min-h-[130px]">
                                    <Line data={payoutData} options={{ ...chartOpts, plugins: { legend: { display: false }, tooltip: chartOpts.plugins.tooltip } }} />
                                </div>
                            </motion.div>
                        </div>

                        {/* Heatmap */}
                        <motion.div variants={item} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                            <div className="flex justify-between items-center mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-orange-50 text-primary rounded-lg flex items-center justify-center">
                                        <Map className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="font-black text-slate-800 text-sm">Risk Heatmap Override</h3>
                                        <p className="text-xs text-slate-400">Live disruption zones — Bangalore</p>
                                    </div>
                                </div>
                                <button className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors">Configure</button>
                            </div>
                            <div className="w-full h-80 rounded-xl overflow-hidden relative group border border-slate-100">
                                <div className="absolute inset-0 bg-slate-100 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Bangalore&zoom=11&size=1000x450&maptype=roadmap')] bg-cover bg-center sepia-[0.15]"></div>
                                <div className="absolute top-[30%] left-[45%] w-56 h-56 bg-rose-500 rounded-full opacity-15 blur-2xl animate-pulse"></div>
                                <div className="absolute top-[50%] right-[25%] w-40 h-40 bg-orange-400 rounded-full opacity-15 blur-xl animate-pulse delay-700"></div>
                                <div className="absolute top-[30%] left-[45%] w-3 h-3 bg-rose-600 rounded-full border-2 border-white shadow-lg"></div>
                                <div className="absolute top-[30%] left-[45%] w-3 h-3 bg-rose-400 rounded-full animate-ping opacity-75"></div>
                                <div className="absolute top-[50%] right-[25%] w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white shadow-lg"></div>
                                <div className="absolute top-[50%] right-[25%] w-2.5 h-2.5 bg-orange-400 rounded-full animate-ping opacity-75"></div>
                                <div className="absolute inset-0 bg-white/0 hover:bg-white/20 transition-all flex items-center justify-center opacity-0 hover:opacity-100 duration-300">
                                    <button className="btn-primary flex items-center gap-2 text-sm px-6 py-3 shadow-xl">
                                        <Settings className="w-4 h-4" /> Force Trigger Zone Payout
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default AdminAnalytics;
