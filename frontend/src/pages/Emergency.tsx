import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VoiceAssistant from '../components/VoiceAssistant';

const Emergency: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className="pt-32 pb-20 px-4 flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Voice Dispatch</h1>
        <p className="text-slate-400 mb-12 text-center max-w-lg">
          Cannot type? Use our AI-powered voice assistant to report your emergency. 
          Whisper AI will transcribe and extract critical details for the rescue team.
        </p>
        
        <VoiceAssistant />
      </main>
      <Footer />
    </div>
  );
};

export default Emergency;
