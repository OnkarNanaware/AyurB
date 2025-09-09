import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, User, Upload, TrendingUp, Calendar, MessageSquare, Camera, Target, Award, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { API_BASE_URL } from '../config/api';

const PatientDashboard = () => {
  const { user, logout, token } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dietPlans, setDietPlans] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDietPlans();
  }, []);

  const fetchDietPlans = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/diet-plans/my-plans`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setDietPlans(data);
    } catch (error) {
      console.error('Failed to fetch diet plans:', error);
    }
  };

  const generateDietPlan = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/diet-plans/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          doshaType: user?.doshaProfile?.primaryDosha || 'vata',
          restrictions: [],
        }),
      });
      const data = await response.json();
      setDietPlans(prev => [data, ...prev]);
    } catch (error) {
      console.error('Failed to generate diet plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const uploadMealPhoto = async (file: File, mealType: string) => {
    const formData = new FormData();
    formData.append('mealPhoto', file);
    formData.append('mealType', mealType);
    formData.append('dietPlanId', dietPlans[0]?.id || '');
    formData.append('date', new Date().toISOString());

    try {
      const response = await fetch(`${API_BASE_URL}/progress/upload-meal`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await response.json();
      console.log('Meal photo uploaded:', data);
    } catch (error) {
      console.error('Failed to upload meal photo:', error);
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

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h2>
        <p className="text-green-800">Let's continue your Ayurvedic journey today.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4">
            <Link 
              to="/assessment"
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <Target className="h-8 w-8 text-green-600" />
                <span className="text-sm text-green-600 font-medium">Start Assessment</span>
              </div>
              <h3 className="font-semibold text-gray-800">Select Dietician</h3>
              <p className="text-sm text-gray-600">Connect with certified Ayurvedic dieticians</p>
            </Link>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <TrendingUp className="h-8 w-8 text-red-600" />
                <span className="text-sm text-red-600 font-medium">Take Test</span>
              </div>
              <h3 className="font-semibold text-gray-800">Dosha Assessment</h3>
              <p className="text-sm text-gray-600">Retake your weekly dosha evaluation</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <Camera className="h-8 w-8 text-yellow-600" />
                <span className="text-sm text-yellow-600 font-medium">Upload Now</span>
              </div>
              <h3 className="font-semibold text-gray-800">Upload Meal</h3>
              <p className="text-sm text-gray-600">Track your daily nutrition intake</p>
            </div>
          </div>

          {/* Your Dosha Profile */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Your Dosha Profile</h3>
            {user?.doshaProfile ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Primary Dosha</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-4 h-4 rounded-full ${getDoshaColor(user.doshaProfile.primaryDosha)}`}></div>
                    <span className="capitalize font-semibold">{user.doshaProfile.primaryDosha}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-purple-600">Vata</span>
                      <span className="text-sm">{user.doshaProfile.vata}</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(user.doshaProfile.vata / 15) * 100}%` }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-red-600">Pitta</span>
                      <span className="text-sm">{user.doshaProfile.pitta}</span>
                    </div>
                    <div className="w-full bg-red-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: `${(user.doshaProfile.pitta / 15) * 100}%` }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-green-600">Kapha</span>
                      <span className="text-sm">{user.doshaProfile.kapha}</span>
                    </div>
                    <div className="w-full bg-green-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(user.doshaProfile.kapha / 15) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-yellow-500 text-green-800 py-2 px-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
                  Take Test
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">Complete your dosha assessment to get started</p>
                <Link 
                  to="/assessment"
                  className="inline-block bg-green-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Start Assessment
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Daily Streak */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Daily Streak</h3>
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Clock className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">0 Days</div>
              <p className="text-gray-600 text-sm mb-4">Start your streak!</p>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-sm">
                Upload your first meal
              </button>
            </div>
          </div>

          {/* Ask Ayur Assistant */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Ask Ayur Assistant</h3>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">How can I help with your Ayurvedic journey today?</p>
            </div>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask about your doshas..."
                className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 pr-10"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-yellow-500 text-white p-1 rounded-full">
                <MessageSquare className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDietPlans = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">My Diet Plans</h2>
        <button
          onClick={generateDietPlan}
          disabled={loading}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate New Plan'}
        </button>
      </div>

      {dietPlans.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600 mb-4">No diet plans yet. Generate your first personalized plan!</p>
          <button
            onClick={generateDietPlan}
            disabled={loading}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            {loading ? 'Generating...' : 'Generate Diet Plan'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {dietPlans.map((plan: any) => (
            <div key={plan._id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{plan.title}</h3>
                  <p className="text-gray-600">{plan.description}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      plan.status === 'active' ? 'bg-green-100 text-green-800' :
                      plan.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {plan.status}
                    </span>
                    <span className="text-sm text-gray-500">
                      Duration: {plan.duration} days
                    </span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getDoshaColor(plan.doshaType)}`}>
                  <span className="text-white font-bold">
                    {plan.doshaType.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mt-4">
                {Object.entries(plan.meals).map(([mealType, items]: [string, any]) => (
                  <div key={mealType} className="border border-gray-200 rounded-lg p-3">
                    <h4 className="font-medium text-gray-800 capitalize mb-2">{mealType}</h4>
                    <div className="space-y-1">
                      {items.slice(0, 2).map((item: any, index: number) => (
                        <div key={index} className="text-sm text-gray-600">
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Progress Tracking</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Upload Meal Photo</h3>
          <div className="grid grid-cols-2 gap-4">
            {['breakfast', 'lunch', 'dinner', 'snacks'].map((mealType) => (
              <div key={mealType} className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 capitalize mb-2">{mealType}</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      uploadMealPhoto(file, mealType);
                    }
                  }}
                  className="hidden"
                  id={`upload-${mealType}`}
                />
                <label
                  htmlFor={`upload-${mealType}`}
                  className="bg-green-600 text-white px-3 py-1 rounded text-xs cursor-pointer hover:bg-green-700 transition-colors"
                >
                  Upload
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Today's Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Meal Compliance</span>
                <span className="text-sm font-semibold">75%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Dosha Balance</span>
                <span className="text-sm font-semibold">Good</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold">AyurBalance</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-yellow-400">Dr. {user?.name}</span>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-green-800" />
                </div>
                <span className="font-semibold">{user?.name}</span>
              </div>
              <button
                onClick={logout}
                className="text-yellow-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex space-x-8">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-white rounded-xl shadow-lg p-6">
            <nav className="space-y-2">
              {[
                { id: 'overview', label: 'Dashboard Overview', icon: TrendingUp },
                { id: 'diet-plans', label: 'Diet Plans', icon: Calendar },
                { id: 'progress', label: 'Progress Tracking', icon: Award },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === item.id
                        ? 'bg-green-100 text-green-700 font-semibold'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'diet-plans' && renderDietPlans()}
            {activeTab === 'progress' && renderProgress()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;