import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Zap, 
  Activity, 
  ChevronRight, 
  CheckCircle2, 
  Globe, 
  Lock, 
  Smartphone,
  ArrowRight,
  Star,
  Play,
  Menu,
  X,
  AlertCircle
} from 'lucide-react';

const LandingPage = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <div className="min-h-screen bg-[#fafafa] overflow-hidden font-sans selection:bg-orange-200">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-xl shadow-slate-900/10 group-hover:scale-105 transition-transform duration-500">
                            <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                        <div className="font-black text-xl sm:text-2xl tracking-tighter text-slate-900 flex items-center">
                            Mēx<span className="text-primary">life</span>
                            <span className="text-slate-400 font-bold text-[10px] uppercase ml-2 leading-tight border-l-2 border-slate-100 pl-2 tracking-widest hidden sm:block">Safe<br />Insurance</span>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-10">
                        {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <Link to="/login" className="text-sm font-bold text-slate-500 hover:text-slate-900 px-4 py-2 transition-colors lg:block hidden">
                            Sign In
                        </Link>
                        <Link to="/register" className="bg-slate-900 hover:bg-black text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black shadow-xl transition-all hover:-translate-y-0.5 active:scale-95">
                            Get Covered
                        </Link>
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-slate-900 bg-slate-50 rounded-xl"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
                        >
                            <div className="p-6 space-y-4">
                                {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
                                    <a 
                                        key={item} 
                                        href={`#${item.toLowerCase()}`} 
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block text-sm font-black text-slate-500 hover:text-primary uppercase tracking-widest"
                                    >
                                        {item}
                                    </a>
                                ))}
                                <div className="pt-4 border-t border-slate-50 flex flex-col gap-3">
                                    <Link to="/login" className="w-full py-4 text-center text-sm font-black text-slate-900 bg-slate-50 rounded-2xl">Sign In</Link>
                                    <Link to="/register" className="w-full py-4 text-center text-sm font-black text-white bg-primary rounded-2xl shadow-lg shadow-orange-500/20">Get Covered</Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Visual Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 5, 0],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-[10%] -right-[5%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-orange-100/40 to-rose-100/40 blur-[100px]"
                    />
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.1, 1],
                            x: [0, 20, 0],
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-[10%] -left-[5%] w-[40%] h-[40%] rounded-full bg-blue-100/30 blur-[80px]"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 text-slate-900 font-bold text-[10px] uppercase tracking-widest mb-8 shadow-sm"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                            Next-Gen Insurance for Gig Economy
                        </motion.div>
                        
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.95] mb-8 tracking-tighter"
                        >
                            Insurance that <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-primary">moves at your </span>
                            <span className="text-slate-900">pace.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg lg:text-xl text-slate-500 mb-10 font-medium leading-relaxed max-w-2xl px-4"
                        >
                            Mēxlife uses AI and real-time zone data to protect gig workers from localized disruptions. Instant payouts, zero paperwork, total peace of mind.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        >
                            <Link to="/register" className="group flex justify-center items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-2xl shadow-slate-900/20 transition-all hover:bg-black hover:-translate-y-1 active:scale-95">
                                Start Protection <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <button className="flex justify-center items-center gap-3 px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
                                <Play className="w-5 h-5 fill-slate-700" /> Watch Demo
                            </button>
                        </motion.div>

                        {/* Trusted By / Stats Row */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="mt-20 pt-10 border-t border-slate-100 w-full flex flex-wrap justify-center gap-10 lg:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                        >
                            <div className="flex items-center gap-2">
                                <Smartphone className="w-6 h-6" />
                                <span className="font-black text-lg tracking-tighter">SWIGGY</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Globe className="w-6 h-6" />
                                <span className="font-black text-lg tracking-tighter">ZOMATO</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Lock className="w-6 h-6" />
                                <span className="font-black text-lg tracking-tighter">UBER</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-6 h-6" />
                                <span className="font-black text-lg tracking-tighter">DUNZO</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Dynamic Features Grid */}
            <section id="features" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20 items-end mb-24">
                        <div className="flex-1">
                            <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4">Core Technology</h2>
                            <h3 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-6">
                                Why Mēxlife is the <br /> 
                                <span className="text-slate-400">new gold standard.</span>
                            </h3>
                        </div>
                        <p className="flex-1 text-lg text-slate-500 font-medium leading-relaxed border-l-4 border-slate-100 pl-8">
                            We've re-engineered insurance from the ground up for the decentralized workforce. Traditional insurers take weeks; we take seconds.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Shield,
                                title: "Adaptive Zone Risk",
                                desc: "Proprietary algorithms analyze hyper-local signals to adjust your coverage dynamically as you move.",
                                color: "slate"
                            },
                            {
                                icon: Zap,
                                title: "Smart Contracts",
                                desc: "No manual filings. Payouts are triggered by validated API signals from weather and traffic nodes.",
                                color: "primary"
                            },
                            {
                                icon: Activity,
                                title: "Predictive Analytics",
                                desc: "Receive alerts before disruptions hit, allowing you to optimize your earning strategy.",
                                color: "slate"
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                className="group bg-[#fafafa] p-10 rounded-[3rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${feature.color === 'primary' ? 'bg-primary text-white' : 'bg-slate-900 text-white'}`}>
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 mb-4">{feature.title}</h4>
                                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Showcase Section */}
            <section className="py-32 bg-slate-900 overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tighter leading-[0.95] mb-8">
                                Built for the <br /> 
                                <span className="text-primary">mobile-first </span>
                                workforce.
                            </h2>
                            <ul className="space-y-6">
                                {[
                                    "Real-time wallet integration",
                                    "Biometric claim verification",
                                    "Hyper-local weather triggers",
                                    "24/7 AI-driven support"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-4 text-slate-400 group">
                                        <div className="w-8 h-8 rounded-full border border-slate-700 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold text-lg group-hover:text-white transition-colors">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-12 flex gap-4">
                                <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 flex items-center gap-4">
                                    <div className="bg-white/10 p-2 rounded-lg text-white">
                                        <Star className="w-5 h-5 fill-white" />
                                    </div>
                                    <div>
                                        <p className="text-white font-black">4.9/5 Rating</p>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">App Store & Play Store</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            <div className="relative z-10 bg-slate-800 rounded-[3rem] p-4 border border-slate-700 shadow-2xl">
                                <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-800 aspect-[9/16] max-w-sm mx-auto flex flex-col items-center justify-center p-8 gap-6">
                                    <motion.div 
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary"
                                    >
                                        <Shield className="w-12 h-12" />
                                    </motion.div>
                                    <p className="text-white font-black text-2xl text-center">Scanning your zone...</p>
                                    <div className="w-full space-y-3">
                                        <div className="h-2 bg-slate-800 rounded-full w-full"></div>
                                        <div className="h-2 bg-slate-800 rounded-full w-3/4 mx-auto"></div>
                                    </div>
                                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl w-full">
                                        <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest text-center mb-1">Status</p>
                                        <p className="text-emerald-500 font-bold text-center">Fully Protected</p>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/30 blur-[60px] rounded-full"></div>
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-rose-500/20 blur-[80px] rounded-full"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-white relative">
                <div className="max-w-5xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-8 tracking-tighter">
                            Ready to join the <br /> 
                            <span className="text-primary">next-gen </span> 
                            workforce?
                        </h2>
                        <p className="text-xl text-slate-500 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                            Sign up in 3 minutes. No complex forms. No health checks. Just modern insurance for a modern economy.
                        </p>
                        <Link to="/register" className="inline-flex justify-center items-center gap-2 bg-slate-900 text-white px-12 py-6 rounded-[2.5rem] font-black text-lg uppercase tracking-widest hover:bg-black hover:shadow-2xl hover:shadow-slate-900/30 transition-all hover:-translate-y-1 active:scale-95">
                            Create Your Policy <ChevronRight className="w-6 h-6" />
                        </Link>
                    </motion.div>

                    {/* Prototype Notice */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-16 p-6 md:p-8 bg-slate-900/5 backdrop-blur-sm border border-slate-200 rounded-[2.5rem] max-w-4xl mx-auto relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Shield className="w-24 h-24 text-primary rotate-12" />
                        </div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                                <AlertCircle className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-secondary uppercase tracking-[0.2em] mb-2">Notice: Phase 1 Prototype</h3>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    This application is a **functional prototype** for our upcoming project. By default, it operates with simulated data to demonstrate the core risk engine. Full integration and real-world features will be unveiled in **Phase 2**.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#f2f2f2] border-t border-slate-200 py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
                        <div className="max-w-xs">
                            <div className="font-black text-3xl tracking-tighter text-slate-900 flex items-center mb-6">
                                Mēx<span className="text-primary">life</span>
                            </div>
                            <p className="text-slate-500 font-medium">Protecting the backbone of the digital economy with AI-driven safety nets.</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:gap-32">
                            <div>
                                <h5 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Company</h5>
                                <ul className="space-y-4 text-sm font-bold text-slate-500">
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">About</a></li>
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">Careers</a></li>
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">Safety</a></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-black text-slate-900 text-xs uppercase tracking-widest mb-6">Resources</h5>
                                <ul className="space-y-4 text-sm font-bold text-slate-500">
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">Documentation</a></li>
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a></li>
                                    <li><a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">© 2026 Mēxlife InsurTech. All systems operational.</p>
                        <div className="flex gap-8 grayscale opacity-50">
                            <Globe className="w-5 h-5 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
                            <Smartphone className="w-5 h-5 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
