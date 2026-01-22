import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Globe, Users, GraduationCap, 
  Calendar, Briefcase, Target, Wallet, 
  Award, BarChart, History, FileCheck, 
  Languages, Bot, CheckCircle2 
} from 'lucide-react';

const Phase1 = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">Phase 1: Student Profiling, Eligibility & Scholarship Discovery</h3>
        <p className="text-blue-100 font-medium">(AI Discovery Engine)</p>
      </div>
      
      <div className="p-8">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="flex items-center text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
              <Bot className="w-4 h-4 mr-2 text-blue-500" /> AI Prompt Areas
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: User, label: "Identity" },
                { icon: Globe, label: "Contact & Residence" },
                { icon: Users, label: "Family & Sponsor" },
                { icon: GraduationCap, label: "Academic History" },
                { icon: Calendar, label: "Study Gaps" },
                { icon: Briefcase, label: "Work Experience" },
                { icon: Target, label: "Career Intent" },
                { icon: Wallet, label: "Budget" },
                { icon: Award, label: "Scholarship Need" },
                { icon: BarChart, label: "Academic Strength" },
                { icon: History, label: "Visa History" },
                { icon: FileCheck, label: "Passport Validity" },
                { icon: Languages, label: "English Req." }
              ].map((item, i) => (
                <div key={i} className="flex items-center text-sm text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <item.icon className="w-3.5 h-3.5 mr-2 text-slate-400" />
                  {item.label}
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
                "Extracts data from uploaded passport/transcripts",
                "Calculates exact study gaps automatically",
                "Maps grading scales (e.g., GPA to UK 2:1)",
                "Flags basic eligibility barriers instantly"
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
                  "Student Profile Report",
                  "Initial Risk Indicator",
                  "Country Eligibility Map",
                  "Early Scholarship Eligibility Snapshot"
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

export default Phase1;