import React from 'react';
import { MapPin, Clock, Users, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const StatusCards: React.FC = () => {
  const stats = [
    { label: 'Active Ambulances', value: '12', icon: MapPin, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Avg. Response Time', value: '4.2m', icon: Clock, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Personnel Online', value: '48', icon: Users, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'System Integrity', value: 'Optimal', icon: ShieldCheck, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-4 rounded-2xl hover:border-slate-500 transition-colors"
        >
          <div className={`p-2 w-fit rounded-lg ${stat.bg} ${stat.color} mb-3`}>
            <stat.icon size={20} />
          </div>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
          <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatusCards;
