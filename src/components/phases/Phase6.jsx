import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, FileCheck2, Globe2
} from 'lucide-react';

const Phase6 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 6: Offer Review & CAS / COE / I-20 Readiness</h3>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-teal-500" /> AI Checks
            </h4>
            <div className="grid grid-cols-1 gap-2 mb-6">
              {[
                "Conditions Analysis (What is pending?)",
                "Deposit requirement verification",
                "Refund policy highlighting",
                "Deadline tracking",
                "Pre-CAS / Pre-I-20 interview prep"
              ].map((item, i) => (
                <div key={i} className="text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex items-center">
                  <span className="w-1.5 h-1.5 bg-teal-400 rounded-full mr-2" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Globe2 className="w-4 h-4 mr-2 text-blue-500" /> Country-Specific Variants
            </h4>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-blue-50 p-3 rounded-lg text-xs font-semibold text-blue-800 border border-blue-100">
                UK: CAS Readiness Check
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-xs font-semibold text-red-800 border border-red-100">
                US: I-20 Readiness
              </div>
              <div className="bg-amber-50 p-3 rounded-lg text-xs font-semibold text-amber-800 border border-amber-100">
                AU: COE Readiness
              </div>
              <div className="bg-indigo-50 p-3 rounded-lg text-xs font-semibold text-indigo-800 border border-indigo-100">
                EU: Admission Cert.
              </div>
            </div>

            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-2">
                {[
                  "Verified Offer",
                  "Issuance-Ready Admission Document",
                  "Confirmed Funding Summary"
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

export default Phase6;