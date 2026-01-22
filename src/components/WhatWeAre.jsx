import React from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const WhatWeAre = () => {
  const whatWeAre = [
    "AI-based international education platform",
    "Prompt-driven application automation",
    "Eligibility & visa-readiness decision support",
    "Partnered with universities and enrollment platforms (UCAS, Navitas, Oxford International, Study Group, ONCAMPUS)",
    "Document verification and cross-checking system",
    "Compliance risk identifier and flagging system",
    "Single source of truth for student data",
    "Audit-ready evidence trail creator",
    "Academic-to-visa alignment enforcer",
    "Transparent, upfront pricing model",
    "Rules-based, policy-as-code system",
    "Student consent and awareness tool"
  ];

  const whatWeAreNot = [
    "Human agents or agent networks",
    "Immigration lawyers or legal advisors",
    "Visa decision-makers (UKVI, embassies make final decisions)",
    "Providers of guarantees or visa success promises",
    "Commission-based recruitment marketplace",
    "Opinion-based counselling service",
    "Document fabrication or fraud enabler",
    "Replacement for institutional admissions teams",
    "Financial advisor or loan provider",
    "Substitute for official government guidance",
    "Unregulated intermediary",
    "Pay-after-visa model operator"
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-red-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            What We Are / <span className="text-slate-400">What We Are Not</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Defining the new standard for integrity in international student recruitment.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* What We Are Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-emerald-100 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 to-green-500" />
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Check className="w-48 h-48 text-emerald-600" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8 border-b border-emerald-100 pb-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Check className="w-6 h-6 text-emerald-600 stroke-[3px]" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">What We Are</h3>
              </div>

              <ul className="space-y-4">
                {whatWeAre.map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 group/item"
                  >
                    <div className="mt-1 w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 group-hover/item:bg-emerald-500 group-hover/item:border-emerald-500 transition-colors">
                      <Check className="w-3 h-3 text-emerald-600 group-hover/item:text-white transition-colors" />
                    </div>
                    <span className="text-slate-700 font-medium text-sm leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* What We Are Not Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-rose-100 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-400 to-red-500" />
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <X className="w-48 h-48 text-rose-600" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8 border-b border-rose-100 pb-6">
                <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                  <X className="w-6 h-6 text-rose-600 stroke-[3px]" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">What We Are Not</h3>
              </div>

              <ul className="space-y-4">
                {whatWeAreNot.map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 group/item"
                  >
                    <div className="mt-1 w-5 h-5 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0 group-hover/item:bg-rose-500 group-hover/item:border-rose-500 transition-colors">
                      <X className="w-3 h-3 text-rose-600 group-hover/item:text-white transition-colors" />
                    </div>
                    <span className="text-slate-600 font-medium text-sm leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeAre;