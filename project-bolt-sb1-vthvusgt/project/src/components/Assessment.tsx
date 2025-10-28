import { useState } from 'react';
import { CheckCircle, ChevronRight, ArrowLeft } from 'lucide-react';
import { aptitudeQuestions } from '../data/mockData';
import { Assessment as AssessmentType } from '../types';

interface AssessmentProps {
  onComplete: (assessment: AssessmentType) => void;
  onBack: () => void;
}

export default function Assessment({ onComplete, onBack }: AssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isComplete, setIsComplete] = useState(false);

  const question = aptitudeQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / aptitudeQuestions.length) * 100;

  const handleResponse = (value: any) => {
    const newResponses = {
      ...responses,
      [question.id]: value,
    };
    setResponses(newResponses);

    if (currentQuestion < aptitudeQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      const assessment = calculateAssessment(newResponses);
      setIsComplete(true);
      setTimeout(() => {
        onComplete(assessment);
      }, 2000);
    }
  };

  const calculateAssessment = (allResponses: Record<string, any>): AssessmentType => {
    const scores: Record<string, number> = {};

    aptitudeQuestions.forEach((q) => {
      const response = allResponses[q.id];
      if (typeof response === 'number') {
        scores[q.category] = response;
      } else if (typeof response === 'string') {
        const optionIndex = q.options?.indexOf(response) || 0;
        scores[q.category] = ((optionIndex + 1) / (q.options?.length || 4)) * 5;
      }
    });

    return {
      id: `assessment-${Date.now()}`,
      user_id: 'current-user',
      assessment_type: 'aptitude',
      status: 'completed',
      responses: allResponses,
      scores,
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };
  };

  if (isComplete) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Complete!</h2>
          <p className="text-gray-600 text-lg mb-6">
            Analyzing your responses and generating personalized career recommendations...
          </p>
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
          <div className="flex items-center justify-between text-white mb-4">
            <h2 className="text-2xl font-bold">Career Aptitude Assessment</h2>
            <span className="text-sm font-medium">
              Question {currentQuestion + 1} of {aptitudeQuestions.length}
            </span>
          </div>
          <div className="w-full bg-blue-400 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>

          {question.type === 'rating' && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Not at all</span>
                <span>Extremely</span>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleResponse(value)}
                    className="h-16 rounded-lg border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center font-semibold text-gray-700 hover:text-blue-600 hover:scale-105"
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {question.type === 'multiple_choice' && question.options && (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleResponse(option)}
                  className="w-full p-4 rounded-xl border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 text-left transition-all flex items-center justify-between group hover:scale-[1.02]"
                >
                  <span className="text-gray-900 font-medium">{option}</span>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gray-50 px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => currentQuestion > 0 && setCurrentQuestion(currentQuestion - 1)}
            disabled={currentQuestion === 0}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <div className="text-sm text-gray-500">
            {Math.round(progress)}% complete
          </div>
        </div>
      </div>
    </div>
  );
}
