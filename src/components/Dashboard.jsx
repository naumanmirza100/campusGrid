import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, FileCheck, Activity } from 'lucide-react';
import StageOverview from '@/components/StageOverview';
import StudentList from '@/components/StudentList';
import StatsCards from '@/components/StatsCards';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [selectedStage, setSelectedStage] = useState('all');

  useEffect(() => {
    // Load students from localStorage
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      // Initialize with sample data
      const initialStudents = [
        {
          id: 1,
          name: 'Emma Thompson',
          email: 'emma.thompson@email.com',
          stage: 'enquiry',
          dateEntered: '2025-01-15',
          country: 'United Kingdom',
          program: 'Computer Science BSc'
        },
        {
          id: 2,
          name: 'Raj Patel',
          email: 'raj.patel@email.com',
          stage: 'counselling',
          dateEntered: '2025-01-10',
          country: 'India',
          program: 'Business Administration MBA'
        },
        {
          id: 3,
          name: 'Maria Garcia',
          email: 'maria.garcia@email.com',
          stage: 'application',
          dateEntered: '2025-01-08',
          country: 'Spain',
          program: 'International Relations MA'
        },
        {
          id: 4,
          name: 'James Chen',
          email: 'james.chen@email.com',
          stage: 'offer',
          dateEntered: '2024-12-20',
          country: 'China',
          program: 'Engineering MEng'
        },
        {
          id: 5,
          name: 'Sarah Johnson',
          email: 'sarah.johnson@email.com',
          stage: 'enrolment',
          dateEntered: '2024-12-15',
          country: 'United States',
          program: 'Psychology BSc'
        },
        {
          id: 6,
          name: 'Ahmed Hassan',
          email: 'ahmed.hassan@email.com',
          stage: 'post-arrival',
          dateEntered: '2024-09-01',
          country: 'Egypt',
          program: 'Data Science MSc'
        },
        {
          id: 7,
          name: 'Sophie Martin',
          email: 'sophie.martin@email.com',
          stage: 'retention',
          dateEntered: '2024-09-01',
          country: 'France',
          program: 'Medicine MBBS'
        },
        {
          id: 8,
          name: 'Lucas Silva',
          email: 'lucas.silva@email.com',
          stage: 'outcomes',
          dateEntered: '2024-06-01',
          country: 'Brazil',
          program: 'Economics BA'
        },
        {
          id: 9,
          name: 'Yuki Tanaka',
          email: 'yuki.tanaka@email.com',
          stage: 'enquiry',
          dateEntered: '2025-01-18',
          country: 'Japan',
          program: 'Architecture MArch'
        },
        {
          id: 10,
          name: 'Olivia Brown',
          email: 'olivia.brown@email.com',
          stage: 'counselling',
          dateEntered: '2025-01-12',
          country: 'Australia',
          program: 'Law LLB'
        },
        {
          id: 11,
          name: 'David Kim',
          email: 'david.kim@email.com',
          stage: 'application',
          dateEntered: '2025-01-05',
          country: 'South Korea',
          program: 'Fine Arts BFA'
        },
        {
          id: 12,
          name: 'Anna Kowalski',
          email: 'anna.kowalski@email.com',
          stage: 'retention',
          dateEntered: '2024-09-01',
          country: 'Poland',
          program: 'Environmental Science BSc'
        }
      ];
      setStudents(initialStudents);
      localStorage.setItem('students', JSON.stringify(initialStudents));
    }
  }, []);

  const filteredStudents = selectedStage === 'all' 
    ? students 
    : students.filter(student => student.stage === selectedStage);

  const StatusBadge = ({ icon: Icon, label, color = "text-emerald-600" }) => (
    <div className="flex items-center px-3 py-1 bg-white rounded-full border border-slate-200 shadow-sm">
      <Icon className={`w-3.5 h-3.5 mr-2 ${color}`} />
      <span className="text-xs font-semibold text-slate-600">{label}</span>
    </div>
  );

  return (
    <div className='min-h-screen bg-slate-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <header className='mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
            <div>
              <h1 className='text-4xl font-bold text-slate-900 mb-2'>
                Student Lifecycle Management
              </h1>
              <p className='text-lg text-slate-600'>
                Track and manage students through every stage of their journey
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <StatusBadge icon={ShieldCheck} label="Compliance Tracking Active" />
              <StatusBadge icon={Lock} label="Secure Data Handling" />
              <StatusBadge icon={FileCheck} label="Audit Trails Enabled" />
              <StatusBadge icon={Activity} label="Workflow Automation On" />
            </div>
          </header>

          <StatsCards students={students} />
          
          <StageOverview 
            students={students} 
            selectedStage={selectedStage}
            setSelectedStage={setSelectedStage}
          />
          
          <StudentList 
            students={filteredStudents}
            selectedStage={selectedStage}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;