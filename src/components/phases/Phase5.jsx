import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, Send, Server
} from 'lucide-react';

const Phase5 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-blue-800 to-indigo-900 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 5: Application Submission</h3>
        <p className="text-blue-200 font-medium">(Student-Controlled)</p>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Server className="w-4 h-4 mr-2 text-blue-800" /> Channels
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                "UCAS Integrated", "Direct University Portals", 
                "Centralised Aggregators", "API Direct Feeds"
              ].map((item, i) => (
                <div key={i} className="text-sm font-medium text-blue-900 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
                  {item}
                </div>
              ))}
            </div>
            
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> Automation
            </h4>
            <ul className="space-y-3">
              {[
                "Auto-fills forms across multiple portals",
                "Validates data completeness before submit",
                "Tracks login credentials securely",
                "Logs submission timestamps"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col h-full justify-center">
            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-4">
                {[
                  "Submitted Applications (Verified)",
                  "Offer Tracking Dashboard",
                  "Scholarship Application Status Tracker"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-sm font-bold text-emerald-900">
                    <CheckCircle2 className="w-5 h-5 mr-3 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Phase5;