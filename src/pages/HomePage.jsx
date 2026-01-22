import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  GraduationCap, 
  Building2, 
  ShieldCheck, 
  Globe2, 
  Zap, 
  BarChart3,
  Check,
  CheckCircle2,
  Database,
  AlertTriangle,
  UserMinus,
  X,
  Minus,
  Award,
  Users,
  LayoutGrid,
  MessagesSquare,
  PieChart,
  Code2,
  Cloud,
  FileText
} from 'lucide-react';
import DisclaimerSection from '@/components/DisclaimerSection';
import WhatWeAre from '@/components/WhatWeAre';
import DiscoveryInterface from '@/components/discovery/DiscoveryInterface';

const HomePage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const problemsSolutions = [
    {
      problem: "Regulation & Accountability Gaps",
      solutions: [
        "Removes reliance on unlicensed human agents",
        "Replaces discretionary advice with enforced AI workflows",
        "Creates a single, auditable system of record"
      ]
    },
    {
      problem: "Poor Counselling & Misinformation",
      solutions: [
        "Eliminates opinion-based counselling",
        "Uses prompt-based, evidence-backed data capture",
        "Forces academic, visa, and career alignment before application"
      ]
    },
    {
      problem: "Normalised Misinformation",
      solutions: [
        "Validates every claim against documents and rules",
        "Blocks progression when information is inconsistent",
        "Makes truth mandatory, not optional"
      ]
    },
    {
      problem: "Double Monetisation of Students",
      solutions: [
        "Removes agent commission bias from student decisions",
        "Introduces transparent, upfront student pricing",
        "Aligns revenue with outcomes, not placements"
      ]
    },
    {
      problem: "Pay-After-Visa Risk Models",
      solutions: [
        "Removes financial incentives for document fabrication",
        "Requires proof-backed inputs at every stage",
        "Prevents submission without verified readiness"
      ]
    },
    {
      problem: "Document Fabrication & Fraud",
      solutions: [
        "Automates document extraction and cross-checking",
        "Flags anomalies before any application is generated",
        "Prevents fabricated data from entering the system"
      ]
    },
    {
      problem: "Psychological Risk Normalisation",
      solutions: [
        "Clearly surfaces compliance risks in plain language",
        "Requires explicit student consent at submission stages",
        "Makes students aware of long-term consequences"
      ]
    },
    {
      problem: "Misuse of Student Visa Route",
      solutions: [
        "Enforces genuine academic intent checks",
        "Blocks random or unsuitable course placements",
        "Aligns study choices with background and outcomes"
      ]
    },
    {
      problem: "Damage to Institutions & Immigration Systems",
      solutions: [
        "Supplies only verified, compliance-ready applicants",
        "Reduces refusal risk through pre-submission checks",
        "Provides audit-ready evidence trails"
      ]
    },
    {
      problem: "Commission-Driven Academic Misalignment",
      solutions: [
        "Removes high-commission program prioritisation",
        "Uses eligibility and career fit as primary filters",
        "Optimises for student success, not short-term revenue"
      ]
    },
    {
      problem: "Ethical Agent Disadvantage",
      solutions: [
        "Removes agents entirely from the decision chain",
        "Levels the field through automation, not influence",
        "Eliminates unfair competition from fraudulent practices"
      ]
    },
    {
      problem: "Risk Dumped on Intermediaries",
      solutions: [
        "Shifts compliance to a rules-based system",
        "Preserves human oversight without human blame",
        "Creates shared accountability through audit logs"
      ]
    },
    {
      problem: "Regulatory Fragmentation",
      solutions: [
        "Encodes visa and admission rules as policy-as-code",
        "Applies updates instantly across the platform",
        "Ensures consistent interpretation of guidance"
      ]
    },
    {
      problem: "Visa Refusal Fallout",
      solutions: [
        "Identifies risk indicators before submission",
        "Prevents high-risk cases from progressing blindly",
        "Improves long-term approval and retention outcomes"
      ]
    },
    {
      problem: "Core Industry Gaps",
      solutions: [
        "Establishes a single source of truth",
        "Verifies eligibility before application",
        "Creates end-to-end accountability & aligns incentives"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation - Glassmorphism */}
      <nav className="fixed w-full top-0 z-50 transition-all duration-300 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center group">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg p-1.5 shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                   <Globe2 className="h-6 w-6 text-white group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight">CAMPUSGRID</span>
              </Link>
              <div className="hidden lg:flex items-center space-x-8">
                {['Features', 'Product', 'Solutions', 'How It Helps', 'Blog', 'Pricing'].map((item) => (
                  <Link 
                    key={item} 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative group py-2"
                  >
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="hidden sm:inline-flex items-center px-4 py-2 border border-slate-200 text-sm font-medium rounded-lg text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-all duration-300"
              >
                Log in
              </Link>
              <Link 
                to="/dashboard"
                className="btn-primary-gradient px-5 py-2.5 rounded-lg text-sm font-semibold shadow-blue-500/25 hover:shadow-blue-500/40"
              >
                Launch Platform
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Premium Visuals */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1614696131965-cc559b1ecad1')`,
              filter: 'brightness(0.8) contrast(1.1)'
            }}
          />
          {/* Advanced Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-50" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-blue-200 text-xs font-semibold tracking-wider mb-8 shadow-2xl hover:bg-white/10 transition-colors cursor-default"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              AGENTLESS | PROMPT-BASED | PREDICTIVE
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-blue-100 to-slate-400 drop-shadow-sm">
                CampusGrid
              </span>
            </h1>

            {/* Subheading */}
            <h2 className="text-xl md:text-3xl font-medium text-slate-200 mb-10 max-w-4xl mx-auto leading-relaxed tracking-wide font-light">
              Global Eligibility, Outcomes & Visa Pathway <br className="hidden md:block" />
              <span className="text-blue-300 font-semibold">Discovery System</span>
            </h2>
            
            {/* Value Prop Box */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="max-w-3xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl mb-12 hover:bg-white/10 transition-colors duration-500"
            >
              <p className="text-lg text-slate-300 font-light leading-relaxed">
                "Stop guessing. Start knowing. Our AI-driven system assesses your profile against 
                <span className="text-white font-semibold"> global immigration rules</span>, 
                <span className="text-white font-semibold"> university criteria</span>, and 
                <span className="text-white font-semibold"> career data </span> 
                to build your perfect study abroad plan."
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center w-full"
            >
              <button className="btn-primary-gradient px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-blue-900/20 w-full sm:w-auto min-w-[200px]">
                Start Free Assessment
              </button>
              <button className="px-8 py-4 rounded-xl text-lg font-semibold bg-white/10 text-white backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto min-w-[200px]">
                Book University Demo
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-400 font-medium tracking-widest uppercase">Explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent" />
        </motion.div>
      </section>
      
      {/* Discovery Interface Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden" id="discovery">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div {...fadeInUp}>
             <span className="text-blue-600 font-bold tracking-wider uppercase text-xs bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 shadow-sm">AI Powered Assessment</span>
             <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-6 mb-6 tracking-tight">Discover Your Eligibility</h2>
             <p className="text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
               Answer 20 quick questions to get a comprehensive report on your admission chances, visa risk, scholarship eligibility, and ROI.
             </p>
          </motion.div>
        </div>

        <DiscoveryInterface />
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DisclaimerSection variant="default" />
        </div>
      </section>

      {/* Problems & Solutions Section - Premium Cards */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Headings */}
          <div className="text-center max-w-5xl mx-auto mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-slate-900 mb-10 leading-tight tracking-tight"
            >
              "CampusGrid is a single, AI-based international education platform that automates 90% of the recruitment, application, and visa-readiness journey directly for students."
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg font-medium text-blue-700 bg-blue-50/80 backdrop-blur-sm inline-block px-8 py-3 rounded-full border border-blue-100 shadow-sm"
            >
              Each point is framed as "Problem → <span className="font-bold">✔ CampusGrid Solves This</span>"
            </motion.p>
          </div>

          {/* Grid */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          >
            {problemsSolutions.map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
                }}
                className="group bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-slate-100 relative overflow-hidden hover:-translate-y-1"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex items-start justify-between mb-6">
                  <h3 className="font-bold text-xl text-slate-900 pr-4 leading-tight">{item.problem}</h3>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Check className="w-5 h-5 text-emerald-600 stroke-[3px]" />
                  </div>
                </div>
                
                <ul className="space-y-4">
                  {item.solutions.map((solution, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-600 leading-relaxed">
                      <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Are / What We Are Not Section */}
      <WhatWeAre />

      {/* Quick Feature Highlights - Premium Cards */}
      <section className="py-32 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Why CampusGrid is Different</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 font-light">
              We don't just track applications. We provide deep intelligence across the entire student lifecycle with human-in-the-loop decision support.
            </p>
            <Link 
              to="/features"
              className="inline-flex items-center font-bold text-blue-600 hover:text-blue-700 transition-colors group text-lg"
            >
              Explore all features <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: Zap,
                title: "Real-time Intelligence",
                description: "Live insights into student intent, application velocity, and risk indicators to support compliant decision-making.",
                color: "text-amber-600",
                bg: "bg-amber-50"
              },
              {
                icon: ShieldCheck,
                title: "Compliance Decision Support",
                description: "Stay ahead of regulatory changes with decision support tools based on published GOV.UK guidance and risk flagging.",
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                icon: BarChart3,
                title: "Predictive Outcomes",
                description: "Use historical data to identify patterns in student success, retention rates, and graduate outcomes.",
                color: "text-purple-600",
                bg: "bg-purple-50"
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Architecture - Dark Theme */}
      <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
        {/* Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-blue-900/20 blur-[100px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-blue-400 font-bold tracking-wider uppercase text-sm border border-blue-900/50 bg-blue-900/20 px-4 py-1.5 rounded-full">Platform Architecture</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-8 mb-8 tracking-tight">How CampusGrid Is Structured</h2>
            <p className="text-slate-400 text-xl font-light">
              Four powerful module groups working in perfect harmony to power your institution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {[
              {
                title: "Student & Applications",
                icon: GraduationCap,
                desc: "Manage the entire student journey from initial enquiry to enrolment with a unified application portal.",
                features: ["Unified Application Portal", "Document Management", "Offer Generation"],
                color: "text-blue-400",
                bg: "bg-blue-500/10",
                border: "border-blue-500/20"
              },
              {
                title: "Compliance & Governance",
                icon: ShieldCheck,
                desc: "Mitigate risk with decision support tools, audit trails, and real-time regulatory reporting based on GOV.UK guidance.",
                features: ["Risk Indicator Engine", "Audit Trails", "Regulatory Reporting"],
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/20"
              },
              {
                title: "Communication & Automation",
                icon: MessagesSquare,
                desc: "Engage students at scale with omni-channel messaging, automated drip campaigns, and AI chatbots.",
                features: ["Omni-channel Inbox", "Drip Campaigns", "Chatbots"],
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/20"
              },
              {
                title: "Analytics & Intelligence",
                icon: PieChart,
                desc: "Make data-driven decisions with predictive modeling, custom dashboards, and market trend analysis.",
                features: ["Predictive Modelling", "Custom Dashboards", "Market Trends"],
                color: "text-purple-400",
                bg: "bg-purple-500/10",
                border: "border-purple-500/20"
              }
            ].map((module, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-slate-900/50 backdrop-blur-md rounded-3xl p-10 border ${module.border} hover:border-opacity-50 transition-colors group hover:-translate-y-2 duration-300 flex flex-col hover:bg-slate-900`}
              >
                <div className={`w-14 h-14 rounded-2xl ${module.bg} ${module.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  <module.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{module.title}</h3>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed flex-grow font-light">
                  {module.desc}
                </p>
                <div className="pt-8 border-t border-slate-800">
                  <ul className="space-y-4">
                    {module.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-slate-300 text-sm font-medium">
                        <div className={`w-2 h-2 rounded-full ${module.color.replace('text-', 'bg-')} mr-3 opacity-80 shadow-[0_0_10px_currentColor]`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Clean & Professional */}
      <footer className="bg-white border-t border-slate-200 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center text-slate-900 mb-6">
                <div className="bg-blue-600 rounded-lg p-1 mr-2">
                  <Globe2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight">CAMPUSGRID</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Empowering global education through integrated technology and intelligent insights. Decision support for modern universities.
              </p>
              <div className="flex gap-4">
                 {/* Social placeholders could go here */}
              </div>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider">Platform</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link to="/features" className="hover:text-blue-600 transition-colors">All Features</Link></li>
                <li><Link to="/product" className="hover:text-blue-600 transition-colors">Product</Link></li>
                <li><Link to="/how-it-helps" className="hover:text-blue-600 transition-colors">How It Helps</Link></li>
                <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider">Resources</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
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

export default HomePage;