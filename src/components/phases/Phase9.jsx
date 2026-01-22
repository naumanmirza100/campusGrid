import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, ShieldAlert
} from 'lucide-react';

const Phase9 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-slate-700 to-slate-800 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 9: Visa Decision & Contingency Handling</h3>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
             <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-slate-500" /> AI Checks
            </h4>
            <div className="space-y-3">
              {[
                "Decision Logging & Verification",
                "Refusal Analysis (if applicable)",
                "Refund Processing Workflow (Automated)",
                "Deferral Management (Next Intake)"
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <ShieldAlert className="w-4 h-4 mr-3 text-slate-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col h-full justify-center">
            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-4">
                {[
                  "Visa Grant Verified",
                  "Enrolment Confirmation sent to University"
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

export default Phase9;