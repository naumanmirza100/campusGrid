import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, FileText, Upload, 
  ScanLine, ShieldCheck
} from 'lucide-react';

const Phase3 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 3: Document Collection & Digital Verification</h3>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Upload className="w-4 h-4 mr-2 text-cyan-500" /> Document Categories
            </h4>
            <div className="space-y-2 mb-6">
              {[
                "Academic certificates & transcripts",
                "English test scores (IELTS/PTE/TOEFL)",
                "Passport (Front & Back)",
                "CV / Resume (Gap explained)",
                "Portfolio (if required)"
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <FileText className="w-4 h-4 mr-3 text-slate-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> AI Automation
            </h4>
            <ul className="space-y-3 mb-8">
              {[
                "OCR Quality Check (Blurry/Cut-off rejection)",
                "Authenticity Scan (Format verification)",
                "Metadata Analysis (Creation date check)",
                "Naming Convention Standardization"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-2">
                {[
                  "Document Readiness Status (100%)",
                  "Blockers flagged before application"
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

export default Phase3;