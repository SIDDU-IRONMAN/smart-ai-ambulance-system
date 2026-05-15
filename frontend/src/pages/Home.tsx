import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import SOSButton from '../components/SOSButton';
import StatusCards from '../components/StatusCards';
import Footer from '../components/Footer';
import { Navigation, HeartPulse, Shield, Mic } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-red-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <main className="relative pt-32 pb-20 px-4">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-20 pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-red-600 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-blue-600 rounded-full blur-[120px] animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
            Emergency AI Engine Active
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black text-center leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400"
          >
            Seconds Count.<br />Save <span className="text-red-600">Lives</span> Faster.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl text-center max-w-2xl mb-16 leading-relaxed"
          >
            RapidAid AI connects you to the nearest emergency responders in under 60 seconds. 
            Real-time tracking, AI route optimization, and hospital pre-alert systems.
          </motion.p>

          {/* Hero Actions */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Manual SOS</span>
              <SOSButton />
            </div>

            <div className="hidden md:block w-px h-32 bg-slate-800" />

            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">AI Voice SOS</span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/emergency'}
                className="w-48 h-48 bg-blue-600/20 hover:bg-blue-600/30 border-4 border-blue-500/30 rounded-full flex flex-col items-center justify-center transition-colors group relative shadow-[0_0_40px_rgba(37,99,235,0.1)]"
              >
                <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping pointer-events-none" />
                <Mic className="text-blue-500 w-12 h-12 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-xl font-bold text-blue-500 tracking-tight">Voice Assist</span>
                <span className="text-[10px] text-blue-400 font-bold uppercase mt-1">Smart Dispatch</span>
              </motion.button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
             {[
               { title: "Smart Routing", desc: "AI calculates traffic-free routes for fastest arrival.", icon: Navigation },
               { title: "Pre-Hospital Care", desc: "Vitals shared with doctors before you arrive.", icon: HeartPulse },
               { title: "Secured Data", desc: "Military-grade encryption for patient privacy.", icon: Shield },
             ].map((feature, i) => (
               <motion.div 
                 key={i}
                 whileHover={{ y: -5 }}
                 className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800"
               >
                 <feature.icon className="text-red-500 w-10 h-10 mb-4" />
                 <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                 <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
               </motion.div>
             ))}
          </div>

          {/* Status Section */}
          <div className="w-full max-w-6xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
               <span className="w-8 h-0.5 bg-red-600" />
               Real-time Network Status
            </h2>
            <StatusCards />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
