import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileWarning, CloudRain, BellRing, CheckCircle, Clock, UploadCloud, FileText, ChevronRight, Activity, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchWeatherRisk, fetchAQIRisk } from '../services/apiServices';
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';

const ClaimRow = ({ id, event, date, payout, status, delay }) => (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${status === 'Paid' ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                    {status === 'Paid' ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{id}</p>
                    <h4 className="font-bold text-slate-800 text-sm">{event}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{date} · Automated AI Trigger</p>
                </div>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 pl-14 sm:pl-0">
                <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Payout</p>
                    <p className={`font-black text-lg ${status === 'Paid' ? 'text-emerald-600' : 'text-slate-600'}`}>₹{payout}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'} flex items-center gap-1.5`}>
                    {status === 'Processing' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>}
                    {status}
                </span>
            </div>
        </div>
        {status === 'Processing' && (
            <div className="mt-4 pt-4 border-t border-slate-50">
                <div className="flex justify-between text-[10px] font-bold mb-2">
                    <span className="text-emerald-600">Logged</span>
                    <span className="text-amber-500">AI Validating</span>
                    <span className="text-slate-300">Transfer</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: '33%' }} animate={{ width: '66%' }} transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }} className="h-full bg-amber-400 rounded-full" />
                </div>
            </div>
        )}
    </motion.div>
);

const ClaimsAndAlerts = () => {
    const { currentUser } = useAuth();
    const city = currentUser?.profileData?.city || 'Bangalore';
    const state = 'Karnataka';
    const [isUploading, setIsUploading] = useState(false);
    const [liveAlerts, setLiveAlerts] = useState([]);
    const [pastClaims, setPastClaims] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            try {
                const [weather, aqi] = await Promise.all([fetchWeatherRisk(city), fetchAQIRisk(city, state)]);
                const alerts = [];
                if (weather?.riskLevel === 'High') alerts.push({ title: 'Torrential Rain Detected', zone: city, impact: 'Severe Delivery Disruption', type: 'Weather' });
                if (aqi?.riskLevel === 'Poor') alerts.push({ title: 'AQI Crossover Alert', zone: city, impact: 'Reduced Rider Visibility', type: 'AirQuality' });
                setLiveAlerts(alerts);
                if (currentUser?.uid) {
                    const q = query(collection(db, 'claims'), where('userId', '==', currentUser.uid), orderBy('createdAt', 'desc'));
                    const snap = await getDocs(q);
                    setPastClaims(snap.docs.map(d => ({ id: d.id, ...d.data() })));
                }
            } catch (e) { console.error(e); }
        };
        fetch();
    }, [city, currentUser]);

    const handleUpload = async () => {
        if (!currentUser?.uid) return;
        setIsUploading(true);
        try {
            await new Promise(r => setTimeout(r, 1500));
            const claim = { userId: currentUser.uid, event: 'Manual Evidence Upload', date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), payout: 'Pending Review', status: 'Processing', createdAt: serverTimestamp() };
            const ref = await addDoc(collection(db, 'claims'), claim);
            setPastClaims(p => [{ id: ref.id, ...claim }, ...p]);
        } catch (e) { console.error(e); alert('Failed. Try again.'); }
        finally { setIsUploading(false); }
    };

    const displayClaims = pastClaims.length > 0 ? pastClaims : [
        { id: 'CLM-8924A', event: 'Heavy Rain Disruption', date: 'March 18, 2026', payout: '500', status: 'Paid' },
        { id: 'CLM-8891B', event: 'Severe AQI Spike', date: 'March 10, 2026', payout: '200', status: 'Paid' },
        { id: 'CLM-9012X', event: 'Traffic Gridlock (Zone)', date: 'Today, 4:30 PM', payout: '350', status: 'Processing' },
    ];

    return (
        <div className="max-w-7xl mx-auto p-6 pb-16">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-2xl font-black text-slate-800">Claims & <span className="text-primary">Alerts</span></h1>
                <p className="text-sm text-slate-400 mt-1">AI-verified disruptions and automated payouts for {city}.</p>
            </motion.div>

            <div className="flex flex-col xl:flex-row gap-6">
                {/* Claims List */}
                <div className="flex-1 space-y-4">
                    <h2 className="text-sm font-black text-slate-500 uppercase tracking-widest">Claim History</h2>
                    {displayClaims.map((c, i) => (
                        <ClaimRow key={c.id} id={`CLM-${c.id.substring ? c.id.substring(0, 5).toUpperCase() : c.id}`} event={c.event} date={c.date} payout={c.payout} status={c.status} delay={i * 0.07} />
                    ))}
                </div>

                {/* Sidebar */}
                <div className="w-full xl:w-[400px] flex flex-col gap-4">
                    {/* Alerts Panel */}
                    <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-50 mb-4">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <BellRing className="w-5 h-5 text-slate-700" />
                                    {liveAlerts.length > 0 && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>}
                                </div>
                                <h3 className="font-black text-slate-800">Live Alerts</h3>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-xl ${liveAlerts.length > 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                {liveAlerts.length} Active
                            </span>
                        </div>
                        {liveAlerts.length > 0 ? (
                            <div className="space-y-3">
                                {liveAlerts.map((a, i) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                        className="border border-rose-100 bg-rose-50 rounded-xl p-4">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 bg-rose-100 text-rose-500 rounded-lg flex items-center justify-center shrink-0">
                                                {a.type === 'Weather' ? <CloudRain className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 text-sm mb-1">{a.title}</h4>
                                                <p className="text-xs text-slate-500">Zone: {a.zone}</p>
                                                <p className="text-xs text-rose-600 font-semibold mt-0.5">{a.impact}</p>
                                                <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                                                    <CheckCircle className="w-3 h-3" /> Policy Auto-Triggered
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-5">
                                <div className="w-10 h-10 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <p className="font-bold text-slate-700 text-sm">{city} Zone Clear</p>
                                <p className="text-xs text-slate-400 mt-1">No active weather or AQI disruptions.</p>
                            </div>
                        )}
                    </motion.div>

                    {/* Upload Evidence */}
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                        <h3 className="font-black text-slate-800 mb-1">Manual Evidence</h3>
                        <p className="text-xs text-slate-400 mb-4">Upload accident photos for manual review.</p>

                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-primary hover:bg-orange-50/30 transition-all cursor-pointer group mb-4">
                            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-sm transition-all">
                                <UploadCloud className="w-6 h-6 text-slate-400 group-hover:text-primary" />
                            </div>
                            <p className="text-sm font-bold text-slate-600">Drag & Drop files</p>
                            <p className="text-xs text-slate-400 mt-0.5">or click to browse</p>
                        </div>

                        <AnimatePresence>
                            {isUploading && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-3 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center"><FileText className="w-4 h-4 text-blue-500" /></div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-700">IMG_4920_damage.jpg</p>
                                            <p className="text-xs text-slate-400 mt-0.5">2.4 MB · Uploading...</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setIsUploading(false)} className="p-1 hover:bg-slate-200 rounded-lg"><X className="w-4 h-4 text-slate-400" /></button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button onClick={handleUpload} disabled={isUploading}
                            className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
                            {isUploading ? 'Uploading...' : 'Submit Evidence'}
                        </button>
                        <p className="text-center text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-3">Encrypted Transfer</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
export default ClaimsAndAlerts;
