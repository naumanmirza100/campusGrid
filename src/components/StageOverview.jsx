import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Users, 
  FileText, 
  Mail, 
  UserCheck, 
  Plane, 
  Award, 
  GraduationCap 
} from 'lucide-react';

const StageOverview = ({ students, selectedStage, setSelectedStage }) => {
  const stages = [
    { 
      id: 'enquiry', 
      label: 'First Enquiry', 
      icon: MessageCircle,
      description: 'Lead Capture & Auth',
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
      activeColor: 'bg-blue-500 text-white border-blue-500',
      iconColor: 'text-blue-600'
    },
    { 
      id: 'counselling', 
      label: 'Counselling', 
      icon: Users,
      description: 'Strategic Advisory',
      color: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
      activeColor: 'bg-indigo-500 text-white border-indigo-500',
      iconColor: 'text-indigo-600'
    },
    { 
      id: 'application', 
      label: 'Application', 
      icon: FileText,
      description: 'Smart Doc Validation',
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
      activeColor: 'bg-purple-500 text-white border-purple-500',
      iconColor: 'text-purple-600'
    },
    { 
      id: 'offer', 
      label: 'Offer', 
      icon: Mail,
      description: 'Automated Issuance',
      color: 'bg-pink-50 border-pink-200 hover:bg-pink-100',
      activeColor: 'bg-pink-500 text-white border-pink-500',
      iconColor: 'text-pink-600'
    },
    { 
      id: 'enrolment', 
      label: 'Enrolment', 
      icon: UserCheck,
      description: 'Identity Verification',
      color: 'bg-green-50 border-green-200 hover:bg-green-100',
      activeColor: 'bg-green-500 text-white border-green-500',
      iconColor: 'text-green-600'
    },
    { 
      id: 'post-arrival', 
      label: 'Post-Arrival', 
      icon: Plane,
      description: 'Digital Status Tracking',
      color: 'bg-teal-50 border-teal-200 hover:bg-teal-100',
      activeColor: 'bg-teal-500 text-white border-teal-500',
      iconColor: 'text-teal-600'
    },
    { 
      id: 'retention', 
      label: 'Retention', 
      icon: Award,
      description: 'Engagement Monitoring',
      color: 'bg-amber-50 border-amber-200 hover:bg-amber-100',
      activeColor: 'bg-amber-500 text-white border-amber-500',
      iconColor: 'text-amber-600'
    },
    { 
      id: 'outcomes', 
      label: 'Outcomes', 
      icon: GraduationCap,
      description: 'Success Analytics',
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
      activeColor: 'bg-orange-500 text-white border-orange-500',
      iconColor: 'text-orange-600'
    }
  ];

  const getStageCount = (stageId) => {
    return students.filter(student => student.stage === stageId).length;
  };

  return (
    <div className='mb-8'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-2xl font-bold text-slate-900'>Student Journey Stages</h2>
        <button
          onClick={() => setSelectedStage('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selectedStage === 'all' 
              ? 'bg-slate-900 text-white' 
              : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
          }`}
        >
          View All ({students.length})
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {stages.map((stage, index) => {
          const count = getStageCount(stage.id);
          const isSelected = selectedStage === stage.id;
          
          return (
            <motion.button
              key={stage.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => setSelectedStage(stage.id)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                isSelected ? stage.activeColor : stage.color
              }`}
            >
              <div className='flex items-start justify-between mb-3'>
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20' : 'bg-white'}`}>
                  <stage.icon className={`w-5 h-5 ${isSelected ? 'text-white' : stage.iconColor}`} />
                </div>
                <span className={`text-2xl font-bold ${isSelected ? 'text-white' : stage.iconColor}`}>
                  {count}
                </span>
              </div>
              <h3 className={`font-semibold mb-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                {stage.label}
              </h3>
              <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-slate-600'}`}>
                {stage.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default StageOverview;