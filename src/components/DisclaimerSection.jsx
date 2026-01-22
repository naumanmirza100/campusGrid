import React from 'react';
import { AlertTriangle, Info, Shield, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const DisclaimerSection = ({ variant = "default" }) => {
  const variants = {
    default: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      icon: AlertTriangle,
      iconColor: "text-amber-600"
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      icon: Info,
      iconColor: "text-blue-600"
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${config.bg} ${config.border} border-2 rounded-2xl p-8 my-12`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-white ${config.iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Important: What We Are & What We Are Not</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* What We Are */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-emerald-600" />
                <h4 className="font-bold text-emerald-900">What We Are</h4>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  <span>Decision support tool for UK Student visa compliance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  <span>Risk indicators and compliance checklists</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  <span>Evidence analysis based on published GOV.UK guidance</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-emerald-500 mt-0.5">✓</span>
                  <span>Workflow tools requiring human oversight</span>
                </li>
              </ul>
            </div>

            {/* What We Are Not */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-red-600" />
                <h4 className="font-bold text-red-900">What We Are Not</h4>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>Legal advisors or immigration practitioners</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>UKVI representatives or endorsed by UKVI</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>Visa decision makers or refusal preventers</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-red-500 mt-0.5">✗</span>
                  <span>Providers of guarantees or legal advice</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-300">
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Disclaimer:</strong> CampusGrid provides decision support tools only. All compliance decisions remain the responsibility of your institution's authorized personnel. We do not provide legal advice, make visa decisions, or guarantee outcomes. Our rules engine is maintained from published GOV.UK guidance but does not replace professional legal counsel or UKVI determinations. Human-in-the-loop oversight is required for all compliance-critical decisions.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DisclaimerSection;