import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe2, 
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  GraduationCap,
  ShieldCheck,
  BrainCircuit,
  Building2,
  ArrowRightCircle,
  ChevronRight,
  AlertTriangle,
  Check,
  X,
  FileText,
  UserCheck,
  Scale
} from 'lucide-react';

const HowItHelpsPage = () => {
  const problems = [
    {
      title: "Anyone can be an agent",
      desc: "No standards. No accountability.",
      wrong: ["Unlicensed individuals giving career advice", "No regulatory oversight or background checks", "Disappears if things go wrong"],
      helps: ["CampusGrid is an accountable AI platform", "Partnered with regulated entities", "Traceable audit trails for every action"],
      benefit: "Peace of mind knowing you aren't relying on a random middleman."
    },
    {
      title: "Misinformation",
      desc: "Course suitability, visa rules, post-study reality",
      wrong: ["Outdated advice on visa policies", "Unrealistic promises about post-study work", "Courses suggested without eligibility checks"],
      helps: ["Real-time policy-as-code updates", "Strict eligibility verification before suggestions", "Clear, factual breakdowns of requirements"],
      benefit: "Decisions based on current laws, not opinions."
    },
    {
      title: "Double Monetisation",
      desc: "Students pay fees + universities pay commission",
      wrong: ["Agents charging hidden service fees", "Steering students only to commission-paying schools", "Conflict of interest in every recommendation"],
      helps: ["Transparent, upfront pricing model", "No hidden agent fees", "Recommendations based on fit, not commission"],
      benefit: "Fair, transparent costs with no hidden agenda."
    },
    {
      title: "Pay-After-Visa Risk Models",
      desc: "Scams that push fraud to ensure payment",
      wrong: ["Agents only paid on success, encouraging lying", "Fake documents created to pass checks", "High risk of visa bans for students"],
      helps: ["Upfront validation of genuine intent", "Strict document cross-checking", "No financial incentive to cheat the system"],
      benefit: "A clean application that protects your immigration history."
    },
    {
      title: "Document Fabrication",
      desc: "Fake funds, altered transcripts, fake work history",
      wrong: ["Agents altering bank statements", "Fake experience letters to bridge gaps", "Immediate 10-year bans if caught"],
      helps: ["Direct document upload and verification", "AI forensic scanning for alterations", "Ensures all evidence is genuine"],
      benefit: "Zero risk of accidental fraud allegations."
    },
    {
      title: "Student Visas Misused",
      desc: "Used as a migration route rather than for education",
      wrong: ["Applying for courses just to enter the country", "High drop-out rates after arrival", "Damage to long-term immigration status"],
      helps: ["Genuine Student (GS) assessment workflows", "Aligns academic history with future goals", "Ensures intent matches visa rules"],
      benefit: "A valid, defensible student status."
    },
    {
      title: "Commission Bias",
      desc: "High-commission universities pushed first",
      wrong: ["Best universities ignored if they don't pay", "Students pushed to low-quality partners", "Mismatch between career goals and course"],
      helps: ["Objective matching based on profile", "Full visibility of eligible options", "Student controls the final choice"],
      benefit: "Study where you belong, not where someone gets paid."
    },
    {
      title: "Risk & Blame Falls on Student",
      desc: "If an agent lies, the student gets banned",
      wrong: ["Agent makes the mistake, student pays the price", "No recourse against overseas agents", "Permanent mark on immigration record"],
      helps: ["Student reviews and approves every step", "System flags risks before submission", "Education on compliance requirements"],
      benefit: "Full control and understanding of your own application."
    },
    {
      title: "Regulatory Chaos",
      desc: "Constant policy changes and confusion",
      wrong: ["Agents unaware of new rules (e.g., dependent bans)", "Applying with old forms or financial limits", "Instant rejections due to technicalities"],
      helps: ["Platform updates instantly with policy changes", "Prompts guide you through new rules", "Blocks outdated application paths"],
      benefit: "Always compliant with the latest government rules."
    },
    {
      title: "Student 'Melt'",
      desc: "Offers accepted but students don't arrive",
      wrong: ["Lack of support after offer letter", "Confusion about pre-departure steps", "Fear of border control procedures"],
      helps: ["End-to-end guidance until enrolment", "Visa readiness checks", "Pre-departure preparation tools"],
      benefit: "Confidence from application to arrival."
    }
  ];

  const studentBenefits = [
    { icon: Clock, title: "Less Stress", desc: "The system tells you what matters next, you're not chasing agents or guessing." },
    { icon: BrainCircuit, title: "Faster Progress", desc: "One profile becomes many application packs, fewer rejections from avoidable mistakes." },
    { icon: GraduationCap, title: "Better Decisions", desc: "Only eligible options shown, course-fit is enforced." },
    { icon: ShieldCheck, title: "Safer Journey", desc: "Document checks + consent logs reduce risk." }
  ];

  const uniBenefits = [
    { icon: UserCheck, title: "Cleaner Applicants", desc: "Verified profiles, fewer incomplete cases, fewer risky submissions." },
    { icon: Scale, title: "Better Compliance Posture", desc: "Audit-ready evidence logs, consistent readiness checks." },
    { icon: ArrowRightCircle, title: "Better Conversion", desc: "Faster time-to-offer, fewer dropouts and no-shows." }
  ];

  const flowSteps = [
    "Answer prompts",
    "Upload documents",
    "See eligible courses + scholarships",
    "Generate application packs",
    "Submit (student-controlled) + track",
    "Offer planning + visa readiness"
  ];

  const worries = [
    { worry: "Which agent is honest?", solution: "No agents. Just objective AI processing." },
    { worry: "Did they submit something fake?", solution: "You review and approve every document." },
    { worry: "Am I eligible or just being sold?", solution: "Eligibility is mathematically verified." },
    { worry: "Where are my documents?", solution: "Stored securely in your digital vault." },
    { worry: "What's the next step?", solution: "The system prompts you exactly when needed." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center group">
                <Globe2 className="h-8 w-8 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
                <span className="ml-2 text-xl font-bold text-slate-900 tracking-tight">CAMPUSGRID</span>
              </Link>
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</Link>
                <Link to="/product" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Product</Link>
                <Link to="/how-it-helps" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">How It Helps</Link>
                <Link to="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Blog</Link>
                <Link to="/pricing" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Pricing</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              >
                Log in
              </Link>
              <Link 
                to="/dashboard"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                Launch Platform
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 lg:pt-24">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1573894998033-c0cef4ed722b')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/40 z-10" />
        
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
              CampusGrid is a direct-to-student, AI-based education platform that replaces agents with a prompt-driven system built around <span className="text-blue-400">truth, eligibility, and accountability.</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-blue-200 mb-6">
              CampusGrid fixes what the overseas education system breaks.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
              Studying abroad shouldn't require gambling your future on a middleman.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link 
                to="/dashboard"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/30 transition-all hover:scale-105 active:scale-95"
              >
                Start Free Assessment
              </Link>
            </div>
            
            <div className="inline-block px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium">
              <span className="text-green-400 font-bold mr-2">Result:</span> 
              Fewer mistakes, less stress, faster outcomes, and safer decisions.
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problems Students Face */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-rose-600 font-bold tracking-wider uppercase text-sm bg-rose-50 px-3 py-1 rounded-full border border-rose-100">Current Reality</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">The Problems Students Face</h2>
            <p className="text-lg text-slate-600">The traditional agent model is broken. Here's exactly what goes wrong and how we fix it.</p>
          </div>

          <div className="space-y-12">
            {problems.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 border border-slate-100 overflow-hidden"
              >
                <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                  {/* Problem Side */}
                  <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:col-start-2' : ''} bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-100`}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-rose-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-lg font-medium text-slate-700 mb-8 italic">"{item.desc}"</p>
                    
                    <h4 className="flex items-center text-rose-700 font-bold mb-4 uppercase text-sm tracking-wide">
                      <XCircle className="w-4 h-4 mr-2" /> What Goes Wrong:
                    </h4>
                    <ul className="space-y-3 mb-6">
                      {item.wrong.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-600">
                          <X className="w-4 h-4 mt-1 text-rose-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solution Side */}
                  <div className={`p-8 lg:p-12 ${index % 2 === 1 ? 'lg:col-start-1' : ''} bg-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
                    
                    <h4 className="flex items-center text-emerald-700 font-bold mb-4 uppercase text-sm tracking-wide">
                      <CheckCircle2 className="w-4 h-4 mr-2" /> How CampusGrid Helps:
                    </h4>
                    <ul className="space-y-3 mb-8">
                      {item.helps.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
                          <Check className="w-4 h-4 mt-1 text-emerald-500 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                      <span className="block text-xs font-bold text-blue-500 uppercase tracking-wide mb-1">What You Get</span>
                      <p className="text-blue-900 font-bold text-lg">{item.benefit}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Student Benefits */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">How It Helps Students</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {studentBenefits.map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-slate-100 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* University Benefits */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">How It Helps Universities</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {uniBenefits.map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-slate-100 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Flow */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">The Flow</h2>
            <p className="text-xl text-slate-600">A simplified journey to success.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 -translate-y-1/2 z-0" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
              {flowSteps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center relative group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="w-10 h-10 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shadow-md shadow-blue-200 group-hover:scale-110 transition-transform">
                    {i + 1}
                  </div>
                  <p className="font-bold text-slate-800 text-sm leading-tight">{step}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <h3 className="text-2xl font-bold text-slate-900">That's it. <span className="text-blue-600">No agent dependency.</span></h3>
          </div>
        </div>
      </section>

      {/* No Worry Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">What You Don't Need to Worry About</h2>
          </div>

          <div className="space-y-6">
            {worries.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row items-center justify-between bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="text-lg text-slate-400 line-through decoration-rose-500 decoration-2 mb-2 md:mb-0">
                  "{item.worry}"
                </div>
                <div className="flex items-center text-emerald-400 font-bold">
                  <ArrowRight className="w-5 h-5 mr-3" />
                  {item.solution}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-xl font-medium text-blue-200">CampusGrid turns all of that into a guided system.</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight"
          >
            Ready to See What You're Eligible For?
          </motion.h2>
          <p className="text-xl text-blue-100 mb-12">Start with a free assessment. No commitment.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/dashboard"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all text-lg"
            >
              Start Free Assessment
            </Link>
            <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-lg">
              Request University Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center text-slate-900 mb-6">
                <Globe2 className="h-6 w-6 text-blue-600" />
                <span className="ml-2 text-xl font-bold">CAMPUSGRID</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering global education through integrated technology and intelligent insights. The OS for modern universities.
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><Link to="/features" className="hover:text-blue-600 transition-colors">All Features</Link></li>
                <li><Link to="/product" className="hover:text-blue-600 transition-colors">Product</Link></li>
                <li><Link to="/how-it-helps" className="hover:text-blue-600 transition-colors">How It Helps</Link></li>
                <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Legal</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 text-sm flex flex-col md:flex-row justify-between items-center text-slate-400">
            <p>&copy; 2024 CampusGrid Inc. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HowItHelpsPage;