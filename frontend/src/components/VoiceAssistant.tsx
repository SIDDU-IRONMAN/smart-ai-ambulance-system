import React, { useState } from 'react';
import { useReactMediaRecorder } from 'react-media-recorder-2';
import { Mic, Square, Loader2, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VoiceAssistant: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const { status, startRecording, stopRecording } = useReactMediaRecorder({
    audio: true,
    onStop: async (_, blob) => {
      setIsProcessing(true);
      
      // Prepare form data for AI Engine
      const formData = new FormData();
      formData.append('file', blob, 'emergency_voice.wav');

      try {
        const response = await fetch('http://localhost:8001/voice-emergency', {
          method: 'POST',
          body: formData,
        });
        
        const data = await response.json();
        setResult(data);
      } catch (err) {
        console.error("AI Analysis failed", err);
      } finally {
        setIsProcessing(false);
      }
    }
  });

  return (
    <div className="w-full max-w-2xl bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl">
      <div className="flex items-center gap-4 mb-8">
        <div className={`p-3 rounded-2xl ${status === 'recording' ? 'bg-red-500 animate-pulse' : 'bg-blue-600'}`}>
          <Mic className="text-white w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Voice Emergency Assistant</h3>
          <p className="text-slate-400 text-sm">Speak clearly to report your emergency</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        {/* Record Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={status === 'recording' ? stopRecording : startRecording}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-colors shadow-2xl ${
            status === 'recording' ? 'bg-red-600' : 'bg-slate-800 hover:bg-slate-700'
          }`}
        >
          {status === 'recording' ? (
            <Square className="text-white w-8 h-8 fill-current" />
          ) : (
            <Mic className="text-white w-10 h-10" />
          )}
        </motion.button>
        
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          {status === 'recording' ? 'Recording... Tap to stop' : 'Tap to Start Voice Report'}
        </p>

        {/* AI Results */}
        <AnimatePresence>
          {(isProcessing || result) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full mt-6 p-6 rounded-2xl bg-slate-950 border border-slate-800"
            >
              {isProcessing ? (
                <div className="flex flex-col items-center gap-3 py-4">
                  <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                  <p className="text-sm text-slate-400 font-medium">AI is analyzing your voice report...</p>
                </div>
              ) : (
                <div className="space-y-4">
                   <div className="flex items-start gap-3">
                     <MessageSquare className="text-blue-500 w-5 h-5 mt-1 shrink-0" />
                     <p className="text-sm italic text-slate-300">"{result.transcript}"</p>
                   </div>
                   
                   <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-4">
                      <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20">
                        <span className="text-[10px] uppercase font-bold text-red-400">Detected Type</span>
                        <p className="font-bold">{JSON.parse(result.analysis).emergency_type || 'Unknown'}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                        <span className="text-[10px] uppercase font-bold text-orange-400">Severity</span>
                        <p className="font-bold">{JSON.parse(result.analysis).severity || 'N/A'}</p>
                      </div>
                   </div>

                   <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Extracted Details</span>
                      <p className="text-sm mt-1">{JSON.parse(result.analysis).key_details || 'Processing...'}</p>
                   </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VoiceAssistant;
