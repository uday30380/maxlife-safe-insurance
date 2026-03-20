import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Clock, IndianRupee, MapPin, ArrowRight, Loader2, Phone, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebaseConfig';
import { doc, updateDoc } from 'firebase/firestore';

const Onboarding = () => {
    const { currentUser } = useAuth();
    const [formData, setFormData] = useState({ 
        avgIncome: currentUser?.profileData?.avgIncome || '700', 
        hoursWorked: currentUser?.profileData?.hoursWorked || '8', 
        deliveryZone: currentUser?.profileData?.deliveryZone || 'Bangalore Central',
        phone: currentUser?.profileData?.phone || '',
        platform: currentUser?.profileData?.platform || 'Swiggy'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const platforms = ['Swiggy', 'Zomato', 'Amazon', 'Flipkart', 'Zepto', 'Uber Eats', 'Porter'];

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleComplete = async (e) => {
        e.preventDefault();
        if (!currentUser) return;

        try {
            setLoading(true);
            const userRef = doc(db, 'users', currentUser.uid);
            await updateDoc(userRef, {
                avgIncome: formData.avgIncome,
                hoursWorked: formData.hoursWorked,
                deliveryZone: formData.deliveryZone,
                city: formData.deliveryZone,
                phone: formData.phone,
                platform: formData.platform,
                onboardingComplete: true
            });
            navigate('/dashboard');
        } catch (error) {
            console.error("Error updating profile: ", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl mx-auto h-full flex flex-col items-center justify-center p-4 relative">
            <div className="text-center mb-10 w-full relative z-10">
                <h1 className="text-4xl font-extrabold text-secondary mb-4">Complete Your <span className="text-primary">Work Profile</span></h1>
                <p className="text-slate-500 text-lg font-medium">We need a few more details to analyze your risk zones and calculate the perfect insurance plan.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full relative z-10">
                <div className="theme-card p-8 rounded-3xl w-full">
                    <form onSubmit={handleComplete} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Average Daily Income (₹)</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><IndianRupee className="h-5 w-5 text-emerald-500" /></div>
                                <input type="number" name="avgIncome" value={formData.avgIncome} onChange={handleChange} required placeholder="700"
                                    className="block w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-bold focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-lg" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Hours Worked Per Day</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Clock className="h-5 w-5 text-blue-500" /></div>
                                <input type="number" name="hoursWorked" value={formData.hoursWorked} onChange={handleChange} required placeholder="8"
                                    className="block w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-bold focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-lg" />
                            </div>
                        </div>

                        {!currentUser?.profileData?.phone && (
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-slate-700">Phone Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Phone className="h-5 w-5 text-indigo-500" /></div>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="Phone Number"
                                        className="block w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-bold focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-lg" />
                                </div>
                            </div>
                        )}

                        {!currentUser?.profileData?.platform && (
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-slate-700">Work Platform</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Briefcase className="h-5 w-5 text-emerald-500" /></div>
                                    <select name="platform" value={formData.platform} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-bold focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none text-lg">
                                        {platforms.map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Primary Delivery Zone</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><MapPin className="h-5 w-5 text-rose-500" /></div>
                                <select name="deliveryZone" value={formData.deliveryZone} onChange={handleChange} className="block w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-secondary font-bold focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none text-lg">
                                    <option value="Bangalore Central">Bangalore Central</option>
                                    <option value="Koramangala">Koramangala</option>
                                    <option value="Indiranagar">Indiranagar</option>
                                    <option value="Whitefield">Whitefield</option>
                                </select>
                            </div>
                        </div>

                        <motion.button disabled={loading} whileHover={loading ? {} : { scale: 1.02 }} whileTap={loading ? {} : { scale: 0.98 }} type="submit" className={`w-full btn-primary flex items-center justify-center gap-2 py-4 mt-8 text-lg font-bold rounded-xl ${loading ? 'opacity-80 cursor-not-allowed' : ''}`}>
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Analyze My Risk Profile <ArrowRight className="w-5 h-5" /></>}
                        </motion.button>
                    </form>
                </div>

                <div className="theme-card overflow-hidden relative border border-slate-100 group flex flex-col min-h-[400px]">
                    <div className="absolute inset-0 bg-white/90 z-10 flex flex-col items-center justify-center p-6 text-center backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-500">
                        <Map className="w-16 h-16 text-primary mb-4 group-hover:scale-110 transition-transform duration-500" />
                        <h3 className="text-xl font-extrabold text-secondary mb-2">Google Maps Integration</h3>
                        <p className="text-slate-500 text-sm font-medium">Awaiting dynamic map load for {formData.deliveryZone}. This area will display live traffic and weather overlays.</p>
                    </div>
                    {/* Static Light Map Background Placeholder */}
                    <div className="absolute inset-0 bg-[#e5e3df] opacity-80 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Bangalore&zoom=12&size=600x600&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x8ec3b9&style=feature:all|element:labels.text.stroke|color:0x1a3646&style=feature:all|element:labels.icon|visibility:off')] bg-cover bg-center filter contrast-125 sepia-[0.2]"></div>
                </div>
            </div>
        </motion.div>
    );
};
export default Onboarding;
