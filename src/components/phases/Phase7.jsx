import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, AlertTriangle, Banknote
} from 'lucide-react';

const Phase7 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-rose-100 overflow-hidden relative"
    >
      <div className="bg-gradient-to-r from-rose-600 to-red-700 p-6 text-white flex justify-between items-center">
        <div>
           <h3 className="text-2xl font-bold mb-1">Phase 7: Financial & Compliance Verification</h3>
           <p className="text-rose-100 font-bold tracking-wide uppercase text-xs flex items-center">
             <AlertTriangle className="w-3 h-3 mr-1" /> Critical Compliance Step
           </p>
        </div>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Banknote className="w-4 h-4 mr-2 text-rose-500" /> AI Prompt Areas
            </h4>
            <div className="grid grid-cols-1 gap-2 mb-6">
              {[
                "Who is funding?", "Source of funds evidence", 
                "Relationship proof", "Funds Held Duration", "Currency Conversion"
              ].map((item, i) => (
                <div key={i} className="text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> Automation (Critical)
            </h4>
            <ul className="space-y-3 mb-8">
              {[
                "28-Day Rule Calculator (UK)",
                "US Liquid Assets Sufficiency Check",
                "AU GTE/GS Financial Capacity Logic",
                "EU Blocked Account / Proof Logic",
                "Bank Statement Dating & Format Validation"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-2">
                {[
                  "Financial Compliance Status (Pass/Fail)",
                  "Visa-Ready Clearance"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-sm font-bold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-500" />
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

export default Phase7;