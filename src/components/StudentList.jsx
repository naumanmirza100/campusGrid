import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, MapPin, BookOpen, Calendar } from 'lucide-react';
import StudentCard from '@/components/StudentCard';

const StudentList = ({ students, selectedStage }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.program.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  return (
    <div className='bg-white rounded-xl shadow-sm border border-slate-200 p-6'>
      <div className='mb-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-2xl font-bold text-slate-900'>
            {selectedStage === 'all' 
              ? 'All Students' 
              : `Students in ${stageLabels[selectedStage]}`}
          </h2>
          <span className='text-sm text-slate-600'>
            {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
          </span>
        </div>
        
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5' />
          <input
            type="text"
            placeholder="Search by name, email, or program..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
          />
        </div>
      </div>

      <div className='space-y-3'>
        <AnimatePresence mode='popLayout'>
          {filteredStudents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='text-center py-12'
            >
              <p className='text-slate-500 text-lg'>No students found</p>
              <p className='text-slate-400 text-sm mt-2'>Try adjusting your search or filter</p>
            </motion.div>
          ) : (
            filteredStudents.map((student, index) => (
              <StudentCard key={student.id} student={student} index={index} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StudentList;