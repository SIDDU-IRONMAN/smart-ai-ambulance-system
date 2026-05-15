import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MapComponent from '../components/MapComponent';
import Footer from '../components/Footer';
import { Activity, MapPin, Wifi, WifiOff } from 'lucide-react';
import { useWebSocket } from '../hooks/useWebSocket';

const LiveTracking: React.FC = () => {
  const [ambulances, setAmbulances] = useState<any[]>([]);
  const [userLocation] = useState({ lat: 12.9716, lng: 77.5946 });

  // Initialize WebSocket connection
  const { data: wsData, status: wsStatus } = useWebSocket('ws://localhost:8000/api/v1/tracking/ws/tracking');

  // Handle Initial Fetch
  useEffect(() => {
    fetch('http://localhost:8000/api/v1/ambulances')
      .then(res => res.json())
      .then(data => {
        setAmbulances(data.map((amb: any) => ({
          id: amb.id,
          lat: amb.current_latitude,
          lng: amb.current_longitude,
          status: amb.status
        })));
      })
      .catch(err => console.error("Error fetching ambulances:", err));
  }, []);

  // Handle Real-time WebSocket Updates
  useEffect(() => {
    if (wsData && wsData.type === 'LOCATION_UPDATE') {
      setAmbulances(wsData.data);
    }
  }, [wsData]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 h-[600px] lg:h-[700px]">

          {/* Sidebar Info */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/10 rounded-lg">
                    <Activity className="text-red-500 w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold">Fleet Management</h2>
                </div>

                {/* WebSocket Status Indicator */}
                <div className={`flex items-center gap-2 px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                  wsStatus === 'open' ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'
                }`}>
                  {wsStatus === 'open' ? <Wifi size={12} /> : <WifiOff size={12} />}
                  {wsStatus}
                </div>
              </div>
...
              <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                {ambulances.map((amb) => (
                  <div key={amb.id} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-red-500/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sm">{amb.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        amb.status === 'available' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                      }`}>
                        {amb.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <MapPin size={12} />
                      <span>{amb.lat.toFixed(4)}, {amb.lng.toFixed(4)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-red-600 to-red-900 shadow-xl shadow-red-900/20">
              <h3 className="font-bold text-lg mb-2">Real-time AI Navigation</h3>
              <p className="text-red-100 text-sm opacity-80">
                Satellite network is active. Currently tracking {ambulances.length} units with sub-meter accuracy.
              </p>
            </div>
          </div>

          {/* Map Container */}
          <div className="lg:w-2/3 h-full min-h-[400px]">
            <MapComponent 
              userLocation={userLocation} 
              ambulances={ambulances}
            />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LiveTracking;
