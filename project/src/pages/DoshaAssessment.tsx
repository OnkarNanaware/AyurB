import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { API_BASE_URL } from '../config/api';

interface Question {
  id: string;
  question: string;
  options: {
    text: string;
    vata: number;
    pitta: number;
    kapha: number;
  }[];
}

const DoshaAssessment = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState<any>(null);
  
  const { token, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/assessments/questions`);
      const data = await response.json();
      setQuestions(data);
    } catch (error) {
      console.error('Failed to fetch questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const submitAssessment = async () => {
    setSubmitting(true);
    try {
      const responses = Object.entries(answers).map(([questionId, answer]) => ({
        questionId,
        answer
      }));

      const response = await fetch(`${API_BASE_URL}/assessments/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ responses }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Failed to submit assessment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'bg-purple-500';
      case 'pitta': return 'bg-red-500';
      case 'kapha': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getDoshaDescription = (dosha: string) => {
    switch (dosha) {
      case 'vata': 
        return {
          title: 'Vata Constitution',
          description: 'You have a predominant Vata constitution, characterized by movement, creativity, and change.',
          traits: ['Creative and energetic', 'Quick thinking', 'Variable appetite', 'Light sleeper']
        };
      case 'pitta':
        return {
          title: 'Pitta Constitution',
          description: 'You have a predominant Pitta constitution, characterized by transformation, intelligence, and leadership.',
          traits: ['Focused and determined', 'Strong appetite', 'Natural leader', 'Good concentration']
        };
      case 'kapha':
        return {
          title: 'Kapha Constitution',
          description: 'You have a predominant Kapha constitution, characterized by stability, strength, and nurturing.',
          traits: ['Calm and steady', 'Strong build', 'Loving nature', 'Good endurance']
        };
      default:
        return { title: '', description: '', traits: [] };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (results) {
    const doshaInfo = getDoshaDescription(results.primaryDosha);
    const total = results.doshaScores.vata + results.doshaScores.pitta + results.doshaScores.kapha;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
        <header className="bg-green-700 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold">AyurBalance</span>
            </div>
            <span className="text-yellow-400">Welcome back, {user?.name}!</span>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Dosha Assessment Results</h1>
                <div className={`w-24 h-24 ${getDoshaColor(results.primaryDosha)} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white text-3xl font-bold">
                    {results.primaryDosha.charAt(0).toUpperCase()}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-700 mb-2">{doshaInfo.title}</h2>
                <p className="text-gray-600">{doshaInfo.description}</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-purple-50 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-purple-700">Vata</h3>
                    <span className="text-purple-600 font-bold">
                      {Math.round((results.doshaScores.vata / total) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-purple-200 rounded-full h-4">
                    <div 
                      className="bg-purple-500 h-4 rounded-full transition-all duration-1000"
                      style={{ width: `${(results.doshaScores.vata / total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-red-50 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-red-700">Pitta</h3>
                    <span className="text-red-600 font-bold">
                      {Math.round((results.doshaScores.pitta / total) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-red-200 rounded-full h-4">
                    <div 
                      className="bg-red-500 h-4 rounded-full transition-all duration-1000"
                      style={{ width: `${(results.doshaScores.pitta / total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-xl">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-green-700">Kapha</h3>
                    <span className="text-green-600 font-bold">
                      {Math.round((results.doshaScores.kapha / total) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-green-200 rounded-full h-4">
                    <div 
                      className="bg-green-500 h-4 rounded-full transition-all duration-1000"
                      style={{ width: `${(results.doshaScores.kapha / total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Key Traits</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {doshaInfo.traits.map((trait, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-gray-700">{trait}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Personalized Recommendations</h3>
                <div className="space-y-3">
                  {results.recommendations.map((rec: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                        <span className="text-white text-sm font-bold">{index + 1}</span>
                      </div>
                      <span className="text-gray-700">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => navigate('/patient/dashboard')}
                  className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-yellow-500 text-green-800 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Retake Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const canProceed = answers[currentQ?.id];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      <header className="bg-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-yellow-400" />
            <span className="text-2xl font-bold">AyurBalance</span>
          </div>
          <span className="text-yellow-400">Dosha Assessment</span>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-yellow-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{currentQ?.question}</h2>
            
            <div className="space-y-4 mb-8">
              {currentQ?.options.map((option, index) => (
                <label 
                  key={index}
                  className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    answers[currentQ.id] === option.text 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQ.id}
                    value={option.text}
                    checked={answers[currentQ.id] === option.text}
                    onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
                    className="sr-only"
                  />
                  <span className="text-gray-700">{option.text}</span>
                </label>
              ))}
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
                className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Previous</span>
              </button>

              {isLastQuestion ? (
                <button
                  onClick={submitAssessment}
                  disabled={!canProceed || submitting}
                  className="flex items-center space-x-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{submitting ? 'Analyzing...' : 'Get Results'}</span>
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestion(prev => prev + 1)}
                  disabled={!canProceed}
                  className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoshaAssessment;