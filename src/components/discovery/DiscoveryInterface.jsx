import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { discoveryQuestions } from '@/data/discoveryData';
import { calculateDiscoveryResults } from '@/lib/discoveryLogic';
import QuestionCard from './QuestionCard';
import DiscoveryResults from './DiscoveryResults';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

const DiscoveryInterface = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const [direction, setDirection] = useState(0);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('campusGrid_discovery');
    if (saved) {
      setAnswers(JSON.parse(saved));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem('campusGrid_discovery', JSON.stringify(answers));
    }
  }, [answers]);

  const currentQuestion = discoveryQuestions[currentStep];
  const totalSteps = discoveryQuestions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // Check condition if question should be skipped
  useEffect(() => {
    if (!showResults && currentQuestion?.condition) {
      const shouldShow = currentQuestion.condition(answers);
      if (!shouldShow) {
        handleNext(true); // Auto skip
      }
    }
  }, [currentStep, showResults, answers]);

  const handleAnswer = (value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = (autoSkip = false) => {
    if (!autoSkip && !answers[currentQuestion?.id] && currentQuestion?.type !== 'text') {
      // Allow optional skip for text? No, enforce for now unless specified
      // For now, simple validation toast could be added here
      return; 
    }

    setDirection(1);
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishDiscovery();
    }
  };

  const handleBack = () => {
    setDirection(-1);
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const finishDiscovery = () => {
    const calculated = calculateDiscoveryResults(answers);
    setResults(calculated);
    setShowResults(true);
  };

  const resetDiscovery = () => {
    setShowResults(false);
    setCurrentStep(0);
    setAnswers({});
    localStorage.removeItem('campusGrid_discovery');
  };

  if (showResults && results) {
    return <DiscoveryResults results={results} onReset={resetDiscovery} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 w-full">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-slate-500 mb-2">
          <span>Question {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="min-h-[400px] flex flex-col justify-center">
        <QuestionCard 
          question={currentQuestion}
          answer={answers[currentQuestion.id]}
          onAnswer={handleAnswer}
        />
      </div>

      <div className="flex justify-between mt-8 max-w-2xl mx-auto w-full">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className={`flex items-center px-6 py-3 rounded-xl font-bold transition-colors ${
            currentStep === 0 
              ? 'text-slate-300 cursor-not-allowed' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </button>

        <button
          onClick={() => handleNext()}
          disabled={!answers[currentQuestion.id] && currentQuestion.type !== 'text'} // Require answer
          className={`
            flex items-center px-8 py-3 rounded-xl font-bold shadow-lg transition-all
            ${(!answers[currentQuestion.id] && currentQuestion.type !== 'text')
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 active:scale-95'
            }
          `}
        >
          {currentStep === totalSteps - 1 ? 'See Results' : 'Next'} 
          {currentStep !== totalSteps - 1 && <ArrowRight className="w-5 h-5 ml-2" />}
        </button>
      </div>
    </div>
  );
};

export default DiscoveryInterface;