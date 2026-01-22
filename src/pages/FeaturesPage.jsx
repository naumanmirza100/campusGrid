import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe2, 
  ShieldCheck, 
  Zap, 
  FileText, 
  BarChart3, 
  MessageCircle, 
  Compass, 
  Landmark, 
  Award, 
  Clock, 
  Briefcase, 
  Home,
  CheckCircle2,
  ArrowRight,
  Globe,
  Building2,
  Search,
  BookOpen,
  Star,
  Map,
  PieChart
} from 'lucide-react';
import UKStudentJourney from '@/components/UKStudentJourney';

const featuresData = [
  {
    id: 1,
    name: "Predictive Lead Scoring",
    icon: Zap,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-100",
    what: "Uses machine learning to score student inquiries based on likelihood to convert.",
    useCase: "Admissions teams prioritizing thousands of incoming inquiries during peak season.",
    why: "Optimizes team time by focusing effort on students most likely to enroll."
  },
  {
    id: 2,
    name: "Compliance Decision Support",
    icon: ShieldCheck,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-100",
    what: "Supports verification of student documents against published GOV.UK guidance.",
    useCase: "Instantly flagging a bank statement that doesn't meet the 28-day funds requirement.",
    why: "Supports compliant decision-making and protects the institution's license."
  },
  {
    id: 3,
    name: "Unified Communication Hub",
    icon: MessageCircle,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-100",
    what: "Omni-channel messaging platform integrating WhatsApp, Email, and SMS.",
    useCase: "Nudging a student to submit missing documents via their preferred chat app.",
    why: "Increases response rates and speeds up application velocity."
  },
  {
    id: 4,
    name: "Visa Risk Indicator",
    icon: Compass,
    color: "text-violet-600",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-100",
    what: "A risk indicator model that flags potential visa refusal risks before the CAS is issued.",
    useCase: "Screening high-risk applicants before offering a place to minimize refusal rates.",
    why: "Safeguards your license to recruit international students."
  },
  {
    id: 5,
    name: "Dynamic Offer Generation",
    icon: FileText,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    borderColor: "border-rose-100",
    what: "Instantly generates unconditional or conditional offer letters as PDF documents.",
    useCase: "Sending a branded offer letter minutes after an admissions decision is made.",
    why: "Drastically improves 'time-to-offer', a key metric in securing top talent."
  },
  {
    id: 6,
    name: "Pre-Arrival Onboarding Portal",
    icon: Home,
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-100",
    what: "Interactive checklist and guide for students preparing to travel and settle.",
    useCase: "Guiding students through housing booking, flight details, and airport pickup.",
    why: "Reduces 'melt' (students who accept offers but don't show up) and culture shock."
  },
  {
    id: 7,
    name: "Retention Risk Monitoring",
    icon: Clock,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-100",
    what: "Flags enrolled students showing signs of academic or social disengagement.",
    useCase: "Identifying a student who has missed 3 consecutive seminars for early intervention.",
    why: "Improves student retention rates and protects tuition revenue."
  },
  {
    id: 8,
    name: "Alumni & Career Outcomes",
    icon: Briefcase,
    color: "text-slate-600",
    bgColor: "bg-slate-100",
    borderColor: "border-slate-200",
    what: "Tracks post-graduation employment status and salary data.",
    useCase: "Generating reports on 'Graduate Employability' for marketing and rankings.",
    why: "Demonstrates ROI to prospective students and regulators."
  },
  {
    id: 9,
    name: "Financial Aid Optimizer",
    icon: Landmark,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-100",
    what: "Matches students to eligible scholarships and manages financial aid budgets.",
    useCase: "Strategically allocating limited scholarship funds to maximize yield.",
    why: "Ensures financial aid is used effectively to drive enrollment goals."
  },
  {
    id: 10,
    name: "Global Market Intelligence",
    icon: Globe2,
    color: "text-sky-600",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-100",
    what: "Real-time dashboard showing trends in source markets and competitor activity.",
    useCase: "Deciding which country to target for the next recruitment roadshow.",
    why: "Enables data-backed strategic decisions rather than gut-feeling planning."
  },
  {
    id: 11,
    name: "Application Velocity Tracker",
    icon: BarChart3,
    color: "text-fuchsia-600",
    bgColor: "bg-fuchsia-50",
    borderColor: "border-fuchsia-100",
    what: "Measures the time-in-stage for every application to identify bottlenecks.",
    useCase: "Spotting that 'Faculty Review' is taking 2 weeks longer than average.",
    why: "Improves operational efficiency and applicant experience."
  },
  {
    id: 12,
    name: "Scholarship & Award Matching",
    icon: Award,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-100",
    what: "Automatically suggests relevant scholarships to applicants based on their profile.",
    useCase: "Boosting conversion of high-achieving students by proactively offering aid.",
    why: "Increases diversity and quality of the student body."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 15
    }
  }
};

