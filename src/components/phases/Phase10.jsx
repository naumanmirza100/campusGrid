import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, PlaneLanding, Map
} from 'lucide-react';

const Phase10 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 10: Arrival & Post-Arrival Compliance</h3>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <PlaneLanding className="w-4 h-4 mr-2 text-emerald-500" /> Arrival Prompts
            </h4>
            <div className="space-y-4">
               <div>
                 <span className="text-xs font-bold text-blue-600 uppercase mb-1 block">UK Specific</span>
                 <ul className="text-sm text-slate-600 list-disc ml-5">
                   <li>BRP Collection guidance</li>
                   <li>Police Registration (if applicable)</li>
                   <li>GP Registration</li>
                   <li>NI Number application</li>
                 </ul>
               </div>
               <div>
                 <span className="text-xs font-bold text-indigo-600 uppercase mb-1 block">US / AU / EU</span>
                 <ul className="text-sm text-slate-600 list-disc ml-5">
                   <li>SSN / TFN Application</li>
                   <li>Work Right Activation</li>
                   <li>Address Update (USCIS/Home Affairs)</li>
                   <li>Bank Account Opening</li>
                 </ul>
               </div>
            </div>
          </div>
          
          <div className="flex flex-col h-full justify-center">
            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-4">
                {[
                  "Arrival Confirmed",
                  "Compliance Onboarding Complete"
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

export default Phase10;