import React, { useState, useEffect } from 'react';
import { User, Subject, Question, FREE_TRIAL_LIMIT } from '../types';
import { fetchQuestions } from '../services/geminiService';
import { ArrowLeft, CheckCircle, XCircle, Crown, Lock, BookOpen } from 'lucide-react';

interface QuizProps {
  subject: Subject;
  user: User;
  onExit: () => void;
  onIncrementCount: () => void;
  onGoToVip: () => void;
}

const Quiz: React.FC<QuizProps> = ({ subject, user, onExit, onIncrementCount, onGoToVip }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Load initial questions
  useEffect(() => {
    loadMoreQuestions();
  }, [subject]);

  const loadMoreQuestions = async () => {
    setLoading(true);
    const newQuestions = await fetchQuestions(subject);
    setQuestions(prev => [...prev, ...newQuestions]);
    setLoading(false);
  };

  const isVip = user.vipType !== 'NONE' && (user.vipExpiry ? user.vipExpiry > Date.now() : false);
  const isTrialOver = !isVip && user.questionsAnswered >= FREE_TRIAL_LIMIT;

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return; // Already answered
    if (isTrialOver) return; // Block interaction

    setSelectedOption(index);
    setShowExplanation(true);
    onIncrementCount();
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      loadMoreQuestions();
    }
    setCurrentIndex(prev => prev + 1);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  // Block View for Non-VIP Limit
  if (isTrialOver && !loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col">
        <div className="bg-primary p-4 text-white flex items-center">
            <button onClick={onExit}><ArrowLeft /></button>
            <span className="ml-4 font-bold text-lg">练习结束</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <Lock className="text-primary w-12 h-12" />
            </div>
            <h2 className="text-2xl font-bold mb-2">免费试用已结束</h2>
            <p className="text-gray-500 mb-8">您已完成 {FREE_TRIAL_LIMIT} 道免费试题。请开通会员继续无限刷题。</p>
            
            <button 
                onClick={onGoToVip}
                className="w-full max-w-xs bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
                <Crown size={20} />
                立即开通VIP
            </button>
            <button onClick={onExit} className="mt-4 text-gray-400 text-sm">返回首页</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between shadow-sm z-10">
        <button onClick={onExit} className="text-gray-600"><ArrowLeft /></button>
        <span className="font-bold text-gray-800">{subject} 练习 ({currentIndex + 1})</span>
        <span className="text-xs text-gray-400">
             {isVip ? 'VIP会员' : `试用 ${user.questionsAnswered}/${FREE_TRIAL_LIMIT}`}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-32">
        {loading && questions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2"></div>
             正在AI出题中...
          </div>
        ) : (
          questions[currentIndex] && (
            <div className="animate-fadeIn">
                {/* Question Type Tag */}
                <div className="flex items-start mb-4">
                    <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-tr-lg rounded-bl-lg mt-1 shrink-0">
                        {questions[currentIndex].options.length === 2 ? '判断' : '单选'}
                    </span>
                    <h2 className="text-lg font-bold text-gray-800 ml-2 leading-relaxed">
                        {questions[currentIndex].text}
                    </h2>
                </div>

                {/* Image if exists */}
                {questions[currentIndex].imageUrl && (
                    <img 
                        src={questions[currentIndex].imageUrl} 
                        alt="Question context" 
                        className="w-full rounded-lg mb-4 object-cover max-h-48"
                    />
                )}

                {/* Options */}
                <div className="space-y-3">
                    {questions[currentIndex].options.map((option, idx) => {
                        let statusClass = "bg-white border-gray-200 text-gray-700";
                        if (selectedOption !== null) {
                            if (idx === questions[currentIndex].correctIndex) {
                                statusClass = "bg-green-50 border-green-500 text-green-700";
                            } else if (idx === selectedOption) {
                                statusClass = "bg-red-50 border-red-500 text-red-700";
                            }
                        }

                        return (
                            <button
                                key={idx}
                                onClick={() => handleOptionClick(idx)}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center ${statusClass} ${selectedOption === null ? 'hover:border-blue-200 active:bg-gray-50' : ''}`}
                            >
                                <span className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3 text-sm font-bold shrink-0 ${
                                    selectedOption !== null && idx === questions[currentIndex].correctIndex 
                                    ? 'bg-green-500 border-green-500 text-white' 
                                    : (selectedOption === idx && idx !== questions[currentIndex].correctIndex ? 'bg-red-500 border-red-500 text-white' : 'border-gray-300 text-gray-400')
                                }`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                {option}
                                {selectedOption !== null && idx === questions[currentIndex].correctIndex && <CheckCircle className="ml-auto text-green-500 w-5 h-5"/>}
                                {selectedOption === idx && idx !== questions[currentIndex].correctIndex && <XCircle className="ml-auto text-red-500 w-5 h-5"/>}
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {showExplanation && (
                    <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100 animate-slideUp">
                        <h4 className="font-bold text-blue-800 mb-2 flex items-center">
                            <BookOpen className="w-4 h-4 mr-2" /> 
                            试题详解
                        </h4>
                        <p className="text-sm text-blue-700 leading-relaxed">
                            {questions[currentIndex].explanation}
                        </p>
                    </div>
                )}
            </div>
          )
        )}
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 pb-8 flex justify-between items-center z-20 max-w-md mx-auto right-0">
          <div className="text-sm text-gray-500">
             {selectedOption !== null && (
                 selectedOption === questions[currentIndex].correctIndex 
                 ? <span className="text-green-500 font-bold">回答正确!</span>
                 : <span className="text-red-500 font-bold">回答错误</span>
             )}
          </div>
          <button 
            disabled={selectedOption === null}
            onClick={handleNext}
            className={`px-8 py-3 rounded-full font-bold shadow-lg transition-colors ${
                selectedOption !== null 
                ? 'bg-primary text-white hover:bg-orange-600' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            下一题
          </button>
      </div>
    </div>
  );
};

export default Quiz;