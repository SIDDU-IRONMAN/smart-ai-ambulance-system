import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';
import { emergencyService } from '../api/emergencyService';

const SOSButton: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const { getLocation } = useGeolocation();

  const handleEmergency = async () => {
    setStatus('loading');
    
    try {
      // 1. Get real-time GPS location
      const coords = await getLocation();
      
      // 2. Dispatch emergency via scalable service layer
      const data = await emergencyService.dispatchEmergency({
        user_name: "RapidAid User",
        phone_number: "108-AUTO",
        latitude: coords.latitude,
        longitude: coords.longitude,
        emergency_type: "SOS_BUTTON_TRIGGERED",
        description: "Immediate assistance requested via SOS button."
      });

      setStatus('success');
      setMessage(data.message);
      
      // Reset button after 8 seconds of showing success
      setTimeout(() => setStatus('idle'), 8000);

    } catch (err: any) {
      console.error('Emergency Dispatch Error:', err);
      setStatus('error');
      setMessage(err || 'System failure. Please call 108 immediately.');
      
      // Reset for retry after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Outer pulsing rings (only when idle) */}
      {status === 'idle' && (
        <>
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-64 h-64 bg-red-600 rounded-full blur-xl"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute w-80 h-80 bg-red-500 rounded-full blur-2xl"
          />
        </>
      )}

      {/* Main SOS Button */}
      <motion.button
        onClick={handleEmergency}
        disabled={status !== 'idle'}
        whileHover={status === 'idle' ? { scale: 1.05 } : {}}
        whileTap={status === 'idle' ? { scale: 0.95 } : {}}
        className={`relative z-10 w-48 h-48 rounded-full shadow-[0_0_50px_rgba(220,38,38,0.5)] border-8 border-white/10 flex flex-col items-center justify-center transition-all duration-500 group
          ${status === 'success' ? 'bg-green-600' : status === 'error' ? 'bg-slate-800' : 'bg-red-600 hover:bg-red-700'}`}
      >
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="sos"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <span className="text-5xl font-black text-white tracking-tighter">SOS</span>
              <span className="text-red-100 text-xs font-bold mt-1 uppercase tracking-widest">Tap for Help</span>
            </motion.div>
          )}
          {status === 'loading' && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Loader2 className="w-16 h-16 text-white animate-spin" />
            </motion.div>
          )}
          {status === 'success' && (
            <motion.div key="success" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <CheckCircle2 className="w-20 h-20 text-white" />
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div key="error" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <AlertCircle className="w-20 h-20 text-red-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Status Message */}
      <AnimatePresence>
        {status !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-60 text-center w-80"
          >
            <p className={`text-sm font-bold ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}>
              {status === 'loading' ? 'Locating nearest ambulance...' : message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SOSButton;
