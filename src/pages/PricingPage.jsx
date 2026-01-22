import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe2, 
  Check, 
  X, 
  Briefcase, 
  Building2, 
  Shield, 
  Code2, 
  GraduationCap, 
  TrendingUp, 
  AlertCircle
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const userTypes = [
    {
      title: "Universities",
      icon: Building2,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      needs: "High-volume application processing, automated compliance checks, and seamless SIS integration."
    },
    {
      title: "Compliance Officers",
      icon: Shield,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      needs: "Real-time risk scoring, audit trails, and automated flagging of document anomalies or visa risks."
    },
    {
      title: "Developers",
      icon: Code2,
      color: "text-purple-600",
      bg: "bg-purple-50",
      needs: "Robust API access to build custom portals, sync data with internal tools, and automate workflows."
    },
    {
      title: "Students",
      icon: GraduationCap,
      color: "text-rose-600",
      bg: "bg-rose-50",
      needs: "Transparent application status, guided tasks, and mobile-friendly document uploading."
    }
  ];

  const tiers = [
    {
      name: "Starter",
      description: "Essential tools for departmental recruitment teams.",
      monthlyPrice: 199,
      annualPrice: 159,
      currency: "$",
      cta: "Start Free Trial",
      popular: false,
      userProfile: "Departmental Teams (1-5 staff)",
      caseLimit: "Up to 50 Active Students",
      automationLevel: "20% (Basic Templates)",
      support: "Email (48h response)",
      training: "Video Tutorials",
      problemSolved: "Eliminates spreadsheet chaos and missed email attachments.",
      useCase: "A small faculty admissions team managing direct applications.",
      roi: "Save ~10 hours/week on data entry",
      features: [
        "Basic CRM Pipeline",
        "100GB Document Storage",
        "Standard Application Forms",
        "Public Partner Directory Profile",
        "5 User Seats",
        "Manual Document Upload",
        "Basic Reporting"
      ],
      limits: {
        api: "No Access",
        storage: "100 GB",
        users: "5 Seats",
        workflows: "Standard Only"
      }
    },
    {
      name: "Professional",
      description: "Powerful automation and compliance for growing institutions.",
      monthlyPrice: 599,
      annualPrice: 499,
      currency: "$",
      cta: "Get Started",
      popular: true,
      userProfile: "Mid-sized Colleges",
      caseLimit: "Up to 500 Active Students",
      automationLevel: "60% (Compliance Engine)",
      support: "Priority Chat (24h response)",
      training: "Live Onboarding Webinar",
      problemSolved: "Automates document screening and prevents basic compliance errors.",
      useCase: "A college admissions team processing 400 applications for the Fall intake.",
      roi: "Save ~40 hours/week on admin tasks",
      features: [
        "Everything in Starter",
        "Intelligent Document Vault",
        "Compliance Automation Engine",
        "SOP Builder & Workflows",
        "Refusal Handling Module",
        "20 User Seats",
        "WhatsApp Integration"
      ],
      limits: {
        api: "5,000 calls/mo",
        storage: "1 TB",
        users: "20 Seats",
        workflows: "Customizable"
      }
    },
    {
      name: "Enterprise",
      description: "Mission-critical infrastructure for global universities at scale.",
      monthlyPrice: "Custom",
      annualPrice: "Custom",
      currency: "",
      cta: "Contact Sales",
      popular: false,
      userProfile: "Global Universities & Networks",
      caseLimit: "Unlimited Students",
      automationLevel: "90% (AI-Driven)",
      support: "Dedicated Success Manager (1h)",
      training: "On-site & Custom Training",
      problemSolved: "Manages global scale, complex visa rules, and multi-campus governance.",
      useCase: "A university network with 5 campuses managing 10,000+ international students.",
      roi: "Save 200+ hours/week across depts",
      features: [
        "Everything in Professional",
        "Advanced Analytics & BI",
        "Predictive Risk AI",
        "Wellbeing & Safeguarding",
        "Full API Access (Unlimited)",
        "Unlimited User Seats",
        "SSO & Custom Security"
      ],
      limits: {
        api: "Unlimited",
        storage: "Unlimited",
        users: "Unlimited",
        workflows: "Fully Custom Logic"
      }
    }
  ];

  const benefitsData = [
    {
      user: "Universities",
      benefit: "Bulk Management",
      desc: "Process thousands of applications in clicks. Bulk-screen documents, bulk-issue offers, and auto-assign tasks to admissions officers.",
      icon: Building2,
      color: "text-indigo-600",
      bg: "bg-indigo-100"
    },
    {
      user: "Compliance Officers",
      benefit: "Risk Monitoring",
      desc: "Sleep easier with predictive risk scoring. The system flags 'high-risk' applications (financial gaps, study gaps) instantly.",
      icon: Shield,
      color: "text-emerald-600",
      bg: "bg-emerald-100"
    },
    {
      user: "Students",
      benefit: "Guided Journey",
      desc: "No more confusion. Students get a clean, mobile-friendly portal that guides them step-by-step through document submission.",
      icon: GraduationCap,
      color: "text-rose-600",
      bg: "bg-rose-100"
    },
    {
      user: "Developers",
      benefit: "API Access",
      desc: "Build what you need. Connect CampusGrid to Salesforce, Ellucian, or your own custom student portal via our REST API.",
      icon: Code2,
      color: "text-purple-600",
      bg: "bg-purple-100"
    }
  ];

  const faqs = [
    {
      question: "Are there any hidden fees?",
      answer: "Absolutely not. Our pricing is transparent. The monthly or annual subscription covers platform access, hosting, and support as listed. The only potential extra costs are for SMS credits if you use the SMS notification feature heavily."
    },
    {
      question: "Can I switch plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Prorated charges will apply for the remainder of the billing cycle."
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no hidden setup fees for Starter and Professional plans. Enterprise plans may include a one-time onboarding fee depending on the complexity of data migration."
    },
    {
      question: "How secure is my data?",
      answer: "We use bank-grade AES-256 encryption for data at rest and TLS 1.3 for data in transit. We are SOC2 Type II compliant and GDPR ready."
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer: "Yes, we offer a 20% discount for registered non-profit educational institutions. Contact our sales team for verification."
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
                <Link to="/solutions" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Solutions</Link>
                <Link to="/how-it-helps" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How It Helps</Link>
                <Link to="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Blog</Link>
                <Link to="/pricing" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">Pricing</Link>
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
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Pricing that scales with your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Global Ambitions</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Transparent pricing with no hidden fees. Choose the plan that fits your institution's size and compliance needs.
            </p>
          </motion.div>

          {/* Who Uses CampusGrid */}
          <div className="mb-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Who Uses CampusGrid?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userTypes.map((user, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-left hover:shadow-md transition-shadow"
                >
                  <div className={`w-10 h-10 rounded-lg ${user.bg} ${user.color} flex items-center justify-center mb-4`}>
                    <user.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{user.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{user.needs}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="flex justify-center items-center gap-4 mb-12">
            <span className={`text-sm font-bold ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 bg-slate-200 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300 ${isAnnual ? 'translate-x-8' : ''}`} />
            </button>
            <span className={`text-sm font-bold ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              Annual <span className="text-green-600 text-xs ml-1 font-extrabold uppercase">(Save 20%)</span>
            </span>
          </div>

          {/* Detailed Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-24">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col rounded-3xl overflow-hidden border ${tier.popular ? 'border-blue-600 shadow-xl shadow-blue-900/10 scale-105 z-10' : 'border-slate-200 shadow-sm bg-white hover:shadow-xl'}`}
              >
                {tier.popular && (
                  <div className="bg-blue-600 text-white text-center text-xs font-bold py-1.5 uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8 bg-white flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                    <p className="text-sm text-slate-500 min-h-[40px]">{tier.description}</p>
                  </div>
                  
                  <div className="mb-6 flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900">
                      {tier.price === "Custom" ? "Custom" : (isAnnual ? tier.currency + tier.annualPrice : tier.currency + tier.monthlyPrice)}
                    </span>
                    {tier.price !== "Custom" && (
                      <span className="text-slate-500 font-medium ml-2">/month</span>
                    )}
                  </div>

                  <Link 
                    to="/dashboard"
                    className={`w-full py-3 rounded-xl font-bold text-sm mb-8 flex items-center justify-center transition-all ${
                      tier.popular 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30' 
                      : 'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {tier.cta}
                  </Link>

                  {/* Quick Features List */}
                  <div className="mb-8 space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">What's Included</h4>
                    {tier.features.map((feature, i) => (
                      <div key={i} className="flex items-start">
                        <Check className="w-4 h-4 text-blue-600 mr-3 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 my-6"></div>

                  {/* Detailed Specs Grid */}
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-x-2 gap-y-4 text-xs">
                      <div>
                        <span className="block text-slate-400 font-semibold mb-1">Target User</span>
                        <span className="font-medium text-slate-800">{tier.userProfile}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 font-semibold mb-1">Capacity</span>
                        <span className="font-medium text-slate-800">{tier.caseLimit}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 font-semibold mb-1">Automation</span>
                        <span className="font-medium text-slate-800">{tier.automationLevel}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 font-semibold mb-1">Support</span>
                        <span className="font-medium text-slate-800">{tier.support}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-slate-50 rounded-lg p-4 border border-slate-100">
                     <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span className="text-xs font-bold text-slate-700 uppercase">Real World Use Case</span>
                     </div>
                     <p className="text-xs text-slate-600 italic">"{tier.useCase}"</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs font-medium text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                    <div className="flex items-center gap-2">
                       <TrendingUp className="w-4 h-4" />
                       ROI Estimate
                    </div>
                    <span>{tier.roi}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ROI & Comparison Section */}
      <div className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Detailed Plan Comparison</h2>
            <p className="text-slate-600">Specific limits and capabilities for each tier.</p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-50">
                  <th className="p-6 border-b border-slate-200 text-sm font-bold text-slate-500 w-1/4">Feature Category</th>
                  <th className="p-6 border-b border-slate-200 text-sm font-bold text-slate-900 w-1/4">Starter</th>
                  <th className="p-6 border-b border-slate-200 text-sm font-bold text-blue-600 w-1/4">Professional</th>
                  <th className="p-6 border-b border-slate-200 text-sm font-bold text-slate-900 w-1/4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="text-sm text-slate-700 divide-y divide-slate-100">
                {/* Usage Limits */}
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">API Calls / Month</td>
                  <td className="p-6 text-slate-500">No Access</td>
                  <td className="p-6 font-medium">5,000</td>
                  <td className="p-6 font-bold text-green-600">Unlimited</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">Document Storage</td>
                  <td className="p-6">100 GB</td>
                  <td className="p-6">1 TB</td>
                  <td className="p-6 font-bold text-green-600">Unlimited</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">User Seats</td>
                  <td className="p-6">5</td>
                  <td className="p-6">20</td>
                  <td className="p-6 font-bold text-green-600">Unlimited</td>
                </tr>
                
                {/* Core Features */}
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">Compliance Checks</td>
                  <td className="p-6 text-slate-500">Manual Lists</td>
                  <td className="p-6 font-medium">Automated Engine</td>
                  <td className="p-6 font-bold">AI Predictive</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">Refusal Handling</td>
                  <td className="p-6 text-slate-300"><X className="w-5 h-5" /></td>
                  <td className="p-6 font-bold text-green-600"><Check className="w-5 h-5" /></td>
                  <td className="p-6 font-bold text-green-600"><Check className="w-5 h-5" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">Student Journey</td>
                  <td className="p-6">Standard Pipeline</td>
                  <td className="p-6">Automated Workflows</td>
                  <td className="p-6">Custom Journeys</td>
                </tr>
                <tr>
                  <td className="p-6 font-bold bg-slate-50/50">Wellbeing Monitoring</td>
                  <td className="p-6 text-slate-300"><X className="w-5 h-5" /></td>
                  <td className="p-6 text-slate-300"><X className="w-5 h-5" /></td>
                  <td className="p-6 font-bold text-green-600"><Check className="w-5 h-5" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* How Different Users Benefit */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">How Different Users Benefit</h2>
            <div className="h-1 w-24 bg-blue-600 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefitsData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${item.bg} ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.user}</h4>
                    <h3 className="text-lg font-bold text-slate-900">{item.benefit}</h3>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* No Hidden Fees Banner */}
      <div className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <div className="inline-flex items-center gap-3 text-slate-300 border border-slate-700 px-6 py-3 rounded-full bg-slate-800/50">
              <AlertCircle className="w-5 h-5 text-blue-400" />
              <span className="font-medium">100% Transparency Guarantee: No hidden setup fees, implementation costs, or surprise overages.</span>
           </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Everything you need to know about our billing and plans.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left text-slate-900 font-bold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Still have questions?</h2>
          <p className="text-lg text-slate-600 mb-8">
            Our team is here to help you find the perfect solution for your institution.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/dashboard" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30">
              Contact Sales
            </Link>
            <Link to="/features" className="px-8 py-3 bg-white text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors border border-slate-300">
              View Features
            </Link>
          </div>
        </div>
      </div>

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

export default PricingPage;