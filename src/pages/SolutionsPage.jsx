import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe2, 
  Building2, 
  Users, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Zap,
  Code2,
  FileText,
  Clock,
  AlertTriangle,
  Database,
  Lock,
  Workflow,
  Laptop,
  MessageSquare,
  Search,
  PieChart,
  Server,
  Key,
  ChevronDown,
  Check,
  X,
  CreditCard,
  Briefcase,
  FileSearch,
  School,
  Landmark,
  UserCheck,
  CalendarCheck,
  Smartphone,
  LayoutDashboard,
  Circle,
  PoundSterling,
  BookOpen,
  Filter
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const SolutionsPage = () => {
  const [activeTab, setActiveTab] = useState("students");

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const stakeholders = [
    { id: "students", label: "Students", icon: GraduationCap },
    { id: "institutions", label: "Institutions", icon: School },
    { id: "compliance", label: "Compliance & UKVI", icon: Landmark },
    { id: "admissions", label: "Admissions Teams", icon: FileSearch },
  ];

  const content = {
    students: {
      hero: {
        title: "Your Journey, Simplified",
        subtitle: "From your first search to your first day on campus, we guide you every step of the way with transparency and speed.",
        stats: [
          { value: "Instant", label: "Application Status" },
          { value: "100%", label: "Document Clarity" },
          { value: "24/7", label: "Digital Support" }
        ]
      },
      detailedFeatures: [
        {
          category: "Discovery & Application",
          items: [
            { name: "Course Search Engine", desc: "Filter thousands of programs by eligibility, budget, and career goals.", icon: Search },
            { name: "One-Click Apply", desc: "Create a single profile and apply to multiple universities without re-entering data.", icon: Smartphone },
            { name: "Document Vault", desc: "Securely store transcripts, passports, and test scores in one digital wallet.", icon: Lock }
          ]
        },
        {
          category: "Tracking & Guidance",
          items: [
            { name: "Real-Time Timeline", desc: "Visual progress bar showing exactly where your application is (e.g., 'Under Academic Review').", icon: Clock },
            { name: "Automated Nudges", desc: "Smart reminders for missing documents, interview slots, or deposit deadlines.", icon: Zap },
            { name: "Interview Prep", desc: "Access to mock interview tools and guides for credibility interviews.", icon: MessageSquare }
          ]
        },
        {
          category: "Post-Offer Support",
          items: [
            { name: "Visa Assistance", desc: "Step-by-step guidance through the visa application process specific to UK Student route.", icon: Globe2 },
            { name: "Payment Gateway", desc: "Pay tuition fees securely in your local currency with transparent exchange rates.", icon: CreditCard },
            { name: "Peer Networking", desc: "Connect with future classmates before you arrive on campus.", icon: Users }
          ]
        }
      ]
    },
    institutions: {
      hero: {
        title: "Strategic Enrollment Management",
        subtitle: "The complete platform for universities to diversify intake, streamline operations, and ensure student quality.",
        stats: [
          { value: "360°", label: "Ecosystem View" },
          { value: "40%", label: "Cost Reduction" },
          { value: "150+", label: "Source Markets" }
        ]
      },
      detailedFeatures: [
        {
          category: "Recruitment & Marketing",
          items: [
            { name: "Global Reach", desc: "Access and manage applications from around the world from a single portal.", icon: Globe2 },
            { name: "Listing Management", desc: "Update course details, fees, and intakes instantly across the entire marketplace.", icon: School },
            { name: "Diversity Controls", desc: "Set caps per nationality or region to ensure a balanced international cohort.", icon: Users }
          ]
        },
        {
          category: "Admissions Operations",
          items: [
            { name: "Centralized Inbox", desc: "All applications from all channels in one queue.", icon: Database },
            { name: "Auto-Routing", desc: "Route applications to specific teams based on region, faculty, or risk level.", icon: Workflow },
            { name: "Decision Support", desc: "AI-assisted summaries highlighting key decision factors and risks.", icon: Zap }
          ]
        },
        {
          category: "Institutional Insight",
          items: [
            { name: "Predictive Analytics", desc: "Forecast enrollment numbers and revenue based on pipeline data.", icon: BarChart3 },
            { name: "Competitor Benchmarking", desc: "See how your course popularity compares to market trends.", icon: Search },
            { name: "Yield Management", desc: "Track conversion at every stage to identify bottlenecks.", icon: PieChart }
          ]
        }
      ]
    },
    compliance: {
      hero: {
        title: "Robust Compliance & UKVI Protection",
        subtitle: "Safeguard your sponsor license with 'Compliance-as-Code' technology that enforces regulations automatically.",
        stats: [
          { value: "Zero", label: "Compliance Breaches" },
          { value: "100%", label: "Audit Readiness" },
          { value: "Auto", label: "CAS Issuance" }
        ]
      },
      detailedFeatures: [
        {
          category: "Risk Management",
          items: [
            { name: "Document Forensics", desc: "Automated detection of forged financial documents and transcripts.", icon: Search },
            { name: "Risk Scoring Engine", desc: "Assigns risk scores based on nationality, study gap, age, and interview performance.", icon: AlertTriangle },
            { name: "Credibility Interviews", desc: "Built-in video interview platform with sentiment analysis and proctoring.", icon: UserCheck }
          ]
        },
        {
          category: "Regulatory Workflows",
          items: [
            { name: "CAS Eligibility Shield", desc: "Prevents issuance of visa documents until all mandatory checks are passed.", icon: ShieldCheck },
            { name: "Policy Engine", desc: "Update rules centrally (e.g., 'Maintenance Funds increased') and enforce instantly.", icon: Code2 },
            { name: "Refusal Monitoring", desc: "Automatically flag applications with high risk of visa refusal.", icon: EyeIcon }
          ]
        },
        {
          category: "Audit & Reporting",
          items: [
            { name: "One-Click Audit", desc: "Export full student files including decision logs, emails, and documents for inspectors.", icon: FileText },
            { name: "Visa Refusal Tracking", desc: "Detailed analytics on refusal reasons to adjust recruitment strategy.", icon: BarChart3 },
            { name: "eVisa Status Verification", desc: "Manage enrollment verification and digital status checks seamlessly.", icon: CheckCircle2 }
          ]
        }
      ]
    },
    admissions: {
      hero: {
        title: "Supercharged Admissions Teams",
        subtitle: "Eliminate manual data entry and email ping-pong. Focus on making quality decisions faster.",
        stats: [
          { value: "60%", label: "Faster Turnaround" },
          { value: "Zero", label: "Email Backlog" },
          { value: "Auto", label: "Document Sort" }
        ]
      },
      detailedFeatures: [
        {
          category: "Workflow Automation",
          items: [
            { name: "Smart Screening", desc: "Auto-reject clearly ineligible applications before human review.", icon: FilterIcon },
            { name: "Document Classification", desc: "AI automatically labels and sorts uploaded documents into correct folders.", icon: FileSearch },
            { name: "Template Engine", desc: "Generate offer letters and CAS statements with dynamic data fields instantly.", icon: FileText }
          ]
        },
        {
          category: "Communication Hub",
          items: [
            { name: "Unified Messenger", desc: "Chat with students directly within the application record context.", icon: MessageSquare },
            { name: "Bulk Communications", desc: "Send status updates or requests for info to hundreds of applicants at once.", icon: Zap },
            { name: "Activity Log", desc: "Full history of every interaction, status change, and internal note.", icon: Clock }
          ]
        },
        {
          category: "Task Management",
          items: [
            { name: "Personal Workqueues", desc: "Clear 'To-Do' lists for each admissions officer prioritized by urgency.", icon: ListChecksIcon },
            { name: "SLA Tracking", desc: "Visual indicators for applications approaching turnaround time limits.", icon: TimerIcon },
            { name: "Internal Collaboration", desc: "Tag colleagues for second opinions or specialized reviews (e.g., Faculty).", icon: Users }
          ]
        }
      ]
    }
  };

  const comparisonData = [
    { feature: "Multi-University Applications", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Personal Statement Builder", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Reference Management", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Clearing/Available Courses Search", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Track Application Status", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Direct University Communication", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Offer Acceptance/Decline", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Results Processing & Confirmation", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Career Quiz/Course Matching", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Event & Open Day Booking", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Accommodation Search", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Apprenticeship Search", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Point Calculation (Tariff Points)", ucas: "present", campus: "advanced", type: "core" },
    { feature: "Full Lifecycle Management", ucas: "missing", campus: "advanced", type: "unique" },
    { feature: "Detailed Profile & Risk Assessment", ucas: "missing", campus: "advanced", type: "unique" },
    { feature: "Financial Compliance Engine", ucas: "missing", campus: "advanced", type: "unique" },
    { feature: "Refusal Handling & Planning", ucas: "missing", campus: "advanced", type: "unique" },
    { feature: "Wellbeing & Safeguarding", ucas: "missing", campus: "advanced", type: "unique" },
    { feature: "Risk & Retention Analytics", ucas: "missing", campus: "advanced", type: "unique" },
    // Removed Ethical Recruitment Enforcement as it's agent related
  ];

  const platformWideFeatures = [
    { name: "Global Infrastructure", desc: "Hosted on enterprise-grade cloud with CDN for fast access worldwide.", icon: Server },
    { name: "Bank-Grade Security", desc: "SOC2 Type II compliant, AES-256 encryption, and GDPR ready.", icon: Lock },
    { name: "Open API", desc: "RESTful and GraphQL APIs to connect with any SIS, CRM, or Finance system.", icon: Code2 },
    { name: "Mobile First", desc: "Fully responsive design for access on any device, anywhere.", icon: Smartphone }
  ];

  const scholarshipCards = [
    {
      heading: "One Search, All Funding",
      subDesc: [
        "Brings together scholarships from UK universities, trusts, charities, and institutional awards",
        "Replaces scattered web pages and static lists with a single source",
        "Keeps funding information current and consistent"
      ],
      icon: Search,
      color: "bg-blue-100 text-blue-600",
      borderColor: "border-blue-200"
    },
    {
      heading: "Eligibility That Makes Sense",
      subDesc: [
        "Matches scholarships to nationality, course, intake, and fee status",
        "Removes options students cannot apply for",
        "Clearly shows why each scholarship is relevant"
      ],
      icon: Filter,
      color: "bg-emerald-100 text-emerald-600",
      borderColor: "border-emerald-200"
    },
    {
      heading: "Faster Funding Decisions",
      subDesc: [
        "Instantly narrows hundreds of awards to a short, usable list",
        "Highlights conditions, deadlines, and award limits",
        "Helps students and institutions act before opportunities are missed"
      ],
      icon: Zap,
      color: "bg-amber-100 text-amber-600",
      borderColor: "border-amber-200"
    }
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
                <Link to="/solutions" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">Solutions</Link>
                <Link to="/how-it-helps" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How It Helps</Link>
                <Link to="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Blog</Link>
                <Link to="/pricing" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Pricing</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600">Log in</Link>
              <Link to="/dashboard" className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm transition-all">Get Started</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Hero */}
      <section className="pt-32 pb-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-full bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-bold mb-6 backdrop-blur-sm"
          >
            All the tools you need to scale student success to
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight"
          >
            One Platform. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Every Stakeholder Empowered.</span>
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            From application to enrollment, CampusGrid connects the dots between students and institutions with specialized tools for every role.
          </p>
        </div>
      </section>

      {/* Stakeholder Tabs */}
      <section className="py-12 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            
            {/* Tab Navigation */}
            <div className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-slate-200 pb-4 mb-12 -mx-4 px-4 md:mx-0 md:px-0 pt-4">
              <TabsList className="flex w-full justify-start md:justify-center overflow-x-auto p-1 bg-slate-100/50 rounded-xl no-scrollbar">
                {stakeholders.map((s) => (
                  <TabsTrigger 
                    key={s.id} 
                    value={s.id}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-blue-600 transition-all min-w-[180px] md:min-w-0 flex-shrink-0"
                  >
                    <s.icon className="w-4 h-4" />
                    {s.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Content Generation */}
            {Object.keys(content).map((key) => {
              const data = content[key];
              return (
                <TabsContent key={key} value={key} className="space-y-24 animate-in fade-in slide-in-from-bottom-4 duration-500 focus-visible:outline-none">
                  
                  {/* Stakeholder Hero */}
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">{data.hero.title}</h2>
                      <p className="text-lg text-slate-600 leading-relaxed mb-8">{data.hero.subtitle}</p>
                      <div className="grid grid-cols-3 gap-6">
                        {data.hero.stats.map((stat, i) => (
                          <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                            <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                            <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-purple-600/10 rounded-3xl transform rotate-3 scale-105"></div>
                      <div className="bg-white p-2 rounded-3xl shadow-xl border border-slate-200 relative overflow-hidden">
                         <img 
                           src={
                             key === 'institutions' ? "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80" :
                             key === 'students' ? "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80" :
                             key === 'compliance' ? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80" :
                             "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80"
                           } 
                           alt={`${key} interface`}
                           className="rounded-2xl w-full h-auto object-cover aspect-video"
                         />
                      </div>
                    </div>
                  </div>

                  {/* Detailed Feature Breakdown */}
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-12 text-center">
                      Specialized Features for {stakeholders.find(s => s.id === key)?.label}
                    </h3>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {data.detailedFeatures.map((category, idx) => (
                        <div key={idx} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow duration-300">
                          <h4 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200 flex items-center">
                            {idx === 0 && <span className="bg-blue-100 p-2 rounded-lg mr-3 text-blue-600"><Briefcase className="w-5 h-5" /></span>}
                            {idx === 1 && <span className="bg-emerald-100 p-2 rounded-lg mr-3 text-emerald-600"><Zap className="w-5 h-5" /></span>}
                            {idx === 2 && <span className="bg-purple-100 p-2 rounded-lg mr-3 text-purple-600"><BarChart3 className="w-5 h-5" /></span>}
                            {category.category}
                          </h4>
                          <ul className="space-y-6">
                            {category.items.map((feature, i) => (
                              <li key={i} className="flex gap-4 group">
                                <div className="mt-1 flex-shrink-0">
                                  <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                                    <feature.icon className="w-4 h-4" />
                                  </div>
                                </div>
                                <div>
                                  <h5 className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">{feature.name}</h5>
                                  <p className="text-sm text-slate-600 leading-relaxed mt-1">{feature.desc}</p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Connector */}
                  <div className="flex justify-center">
                     <div className="w-px h-16 bg-gradient-to-b from-slate-200 to-transparent"></div>
                  </div>

                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </section>

      {/* UK Scholarships Simplified Section */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">UK Scholarships, Simplified</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We make funding transparent and accessible by connecting students with relevant financial support opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {scholarshipCards.map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center mb-6`}>
                  <card.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {card.heading}
                </h3>
                <ul className="space-y-3">
                  {card.subDesc.map((desc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${card.color.split(' ')[0].replace('bg-', 'bg-').replace('100', '500')} shrink-0`} />
                      <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose CampusGrid?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              While traditional platforms focus on applications, CampusGrid manages the entire student lifecycle, compliance, and retention.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 bg-slate-50 border-b border-slate-200">
              <div className="col-span-6 md:col-span-6 p-6 font-bold text-slate-700 uppercase tracking-wider text-sm">Feature</div>
              <div className="col-span-3 md:col-span-3 p-6 text-center font-bold text-slate-500 uppercase tracking-wider text-sm border-l border-slate-200">UCAS</div>
              <div className="col-span-3 md:col-span-3 p-6 text-center font-bold text-blue-600 uppercase tracking-wider text-sm bg-blue-50/50 border-l border-blue-100">CampusGrid</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-slate-100">
              {comparisonData.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 hover:bg-slate-50/30 transition-colors group">
                  <div className="col-span-6 md:col-span-6 p-4 md:p-6 flex items-center">
                    <span className={`font-medium ${row.type === 'unique' ? 'text-blue-900 font-semibold' : 'text-slate-700'}`}>
                      {row.feature}
                      {row.type === 'unique' && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">Unique</span>}
                    </span>
                  </div>
                  
                  {/* UCAS Column */}
                  <div className="col-span-3 md:col-span-3 p-4 md:p-6 flex justify-center items-center border-l border-slate-200 bg-slate-50/10">
                    {row.ucas === 'present' ? (
                      <CheckCircle2 className="w-6 h-6 text-slate-400 fill-slate-200" /> // Changed from Circle to CheckCircle2
                    ) : (
                      <X className="w-6 h-6 text-red-300" />
                    )}
                  </div>

                  {/* CampusGrid Column */}
                  <div className="col-span-3 md:col-span-3 p-4 md:p-6 flex justify-center items-center border-l border-blue-100 bg-blue-50/20 group-hover:bg-blue-50/40 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 fill-emerald-100" />
                  </div>
                </div>
              ))}
            </div>

            {/* Table Legend & Footer */}
            <div className="bg-slate-50 p-6 border-t border-slate-200 grid md:grid-cols-2 gap-8">
              <div className="flex flex-wrap gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-100" />
                  <span>CampusGrid: Advanced Feature</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-slate-400 fill-slate-200" /> {/* Changed from Circle to CheckCircle2 */}
                  <span>UCAS: Shared Feature</span> {/* Updated description */}
                </div>
                <div className="flex items-center gap-2">
                  <X className="w-5 h-5 text-red-300" />
                  <span>UCAS: Not Available</span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-medium text-slate-900 mb-1">
                  <span className="text-emerald-600 font-bold">18/18</span> Features Covered by CampusGrid
                </p>
                <p className="text-xs text-slate-500">vs 13/18 for UCAS (Application-focused)</p>
              </div>
            </div>
          </div>

          {/* Comparison Summary Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
             <div className="bg-slate-50 rounded-xl p-8 border border-slate-200">
               <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                 <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mr-3 text-slate-600 text-sm">vs</span>
                 Traditional Platforms (e.g. UCAS)
               </h3>
               <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                 Excellent for the initial application phase, covering 13 core features. Primarily focused on domestic recruitment and basic application processing.
               </p>
               <ul className="space-y-3">
                 <li className="flex items-center text-sm text-slate-500">
                   <Check className="w-4 h-4 mr-2 text-slate-400" /> Application Processing
                 </li>
                 <li className="flex items-center text-sm text-slate-500">
                   <Check className="w-4 h-4 mr-2 text-slate-400" /> Course Search
                 </li>
                 <li className="flex items-center text-sm text-red-400">
                   <X className="w-4 h-4 mr-2" /> No Post-Enrollment Retention Tools
                 </li>
               </ul>
             </div>

             <div className="bg-blue-600 rounded-xl p-8 border border-blue-500 text-white shadow-xl">
               <h3 className="text-lg font-bold mb-4 flex items-center">
                 <Globe2 className="w-6 h-6 mr-3 text-blue-200" />
                 The CampusGrid Advantage
               </h3>
               <p className="text-blue-100 mb-6 text-sm leading-relaxed">
                 A complete end-to-end operating system. In addition to all standard application features, we provide 7 critical modules for international compliance and success.
               </p>
               <ul className="space-y-3">
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Full Lifecycle Management
                 </li>
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Detailed Profile & Risk Assessment
                 </li>
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Financial Compliance Engine
                 </li>
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Refusal Handling & Re-Application Planning
                 </li>
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Wellbeing & Safeguarding Touchpoints
                 </li>
                 <li className="flex items-center text-sm font-medium text-white">
                   <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-300" /> Risk & Retention Analytics
                 </li>
                 {/* Removed Ethical Recruitment Enforcement */}
               </ul>
             </div>
          </div>

        </div>
      </section>

      {/* Platform Wide Capabilities */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 pattern-grid-lg opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-bold tracking-wider uppercase text-sm">One Unified Core</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Platform-Wide Capabilities</h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Everything ties together on a robust, enterprise-grade infrastructure designed for scale and security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformWideFeatures.map((feature, i) => (
              <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{feature.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to solve your recruitment challenges?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Join the forward-thinking institutions that have transformed their admissions from a cost center into a strategic engine.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/pricing" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow-xl">
              See Pricing Plans
            </Link>
            <Link to="/dashboard" className="px-8 py-4 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-800 transition-colors border border-blue-500">
              Book a Demo
            </Link>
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
                <li><Link to="/solutions" className="hover:text-blue-600 transition-colors">Solutions</Link></li>
                <li><Link to="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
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

// Icon components for internal usage if not imported from lucide-react directly in the map
const DollarSignIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);

const EyeIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);

const FilterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
);

const ListChecksIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>
);

const TimerIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/></svg>
);

export default SolutionsPage;