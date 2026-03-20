import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, CloudRain, Wind, ShieldAlert, ChevronRight, Zap, Target, Thermometer, Gauge, RefreshCw } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useAuth } from '../context/AuthContext';
import { fetchWeatherRisk, fetchAQIRisk, analyzeRiskWithAI } from '../services/apiServices';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';

ChartJS.register(ArcElement, Tooltip, Legend);

const MetricCard = ({ title, value, icon: Icon, color, badge, delay }) => (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
        className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
            {badge && <span className="text-[10px] font-black bg-slate-50 text-slate-500 px-2 py-1 rounded-lg uppercase tracking-widest border border-slate-100">{badge}</span>}
        </div>
        <p className="text-2xl font-black text-slate-800 mb-0.5">{value}</p>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{title}</p>
    </motion.div>
);

const Bar = ({ label, pct, color }) => (
    <div>
        <div className="flex justify-between mb-1.5">
            <span className="text-xs font-semibold text-slate-600">{label}</span>
            <span className="text-xs font-bold text-slate-400">{pct}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2, ease: 'easeOut' }} className={`h-full rounded-full ${color}`} />
        </div>
    </div>
);

const RiskAssessment = () => {
    const { currentUser } = useAuth();
    const city = currentUser?.profileData?.city || 'Bangalore';
    const state = 'Karnataka';
    const [loading, setLoading] = useState(true);
    const [riskData, setRiskData] = useState({ weather: null, aqi: null, aiAnalysis: null, aiScore: 72 });

    const fetchAll = useCallback(async () => {
        setLoading(true);
        try {
            const [weatherData, aqiData, aiData] = await Promise.all([
                fetchWeatherRisk(city),
                fetchAQIRisk(city, state),
                analyzeRiskWithAI(currentUser?.profileData || {}, { city, state })
            ]);
            let score = 50;
            if (weatherData.riskLevel === 'High') score += 25;
            if (aqiData.riskLevel === 'Poor') score += 15;
            const aiScore = Math.min(score, 100);
            setRiskData({ weather: weatherData, aqi: aqiData, aiAnalysis: aiData, aiScore });
            if (currentUser?.uid && aiData) {
                await addDoc(collection(db, 'risk_assessments'), {
                    userId: currentUser.uid, city, state,
                    weatherLevel: weatherData?.riskLevel || 'Unknown',
                    aqiLevel: aqiData?.riskLevel || 'Unknown',
                    aiScore, aiPrediction: aiData.riskPrediction || null,
                    recordedAt: serverTimestamp()
                });
            }
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    }, [city, currentUser, state]);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    const weatherScore = riskData.weather?.riskLevel === 'High' ? 40 : 12;
    const aqiScore = riskData.aqi?.riskLevel === 'Poor' ? 30 : 10;

    const chartData = {
        labels: ['Weather', 'Traffic', 'Pollution', 'Safe'],
        datasets: [{ data: [weatherScore, 15, aqiScore, 100 - weatherScore - 15 - aqiScore], backgroundColor: ['#1e3a8a', '#f59e0b', '#f97316', '#10b981'], borderWidth: 0, hoverOffset: 8 }]
    };
    const chartOpts = { cutout: '76%', plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1e293b', cornerRadius: 8, padding: 10 } }, animation: { duration: 1800 } };

    const scoreColor = riskData.aiScore > 70 ? 'text-rose-600' : riskData.aiScore > 45 ? 'text-amber-500' : 'text-emerald-600';
    const scoreLabel = riskData.aiScore > 70 ? 'High Risk' : riskData.aiScore > 45 ? 'Moderate' : 'Low Risk';

    return (
        <div className="max-w-7xl mx-auto p-6 pb-16">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-800">Risk <span className="text-primary">Analysis</span></h1>
                    <p className="text-sm text-slate-400 mt-1">Live intelligence for {city} — synced from OpenWeather, IQAir & OpenAI.</p>
                </div>
                <motion.button onClick={fetchAll} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50">
                    <RefreshCw className="w-4 h-4" /> Refresh
                </motion.button>
            </motion.div>

            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-64 flex flex-col items-center justify-center gap-4">
                        <div className="w-12 h-12 border-4 border-slate-100 border-t-primary rounded-full animate-spin"></div>
                        <p className="text-sm font-semibold text-slate-400 animate-pulse">Querying APIs...</p>
                    </motion.div>
                ) : (
                    <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        {/* Metric Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <MetricCard title="Risk Score" value={`${riskData.aiScore}%`} icon={Activity} color={riskData.aiScore > 70 ? 'bg-rose-50 text-rose-500' : 'bg-amber-50 text-amber-500'} badge={scoreLabel} delay={0.05} />
                            <MetricCard title="Weather" value={riskData.weather?.riskLevel || 'Low'} icon={CloudRain} color={riskData.weather?.riskLevel === 'High' ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-blue-600'} badge="Live" delay={0.1} />
                            <MetricCard title="Air Quality" value={riskData.aqi?.riskLevel || 'Good'} icon={Wind} color={riskData.aqi?.riskLevel === 'Poor' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-600'} badge={`AQI ${riskData.aqi?.aqi ?? '--'}`} delay={0.15} />
                            <MetricCard title="Traffic Delay" value="Low" icon={Gauge} color="bg-emerald-50 text-emerald-600" badge="Nominal" delay={0.2} />
                        </div>

                        {/* Main Analysis Panel */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Risk Chart */}
                            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 }}
                                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col items-center">
                                <div className="w-full flex justify-between items-center mb-5">
                                    <h3 className="font-black text-slate-800">Risk Matrix</h3>
                                    <Target className="w-4 h-4 text-slate-300" />
                                </div>
                                <div className="relative w-44 h-44 mb-5">
                                    <Doughnut data={chartData} options={chartOpts} />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className={`text-4xl font-black ${scoreColor}`}>{riskData.aiScore}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">%</span>
                                    </div>
                                </div>
                                <div className="w-full space-y-2">
                                    {chartData.labels.map((l, i) => (
                                        <div key={l} className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: chartData.datasets[0].backgroundColor[i] }}></div>
                                                <span className="text-slate-600 font-medium">{l}</span>
                                            </div>
                                            <span className="font-bold text-slate-400">{chartData.datasets[0].data[i]}%</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Intelligence Feed + Forecast */}
                            <div className="col-span-2 flex flex-col gap-4">
                                <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
                                    className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                                            <ShieldAlert className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-800">Live Intelligence</h3>
                                            <p className="text-xs text-slate-400">OpenAI-powered predictions</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className={`border rounded-xl p-4 ${riskData.weather?.riskLevel === 'High' ? 'border-rose-200 bg-rose-50' : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'} transition-colors`}>
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center"><CloudRain className="w-4 h-4" /></div>
                                                {riskData.weather?.payoutTriggered && <span className="text-[9px] font-black text-rose-600 bg-rose-100 px-2 py-1 rounded-md uppercase">Payout Triggered</span>}
                                            </div>
                                            <h4 className="font-bold text-slate-800 text-sm mb-1">{riskData.weather?.condition || 'Weather Checked'}</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed">{riskData.weather?.description} in {city}. Temp: {riskData.weather?.temp}°C</p>
                                        </div>
                                        <div className={`border rounded-xl p-4 ${riskData.aqi?.riskLevel === 'Poor' ? 'border-rose-200 bg-rose-50' : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'} transition-colors`}>
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="w-8 h-8 bg-orange-50 text-orange-500 rounded-lg flex items-center justify-center"><Wind className="w-4 h-4" /></div>
                                                <span className="text-[9px] font-black text-orange-600 bg-orange-50 px-2 py-1 rounded-md uppercase border border-orange-100">AQI: {riskData.aqi?.aqi}</span>
                                            </div>
                                            <h4 className="font-bold text-slate-800 text-sm mb-1">Air: {riskData.aqi?.riskLevel}</h4>
                                            <p className="text-xs text-slate-500 leading-relaxed">IQAir sensors: {riskData.aqi?.riskLevel} particulates detected.</p>
                                            {riskData.aiAnalysis && <p className="text-xs font-bold text-primary mt-2">AI: {riskData.aiAnalysis.riskPrediction}</p>}
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                                    className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Probability Breakdown</h4>
                                            <Bar label="Rain Probability" pct={weatherScore * 2} color="bg-blue-400" />
                                            <Bar label="Traffic Density" pct={45} color="bg-emerald-400" />
                                            <Bar label="AQI Overload" pct={aqiScore} color="bg-orange-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">5-Day Forecast</h4>
                                            <div className="flex gap-2 overflow-x-auto pb-1">
                                                {[
                                                    { day: 'MON', icon: CloudRain, temp: '24', risk: 'High' },
                                                    { day: 'TUE', icon: CloudRain, temp: '23', risk: 'Med' },
                                                    { day: 'WED', icon: Thermometer, temp: '28', risk: 'Low' },
                                                    { day: 'THU', icon: Wind, temp: '27', risk: 'Med' },
                                                    { day: 'FRI', icon: Activity, temp: '29', risk: 'Low' },
                                                ].map(d => (
                                                    <div key={d.day} className="flex flex-col items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0 min-w-[52px]">
                                                        <span className="text-[9px] font-bold text-slate-400 mb-2">{d.day}</span>
                                                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center mb-2 ${d.risk === 'High' ? 'bg-rose-50 text-rose-500' : d.risk === 'Med' ? 'bg-amber-50 text-amber-500' : 'bg-emerald-50 text-emerald-500'}`}>
                                                            <d.icon className="w-3.5 h-3.5" />
                                                        </div>
                                                        <span className="text-xs font-black text-slate-700">{d.temp}°</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                                className="btn-primary flex items-center gap-2 px-7 py-3 rounded-xl shadow-lg shadow-orange-500/20"
                                onClick={() => window.location.href = '/plans'}>
                                View Protection Plans <ChevronRight className="w-4 h-4" />
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
export default RiskAssessment;
