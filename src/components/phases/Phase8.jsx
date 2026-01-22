import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, FileCheck, Plane
} from 'lucide-react';

const Phase8 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-violet-600 to-purple-700 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 8: Visa Application Readiness</h3>
        <p className="text-violet-100 font-medium">(NOT Filing - Preparation Only)</p>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Plane className="w-4 h-4 mr-2 text-violet-500" /> Coverage
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                "UK Student Route eVisa", "US F-1 Visa", 
                "AU Student Visa (Subclass 500)", "EU Long-Stay Student Visas"
              ].map((item, i) => (
                <div key={i} className="text-sm font-medium text-violet-900 bg-violet-50 px-3 py-1.5 rounded-full border border-violet-100">
                  {item}
                </div>
              ))}
            </div>
            
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> Automation
            </h4>
            <ul className="space-y-3">
              {[
                 "Form-filling guidance (Question by Question)",
                 "IHS / SEVIS Fee payment reminders",
                 "Biometric appointment scheduling prompts",
                 "Mock Interview AI Bot",
                 "Document Checklist Generation (Tailored)",
                 "Intent Letter Verification"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-violet-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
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
                  "Visa Readiness Checklist (100% Completed)",
                  "Interview Preparation Module (Passed)"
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

export default Phase8;