import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, CheckCircle2, ChevronRight, Star, AlertCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { useAuth } from '../context/AuthContext';

const PlanCard = ({ title, prefix, price, coverage, features, missing, recommended, delay, isAnnual, onSelect }) => (
    <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -6 }}
        transition={{ duration: 0.4, delay }}
        className={`relative bg-white rounded-2xl flex flex-col border transition-all ${recommended ? 'border-primary shadow-xl shadow-orange-500/10' : 'border-slate-100 shadow-sm hover:shadow-md'}`}
    >
        {recommended && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black py-1 px-4 rounded-full flex items-center gap-1.5 shadow-md">
                <Star className="w-3 h-3 fill-white" /> AI RECOMMENDED
            </div>
        )}
        <div className={`h-1.5 w-full rounded-t-2xl ${recommended ? 'bg-primary' : 'bg-slate-100'}`}></div>
        <div className="p-7 flex flex-col flex-1">
            <div className="flex items-start justify-between mb-2">
                <div>
                    <h3 className="text-xl font-black text-slate-800">{title}</h3>
                    <p className="text-sm text-slate-400 mt-0.5">{prefix}</p>
                </div>
                <div className={`p-2 rounded-xl ${recommended ? 'bg-orange-50 text-primary' : 'bg-slate-50 text-slate-400'}`}>
                    {recommended ? <Zap className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                </div>
            </div>

            <div className="my-5 border-t border-slate-50 pt-5">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-slate-800">₹{isAnnual ? price * 48 : price}</span>
                    <span className="text-slate-400 font-medium text-sm">/{isAnnual ? 'yr' : 'week'}</span>
                </div>
                <div className="mt-3 flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5">
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-widest">Max Coverage</span>
                    <span className="text-base font-black text-emerald-600">₹{isAnnual ? coverage * 48 : coverage}</span>
                </div>
            </div>

            <ul className="space-y-2.5 flex-1 mb-6">
                {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {f}
                    </li>
                ))}
                {missing?.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 font-medium">
                        <XCircle className="w-4 h-4 text-slate-200 shrink-0 mt-0.5" /> <span className="line-through">{f}</span>
                    </li>
                ))}
            </ul>

            <motion.button whileTap={{ scale: 0.97 }} onClick={() => onSelect(title, isAnnual ? price * 48 : price, isAnnual ? coverage * 48 : coverage, isAnnual ? 'Annually' : 'Weekly')}
                className={`w-full py-3 rounded-xl font-black text-sm uppercase tracking-wider transition-all ${recommended ? 'bg-primary text-white hover:bg-orange-600 shadow-lg shadow-orange-500/20' : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'}`}>
                Select {title}
            </motion.button>
        </div>
    </motion.div>
);

const InsurancePlans = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [isAnnual, setIsAnnual] = useState(false);

    const onSelect = async (planTitle, price, coverage, term) => {
        if (!currentUser?.uid) { alert("Please log in."); return; }
        try {
            await addDoc(collection(db, 'policies'), {
                userId: currentUser.uid, planName: planTitle, term, premium: price,
                maxCoverage: coverage, status: 'Active', purchasedAt: serverTimestamp()
            });
            alert(`${planTitle} (${term}) plan activated!`);
            navigate('/dashboard');
        } catch (e) {
            console.error(e);
            alert("Failed. Try again.");
        }
    };

    const plans = [
        { title: 'Basic', prefix: 'Essential fair weather safety.', price: 20, coverage: 400, features: ['Heavy Rain Coverage', 'Accidental Income Loss'], missing: ['Pollution Danger Pay', 'Traffic Delay Comp'], recommended: false },
        { title: 'Standard', prefix: 'Daily rider core protection.', price: 30, coverage: 700, features: ['Heavy Rain Coverage', 'Pollution Danger Pay', 'Accidental Income Loss', 'Minor Traffic Delay Comp'], missing: ['Equipment Damage'], recommended: true },
        { title: 'Premium', prefix: 'Complete peace of mind.', price: 50, coverage: 1200, features: ['All Standard Features', 'Equipment Damage Cover', 'Instant API Payouts', 'Major Disruption Comp'], missing: [], recommended: false },
    ];

    return (
        <div className="max-w-5xl mx-auto p-6 pb-16">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
                <h1 className="text-3xl font-black text-slate-800 mb-2">Choose Your <span className="text-primary">Protection</span></h1>
                <p className="text-slate-400 text-sm max-w-lg mx-auto">Plans are dynamically priced based on your AI Risk Score of 72%.</p>

                <div className="mt-6 inline-flex items-center bg-slate-100 p-1 rounded-full relative border border-slate-200">
                    <motion.div
                        className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-sm"
                        animate={{ left: isAnnual ? 'calc(50% + 4px)' : '4px' }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                    {['Weekly', 'Annually'].map(t => (
                        <button key={t} onClick={() => setIsAnnual(t === 'Annually')} className={`relative z-10 px-6 py-2 text-sm font-bold rounded-full transition-colors ${(t === 'Annually') === isAnnual ? 'text-slate-800' : 'text-slate-400'}`}>
                            {t} {t === 'Annually' && <span className="ml-1 text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-black">-20%</span>}
                        </button>
                    ))}
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="wait">
                    {plans.map((p, i) => <PlanCard key={p.title + isAnnual} {...p} delay={i * 0.08} isAnnual={isAnnual} onSelect={onSelect} />)}
                </AnimatePresence>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} onClick={() => navigate('/risk')}
                className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-5 cursor-pointer hover:bg-blue-100 transition-colors max-w-3xl mx-auto">
                <div className="bg-white p-3 rounded-xl text-blue-600 border border-blue-100 shadow-sm shrink-0">
                    <AlertCircle className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h4 className="font-black text-slate-800 mb-0.5">How is my premium calculated?</h4>
                    <p className="text-slate-500 text-sm">Mexlife analyzes live weather & AQI data to determine your risk zone multiplier.</p>
                </div>
                <span className="flex items-center gap-1 text-blue-600 font-bold text-sm whitespace-nowrap">View Risk <ChevronRight className="w-4 h-4" /></span>
            </motion.div>
        </div>
    );
};
export default InsurancePlans;