const FeaturesPage = () => {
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
                <Link to="/features" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">Features</Link>
                <Link to="/product" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Product</Link>
                <Link to="/solutions" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Solutions</Link> 
                <Link to="/how-it-helps" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How It Helps</Link>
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

      {/* Hero & Features Grid Section */}
      <div className="pt-32 pb-24 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />
        <div className="absolute top-40 right-0 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl -z-10" />
        <div className="absolute top-60 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-600 text-sm font-medium mb-8">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                Powering the Next Generation of Education
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                All the tools you need to <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">scale student success.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Discover the 12 core capabilities that make CampusGrid the most complete operating system for modern international education.
              </p>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuresData.map((feature) => (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                {/* Top Colored Line */}
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${feature.bgColor.replace('bg-', 'from-').replace('50', '500')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3.5 rounded-xl ${feature.bgColor} ${feature.color} ring-1 ring-inset ${feature.borderColor}`}>
                      <feature.icon className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-slate-400 transition-colors">0{feature.id}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6 text-[15px]">
                    {feature.what}
                  </p>

                  <div className="space-y-4 pt-6 border-t border-slate-100">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        <Briefcase className="w-3 h-3" /> Use Case
                      </div>
                      <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
                        "{feature.useCase}"
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-auto px-8 pb-8">
                   <div className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                        Impact
                      </div>
                      <p className="text-sm font-medium text-slate-800 leading-snug">
                        {feature.why}
                      </p>
                    </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Solutions Lifecycle Section */}
      <section className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <UKStudentJourney />
      </section>

      {/* Public Institution Directory */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="mb-16">
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Public Institution Directory</h2>
             <div className="h-1 w-24 bg-blue-600 rounded-full mb-6"></div>
             <p className="text-lg text-slate-600 max-w-3xl">
               Turning administrative data into a powerful public-facing marketing engine for every partner institution.
             </p>
           </div>

           <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Column: Strategy & Comparison */}
              <div className="space-y-8">
                {/* Competitor Context */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">The Industry Standard</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Competitors offer basic directories with static "brochure" pages.
                  </p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-slate-100 text-slate-500 text-xs rounded border border-slate-200">Static Data</span>
                    <span className="px-2 py-1 bg-slate-100 text-slate-500 text-xs rounded border border-slate-200">Basic Filters</span>
                  </div>
                </motion.div>

                {/* CampusGrid Approach */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="bg-white p-8 rounded-2xl border-l-4 border-blue-600 shadow-lg relative overflow-hidden"
                >
                   <div className="absolute top-0 right-0 p-8 opacity-5">
                      <Building2 className="w-40 h-40 text-blue-600" />
                   </div>
                   <div className="relative z-10">
                     <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">The CampusGrid Advantage</h3>
                     </div>
                     <p className="text-slate-600 text-sm leading-relaxed mb-6">
                       We leverage the rich data already in our system to auto-generate dynamic public microsites. No manual updating required—when a course is added to the backend, it appears on the public directory instantly.
                     </p>
                     
                     <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          { icon: BookOpen, label: "Programs Offered", desc: "Live course catalog" },
                          { icon: PieChart, label: "Diversity Metrics", desc: "Student body demographics" },
                          { icon: Globe, label: "Global Reach", desc: "Showcase campus locations" },
                          { icon: Star, label: "Student Ratings", desc: "Verified student feedback" }
                        ].map((feature, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <feature.icon className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">{feature.label}</h4>
                              <p className="text-xs text-slate-500">{feature.desc}</p>
                            </div>
                          </div>
                        ))}
                     </div>
                   </div>
                </motion.div>
              </div>

              {/* Right Column: Visual Integration */}
              <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="flex flex-col justify-center"
              >
                 <div className="bg-slate-900 rounded-2xl p-1 shadow-2xl">
                    <div className="bg-slate-800 rounded-xl overflow-hidden">
                       {/* Mock Browser Header */}
                       <div className="bg-slate-900 px-4 py-3 flex items-center gap-4 border-b border-slate-700">
                          <div className="flex gap-1.5">
                             <div className="w-3 h-3 rounded-full bg-red-500/80" />
                             <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                             <div className="w-3 h-3 rounded-full bg-green-500/80" />
                          </div>
                          <div className="flex-1 bg-slate-800 rounded px-3 py-1 text-xs text-slate-400 font-mono text-center">
                             campusgrid.com/directory
                          </div>
                       </div>

                       {/* Mock Content */}
                       <div className="p-6 bg-slate-50">
                          {/* Navigation Mock */}
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                             <Map className="w-4 h-4" /> Navigation Integration
                          </div>

                          <div className="space-y-4">
                             <div className="flex gap-2">
                                <div className="px-3 py-1.5 bg-white border border-slate-200 rounded text-xs font-medium text-slate-600 shadow-sm">Institutions</div>
                                <ArrowRight className="w-4 h-4 text-slate-400 mt-1" />
                                <div className="px-3 py-1.5 bg-blue-600 border border-blue-600 rounded text-xs font-medium text-white shadow-sm">Directory</div>
                             </div>

                             <div className="grid grid-cols-3 gap-2 mt-4">
                                <div className="bg-white p-3 rounded border border-slate-200 text-center">
                                   <Globe className="w-5 h-5 mx-auto text-blue-500 mb-1" />
                                   <span className="text-[10px] font-bold text-slate-600">By Country</span>
                                </div>
                                <div className="bg-white p-3 rounded border border-slate-200 text-center">
                                   <BookOpen className="w-5 h-5 mx-auto text-purple-500 mb-1" />
                                   <span className="text-[10px] font-bold text-slate-600">By Course</span>
                                </div>
                                <div className="bg-white p-3 rounded border border-slate-200 text-center">
                                   <Star className="w-5 h-5 mx-auto text-amber-500 mb-1" />
                                   <span className="text-[10px] font-bold text-slate-600">By Ranking</span>
                                </div>
                             </div>

                             {/* Preview Card */}
                             <div className="mt-6 bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
                                <div className="flex items-center gap-3 mb-3">
                                   <div className="w-10 h-10 bg-indigo-100 rounded flex items-center justify-center text-indigo-700 font-bold text-lg">U</div>
                                   <div>
                                      <div className="h-4 w-32 bg-slate-200 rounded mb-1" />
                                      <div className="h-2 w-20 bg-slate-100 rounded" />
                                   </div>
                                </div>
                                <div className="flex gap-2 mb-3">
                                   <div className="h-6 w-16 bg-blue-50 rounded" />
                                   <div className="h-6 w-16 bg-green-50 rounded" />
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded mb-2" />
                                <div className="h-2 w-2/3 bg-slate-100 rounded" />
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </motion.div>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="pb-24 pt-10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl transform rotate-1 opacity-20 blur-xl"></div>
               <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-10 md:p-20 text-white overflow-hidden shadow-2xl">
                 {/* Decorative background pattern */}
                 <div className="absolute top-0 right-0 p-12 opacity-10">
                   <Globe2 className="w-64 h-64 text-white transform rotate-12" />
                 </div>
                 
                 <div className="relative z-10 max-w-3xl mx-auto text-center">
                   <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">Ready to transform your institution?</h2>
                   <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                     Join over 200+ global institutions using CampusGrid to drive recruitment, ensure compliance, and boost student success.
                   </p>
                   <div className="flex flex-col sm:flex-row gap-4 justify-center">
                     <Link 
                       to="/dashboard"
                       className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 font-bold text-lg rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-white/20 hover:-translate-y-1"
                     >
                       Get Started Today
                     </Link>
                     <Link to="/pricing" className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-lg rounded-xl hover:bg-white/10 transition-all backdrop-blur-sm">
                       View Pricing
                       <ArrowRight className="ml-2 w-5 h-5" />
                     </Link>
                   </div>
                 </div>
               </div>
            </motion.div>
         </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-20">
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
                <li><a href="#" className="hover:text-blue-600 transition-colors">Compliance</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Student Success</a></li>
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

export default FeaturesPage;