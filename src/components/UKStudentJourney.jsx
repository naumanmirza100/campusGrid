import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileCheck, 
  Plane, 
  FileText, 
  CheckCircle, 
  GraduationCap, 
  Landmark,
  ArrowDown
} from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Pre-Arrival & Eligibility",
    description: "Automated verification of academic documents, financial evidence (28-day rule), and TB screening requirements before any offer is made.",
    icon: FileCheck,
    color: "bg-blue-100 text-blue-600",
    border: "border-blue-200"
  },
  {
    id: 2,
    title: "CAS Issuance Flight",
    description: "Draft CAS generation, student review, and integration with UKVI SMS. Ensures 100% data accuracy before the CAS number is assigned.",
    icon: FileText,
    color: "bg-indigo-100 text-indigo-600",
    border: "border-indigo-200"
  },
  {
    id: 3,
    title: "Visa Application",
    description: "Guidance through the UKVI account setup, eVisa submission, and biometric appointment scheduling. Real-time status tracking via API.",
    icon: Landmark,
    color: "bg-purple-100 text-purple-600",
    border: "border-purple-200"
  },
  {
    id: 4,
    title: "Arrival & Entry",
    description: "Digital 'Right to Study' checks upon arrival. Integration with eGates data where available to confirm entry date and activate student status.",
    icon: Plane,
    color: "bg-emerald-100 text-emerald-600",
    border: "border-emerald-200"
  },
  {
    id: 5,
    title: "Post-Arrival Compliance",
    description: "Ongoing monitoring of attendance, term-time addresses, and working hour restrictions. Automated alerts for potential breaches.",
    icon: CheckCircle,
    color: "bg-amber-100 text-amber-600",
    border: "border-amber-200"
  },
  {
    id: 6,
    title: "Graduation & Exit",
    description: "Degree conferment logging and Graduate Route eligibility assessment. Clear audit trails for student completion or departure.",
    icon: GraduationCap,
    color: "bg-rose-100 text-rose-600",
    border: "border-rose-200"
  }
];

const UKStudentJourney = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
            UK Student Route Workflow
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            The Complete Compliance Lifecycle
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From initial eligibility checks to graduation, every step is mapped to UKVI regulations and automated for efficiency.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-100 rounded-full hidden md:block" />

          <div className="space-y-12 relative">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className="flex-1 w-full md:text-right">
                  <div className={`bg-white p-6 rounded-2xl border ${step.border} shadow-sm hover:shadow-md transition-shadow ${
                     index % 2 === 0 ? 'md:text-left' : 'md:text-right'
                  }`}>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-14 h-14 rounded-full ${step.color} border-4 border-white shadow-lg flex items-center justify-center`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Empty Side for Balance */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UKStudentJourney;