import React from 'react';
import { Mic } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const VoiceTrigger: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => navigate('/emergency')}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-blue-600 hover:bg-blue-700 rounded-full shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center justify-center border-4 border-slate-900 group"
      title="Launch AI Voice Assistant"
    >
      <Mic className="text-white w-7 h-7 group-hover:animate-pulse" />
      
      {/* Label that appears on hover */}
      <div className="absolute right-20 bg-blue-600 text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        AI Voice SOS
      </div>
    </motion.button>
  );
};

export default VoiceTrigger;
