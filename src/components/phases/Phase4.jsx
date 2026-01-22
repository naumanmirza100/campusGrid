import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, PenTool, Sparkles
} from 'lucide-react';

const Phase4 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 4: SOP, LOR & Application Content</h3>
        <p className="text-amber-100 font-medium">(Prompt-Generated)</p>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Sparkles className="w-4 h-4 mr-2 text-amber-500" /> AI SOP Prompts
            </h4>
            <div className="grid grid-cols-1 gap-2 mb-6">
              {[
                "Why this course?", "Why this country?", "Why this university?",
                "Future career plans?", "Academic background relevance?", "Ties to home country?"
              ].map((item, i) => (
                <div key={i} className="text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                  ? {item}
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> Automation
            </h4>
            <ul className="space-y-3 mb-8">
              {[
                "Generates unique SOP drafts based on student inputs (No plagiarism)",
                "Formats LOR templates for referees",
                "Optimises scholarship essays for keywords"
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
                  "Submission-Ready SOP",
                  "Application Content Pack",
                  "Scholarship Statement Drafts"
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

export default Phase4;