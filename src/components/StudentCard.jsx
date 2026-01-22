import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, BookOpen, Calendar, ChevronRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const StudentCard = ({ student, index }) => {
  const { toast } = useToast();

  const stageColors = {
    'enquiry': 'bg-blue-100 text-blue-700 border-blue-200',
    'counselling': 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'application': 'bg-purple-100 text-purple-700 border-purple-200',
    'offer': 'bg-pink-100 text-pink-700 border-pink-200',
    'enrolment': 'bg-green-100 text-green-700 border-green-200',
    'post-arrival': 'bg-teal-100 text-teal-700 border-teal-200',
    'retention': 'bg-amber-100 text-amber-700 border-amber-200',
    'outcomes': 'bg-orange-100 text-orange-700 border-orange-200'
  };

  const stageLabels = {
    'enquiry': 'First Enquiry',
    'counselling': 'Counselling',
    'application': 'Application',
    'offer': 'Offer',
    'enrolment': 'Enrolment',
    'post-arrival': 'Post-Arrival & Digital Status',
    'retention': 'Retention',
    'outcomes': 'Outcomes'
  };

  const handleViewDetails = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className='border border-slate-200 rounded-lg p-4 hover:shadow-md transition-all bg-slate-50 hover:bg-white group'
    >
      <div className='flex items-start justify-between mb-3'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors'>
            {student.name}
          </h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${stageColors[student.stage]}`}>
            {stageLabels[student.stage]}
          </span>
        </div>
        <button
          onClick={handleViewDetails}
          className='p-2 rounded-lg hover:bg-slate-100 transition-colors'
        >
          <ChevronRight className='w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors' />
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
        <div className='flex items-center gap-2 text-sm text-slate-600'>
          <Mail className='w-4 h-4 text-slate-400' />
          <span className='truncate'>{student.email}</span>
        </div>
        
        <div className='flex items-center gap-2 text-sm text-slate-600'>
          <MapPin className='w-4 h-4 text-slate-400' />
          <span>{student.country}</span>
        </div>
        
        <div className='flex items-center gap-2 text-sm text-slate-600'>
          <BookOpen className='w-4 h-4 text-slate-400' />
          <span className='truncate'>{student.program}</span>
        </div>
        
        <div className='flex items-center gap-2 text-sm text-slate-600'>
          <Calendar className='w-4 h-4 text-slate-400' />
          <span>{new Date(student.dateEntered).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentCard;