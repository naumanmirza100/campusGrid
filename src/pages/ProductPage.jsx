import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Globe2, ArrowRight, CheckCircle2, XCircle
} from 'lucide-react';

// Import Phases
import Phase1 from '@/components/phases/Phase1';
import Phase2 from '@/components/phases/Phase2';
import Phase3 from '@/components/phases/Phase3';
import Phase4 from '@/components/phases/Phase4';
import Phase5 from '@/components/phases/Phase5';
import Phase6 from '@/components/phases/Phase6';
import Phase7 from '@/components/phases/Phase7';
import Phase8 from '@/components/phases/Phase8';
import Phase9 from '@/components/phases/Phase9';
import Phase10 from '@/components/phases/Phase10';

const ProductPage = () => {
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
                <Link to="/product" className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full transition-colors">Product</Link>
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

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed z-0"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1694532409273-b26e2ce266ea')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/60 z-10" />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-300 drop-shadow-2xl">
                CampusGrid
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-wide">
              Global AI-Driven Student Application & Visa Readiness Standard
            </h2>
            
            <div className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-200 text-sm font-semibold tracking-wider mb-12">
              (Agentless | Prompt-Based | Country-Agnostic)
            </div>

            <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl">
              <p className="text-lg md:text-xl text-slate-200 font-light leading-relaxed">
                "Every step is driven by <span className="text-blue-300 font-semibold">AI prompts</span>, verified by <span className="text-blue-300 font-semibold">documents</span>, and confirmed by <span className="text-blue-300 font-semibold">student consent</span>. No human judgement, no skipped steps, no hidden risk."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Phases Timeline */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The 10-Phase Workflow</h2>
            <p className="text-slate-600">A complete end-to-end operating system for international education.</p>
          </div>

          <div className="space-y-12 relative">
            {/* Timeline Line (Desktop) */}
            <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 -z-10" />

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-blue-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">1</div>
               <Phase1 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-indigo-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">2</div>
               <Phase2 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-cyan-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">3</div>
               <Phase3 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-amber-500 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">4</div>
               <Phase4 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-blue-800 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">5</div>
               <Phase5 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-teal-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">6</div>
               <Phase6 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-rose-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">7</div>
               <Phase7 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-violet-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">8</div>
               <Phase8 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-slate-700 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">9</div>
               <Phase9 />
            </div>

            <div className="pl-0 lg:pl-20 relative">
               <div className="hidden lg:flex absolute left-0 top-10 w-16 h-16 rounded-full bg-emerald-600 text-white font-bold items-center justify-center text-xl shadow-lg border-4 border-slate-50 z-10">10</div>
               <Phase10 />
            </div>

          </div>
        </div>
      </section>

      {/* Universal Features */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Universal System Features</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               "Digital Audit Trail (Log of every action)",
               "Student Consent Recording",
               "Parent/Sponsor Observer Access",
               "Multi-Currency Payment Integration",
               "Secure Cloud Document Vault",
               "University API Connectors",
               "Real-Time Status Notifications"
             ].map((feat, i) => (
               <div key={i} className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                 <CheckCircle2 className="w-5 h-5 mr-3 text-blue-600 flex-shrink-0" />
                 <span className="text-sm font-semibold text-slate-700">{feat}</span>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Comparison: What This Replaces */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl font-bold text-slate-900 mb-12">What This Replaces</h2>
           <div className="flex flex-wrap justify-center gap-6">
             {[
               "Human agents", "Manual checklists", "WhatsApp chaos", 
               "Guesswork", "Commission-driven advice"
             ].map((item, i) => (
               <div key={i} className="flex items-center px-6 py-4 bg-white rounded-full shadow-md border border-slate-100 text-slate-500 font-medium decoration-slate-400 line-through decoration-2">
                 <XCircle className="w-5 h-5 mr-3 text-rose-500 flex-shrink-0" />
                 {item}
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Final Positioning */}
      <section className="py-24 bg-slate-900 text-white text-center">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              "CampusGrid: The Operating System for Global Education."
            </h2>
            <p className="text-xl text-slate-400 mb-12">
              Replacing the middleman with intelligence, transparency, and speed.
            </p>
            <div className="flex justify-center gap-6">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/50">
                Start Free Assessment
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

export default ProductPage;