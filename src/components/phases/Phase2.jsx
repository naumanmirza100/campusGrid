import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, CheckCircle2, School, Search, Filter, 
  MapPin, BookOpen, DollarSign, Award
} from 'lucide-react';

const Phase2 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 2: Course, University & Scholarship Matching</h3>
        <p className="text-indigo-100 font-medium">(Eligibility-First, Funding-Aware)</p>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-indigo-500" /> AI Prompt Areas
            </h4>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                "Preferred Intakes", "Course Level", "Subject Area", 
                "Tuition Max Limit", "Location Preference", 
                "Ranking Priority", "Post-Study Work Goals"
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <Filter className="w-3.5 h-3.5 mr-2 text-slate-400" />
                  {item}
                </div>
              ))}
            </div>

            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-purple-500" /> Automated Checks
            </h4>
            <div className="flex flex-wrap gap-2">
               {[
                 "Entry Requirements", "English Waivers", "Backlog Acceptance", 
                 "Study Gap Limits", "Tuition vs Budget", "Scholarship Matching",
                 "Location Rules", "Career Fit"
               ].map((item, i) => (
                 <span key={i} className="text-xs font-medium px-2.5 py-1 bg-purple-50 text-purple-700 rounded-full border border-purple-100">
                   {item}
                 </span>
               ))}
            </div>
          </div>
          
          <div className="flex flex-col h-full justify-between">
            <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100 h-full">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-3">Phase Output</h4>
              <ul className="space-y-3">
                {[
                  "Eligible University List (Ranked)",
                  "Plan A + Plan B Options",
                  "Matched Scholarships & Awards",
                  "Funding Gap Indicator"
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

export default Phase2;