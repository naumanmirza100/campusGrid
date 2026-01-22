import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, AlertTriangle, Wallet, GraduationCap, 
  Globe2, TrendingUp, Download, Share2, ArrowRight,
  ShieldCheck, AlertOctagon, FileText
} from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const DiscoveryResults = ({ results, onReset }) => {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Downloading Report",
      description: "Your personalized PDF report is being generated.",
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied",
      description: "Results link copied to clipboard.",
    });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const StatusBadge = ({ status, type }) => {
    const colors = {
      good: "bg-emerald-100 text-emerald-800 border-emerald-200",
      warning: "bg-amber-100 text-amber-800 border-amber-200",
      bad: "bg-rose-100 text-rose-800 border-rose-200",
      neutral: "bg-slate-100 text-slate-800 border-slate-200"
    };
    
    let color = colors.neutral;
    if (type === 'risk') {
       if (status === 'Low') color = colors.good;
       if (status === 'Medium') color = colors.warning;
       if (status === 'High') color = colors.bad;
    } else if (type === 'prob') {
       if (status === 'High') color = colors.good;
       if (status === 'Medium') color = colors.warning;
       if (status === 'Low') color = colors.bad;
    } else if (type === 'status') {
       if (status === 'Eligible') color = colors.good;
       if (status === 'Conditional') color = colors.warning;
       if (status.includes('Low')) color = colors.bad;
    }

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${color} uppercase tracking-wide`}>
        {status}
      </span>
    );
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-6xl mx-auto px-4 py-8"
    >
      <motion.div variants={item} className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Your Discovery Report</h2>
          <p className="text-slate-500">Analysis ID: #{Math.floor(Math.random() * 1000000)} • Generated Just Now</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Download className="w-4 h-4" /> PDF
          </button>
          <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors shadow-sm">
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Core Scores */}
        <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4 text-slate-500">
             <ShieldCheck className="w-5 h-5" />
             <span className="text-sm font-bold uppercase">Eligibility Status</span>
          </div>
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-bold text-slate-900">{results.eligibilityStatus}</h3>
             <StatusBadge status={results.eligibilityStatus} type="status" />
          </div>
          <p className="text-xs text-slate-400 mt-2">Based on academic history & gaps</p>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4 text-slate-500">
             <AlertOctagon className="w-5 h-5" />
             <span className="text-sm font-bold uppercase">Visa Risk Band</span>
          </div>
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-bold text-slate-900">{results.visaRiskBand}</h3>
             <StatusBadge status={results.visaRiskBand} type="risk" />
          </div>
          <p className="text-xs text-slate-400 mt-2">Based on history, funds & profile</p>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center gap-3 mb-4 text-slate-500">
             <Wallet className="w-5 h-5" />
             <span className="text-sm font-bold uppercase">Scholarship Odds</span>
          </div>
          <div className="flex justify-between items-end">
             <h3 className="text-2xl font-bold text-slate-900">{results.scholarshipProb}</h3>
             <StatusBadge status={results.scholarshipProb} type="prob" />
          </div>
          <p className="text-xs text-slate-400 mt-2">Based on grades & destination</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Left Col */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Recommendations */}
          <motion.div variants={item} className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" /> University Recommendations
              </h3>
            </div>
            <div className="p-6 grid gap-4">
              {results.universityRecommendations.map((uni, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                      {uni.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{uni.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-semibold text-slate-500 flex items-center">
                          <Globe2 className="w-3 h-3 mr-1" /> {uni.location}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                          {uni.matchType}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex gap-2">
                    {uni.tags.map((tag, t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded bg-white border border-slate-200 text-slate-500">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Outcomes */}
          <motion.div variants={item} className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
             <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" /> Outcomes & ROI Projection
              </h3>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full" 
                    style={{ width: `${results.roiScore}%` }}
                  />
                </div>
                <span className="font-bold text-emerald-700">{results.roiScore}/100 Score</span>
              </div>
              <p className="text-slate-600 mb-4">
                Based on your profile, you have a strong likelihood of securing post-study work in <strong>{results.recommendedCountries[0]}</strong>. 
                Your chosen field typically sees a <strong>15-20% salary premium</strong> for international graduates.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                  <span className="block text-xs font-bold text-emerald-800 uppercase mb-1">Policy Sensitivity</span>
                  <span className="text-sm font-medium text-emerald-900">{results.policySensitivity}</span>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <span className="block text-xs font-bold text-blue-800 uppercase mb-1">Work Rights</span>
                  <span className="text-sm font-medium text-blue-900">2-3 Years Post-Study</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Sidebar - Right Col */}
        <div className="space-y-6">
          <motion.div variants={item} className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4">Ready to proceed?</h3>
            <p className="text-slate-300 mb-6 text-sm">
              Your profile is pre-verified. Start your application now to lock in these recommendations.
            </p>
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold mb-3 transition-colors shadow-lg shadow-blue-900/50">
              Start Your Application
            </button>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-bold transition-colors">
              Book University Demo
            </button>
          </motion.div>

          <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
             <h4 className="font-bold text-slate-900 mb-4 flex items-center">
               <FileText className="w-4 h-4 mr-2 text-slate-400" />
               Next Steps
             </h4>
             <ul className="space-y-4">
               {[
                 "Upload Passport for validation",
                 "Submit Academic Transcripts",
                 "Complete English Assessment",
                 "Schedule Counsellor Review"
               ].map((step, i) => (
                 <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 mt-0.5">
                      {i + 1}
                    </div>
                    {step}
                 </li>
               ))}
             </ul>
          </motion.div>
          
           <button 
             onClick={onReset}
             className="w-full py-2 text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors"
           >
             Start New Assessment
           </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DiscoveryResults;