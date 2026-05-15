import React from 'react';
import { Shield, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="text-red-600 w-6 h-6" />
              <span className="text-xl font-bold text-white">RapidAid <span className="text-red-500">AI</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI-driven emergency response system prioritizing human life through rapid dispatch and real-time navigation.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hospital Partners</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact Support</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Phone size={16} /> <span>1-800-RAPID-AI</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} /> <span>support@rapidaid.ai</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 RapidAid AI Systems Inc. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            System Live: All Regions Operational
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
