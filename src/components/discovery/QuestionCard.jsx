import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';

const QuestionCard = ({ question, answer, onAnswer }) => {
  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl mx-auto"
      >
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            {question.text}
          </h3>
          <p className="text-slate-500 mb-8 text-lg">
            {question.description}
          </p>

          <div className="space-y-4">
            {/* Input Types */}
            
            {question.type === 'dropdown' && (
              <select
                value={answer || ''}
                onChange={(e) => onAnswer(e.target.value)}
                className="w-full p-4 text-lg border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900"
              >
                <option value="" disabled>{question.placeholder || 'Select an option'}</option>
                {question.options.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            )}

            {question.type === 'radio' && (
              <div className="grid grid-cols-1 gap-3">
                {question.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => onAnswer(opt)}
                    className={`
                      relative flex items-center p-4 rounded-xl border-2 text-left transition-all group
                      ${answer === opt 
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-md' 
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-700'
                      }
                    `}
                  >
                    <div className={`
                      w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors
                      ${answer === opt ? 'border-blue-600 bg-blue-600' : 'border-slate-300 group-hover:border-blue-400'}
                    `}>
                      {answer === opt && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-lg font-medium">{opt}</span>
                    {answer === opt && (
                      <motion.div 
                        layoutId="active-indicator"
                        className="absolute right-4 text-blue-600"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {question.type === 'text' && (
              <input
                type="text"
                value={answer || ''}
                onChange={(e) => onAnswer(e.target.value)}
                placeholder={question.placeholder}
                className="w-full p-4 text-lg border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all bg-slate-50 text-slate-900"
                autoFocus
              />
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuestionCard;