import React from 'react';
import { Menu, X, Phone, Activity } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-600 rounded-lg">
              <Activity className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">RapidAid <span className="text-red-500">AI</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="/tracking" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Live Tracking</a>
              <a href="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</a>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all transform hover:scale-105">
                <Phone size={16} />
                Emergency: 108
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="/" className="text-white block px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="/tracking" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium">Live Tracking</a>
            <a href="/dashboard" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium">Dashboard</a>
            <div className="p-3">
               <button className="w-full bg-red-600 text-white px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                <Phone size={20} />
                Call 911 Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
