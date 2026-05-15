import React, { useEffect, useState } from 'react';
import { onMessageListener, requestNotificationPermission } from '../utils/firebase';
import { Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationAlert: React.FC = () => {
  const [notification, setNotification] = useState<any>(null);
  const [show, setShow] = useState(false);

  // Sound alert - Use a professional emergency tone URL or local asset
  const playAlertSound = () => {
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2526/2526-preview.mp3'); 
    audio.play().catch(e => console.log("Audio play failed, needs user interaction first", e));
  };

  useEffect(() => {
    // Request permission on mount
    requestNotificationPermission();

    // Listen for foreground messages
    const listen = async () => {
      try {
        const payload: any = await onMessageListener();
        setNotification(payload.notification);
        setShow(true);
        playAlertSound();
        
        // Auto-hide after 10 seconds
        setTimeout(() => setShow(false), 10000);
      } catch (err) {
        console.error("Error in message listener", err);
      }
    };
    
    listen();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed top-20 right-4 z-[100] w-80 bg-slate-900 border-l-4 border-red-600 rounded-lg shadow-2xl p-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-600 rounded-full animate-pulse">
                <Bell size={18} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-tight">{notification?.title}</h4>
                <p className="text-slate-400 text-xs mt-1">{notification?.body}</p>
              </div>
            </div>
            <button onClick={() => setShow(false)} className="text-slate-500 hover:text-white">
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationAlert;
