import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, CheckCircle, Clock } from 'lucide-react';

const StatsCards = ({ students }) => {
  const totalStudents = students.length;
  const activeStudents = students.filter(s => 
    ['enquiry', 'counselling', 'application', 'offer', 'enrolment'].includes(s.stage)
  ).length;
  const enrolled = students.filter(s => s.stage === 'enrolment').length;
  const completed = students.filter(s => s.stage === 'outcomes').length;

  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      label: 'Active Pipeline',
      value: activeStudents,
      icon: Clock,
      color: 'bg-amber-500',
      textColor: 'text-amber-600'
    },
    {
      label: 'Enrolled',
      value: enrolled,
      icon: CheckCircle,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      label: 'Outcomes',
      value: completed,
      icon: TrendingUp,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className='bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow'
        >
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm font-medium text-slate-600 mb-1'>{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
            </div>
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className='w-6 h-6 text-white' />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;