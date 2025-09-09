import React from 'react';
import { Link } from 'react-router-dom';
import { Star, User, Stethoscope, Heart, TrendingUp, Award } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-green-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-yellow-400" />
            <span className="text-2xl font-bold">AyurBalance</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-yellow-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-yellow-400 transition-colors">About Ayurveda</a>
            <a href="#features" className="hover:text-yellow-400 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-yellow-400 transition-colors">Testimonials</a>
            <a href="#support" className="hover:text-yellow-400 transition-colors">Support</a>
          </nav>
          <Link 
            to="/login" 
            className="bg-yellow-500 text-green-800 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
          >
            Login
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Your <span className="text-green-800">Dosha</span> Balance
            </h1>
            <p className="text-xl mb-8 text-green-800">
              Unlock personalized Ayurvedic wisdom with AI-powered dosha analysis and custom diet plans tailored to your unique constitution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/assessment" 
                className="bg-yellow-500 text-green-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition-colors inline-block"
              >
                Take Dosha Test
              </Link>
              <button className="bg-transparent border-2 border-green-800 text-green-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-800 hover:text-white transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Understanding Ayurveda Section */}
      <section id="about" className="py-20 bg-cream-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Understanding Ayurveda</h2>
          <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            Ayurveda, the ancient science of life, recognizes three fundamental doshas that govern our physical and mental well-being.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-purple-600">Vata</h3>
              <p className="text-gray-600 mb-4">
                The energy of movement, governing circulation, breathing, and nervous system functions.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Creative & Energetic</li>
                <li>• Light & Quick</li>
                <li>• Variable Appetite</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-red-500 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-red-600">Pitta</h3>
              <p className="text-gray-600 mb-4">
                The energy of transformation, controlling digestion, metabolism, and intelligence.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Focused & Determined</li>
                <li>• Strong Appetite</li>
                <li>• Natural Leader</li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-green-600">Kapha</h3>
              <p className="text-gray-600 mb-4">
                The energy of building, providing stability, strength and immunity to the body.
              </p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Calm & Steady</li>
                <li>• Strong Build</li>
                <li>• Loving Nature</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Platform Features</h2>
          <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            Experience the power of ancient wisdom combined with modern technology for optimal health.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">AI Dosha Analysis</h3>
              <p className="text-gray-600">
                Advanced algorithms analyze your responses to provide accurate dosha identification and imbalance detection.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Custom Diet Plans</h3>
              <p className="text-gray-600">
                Personalized nutrition plans based on your dosha constitution and current health goals.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Progress Tracking</h3>
              <p className="text-gray-600">
                Monitor your journey with detailed analytics and progress reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="testimonials" className="py-20 bg-cream-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Success Stories</h2>
          <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            Discover how our platform has transformed lives through personalized Ayurvedic guidance.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h4 className="text-lg font-bold mb-2">Sarah Johnson</h4>
              <p className="text-gray-600 mb-4 text-sm">
                "The personalized diet plan has dramatically improved my digestive issues and given me increased energy throughout the day."
              </p>
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h4 className="text-lg font-bold mb-2">Michael Chen</h4>
              <p className="text-gray-600 mb-4 text-sm">
                "As a busy professional, the app's recommendations have been easy to follow and remarkably effective."
              </p>
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h4 className="text-lg font-bold mb-2">Priya Patel</h4>
              <p className="text-gray-600 mb-4 text-sm">
                "The dosha assessment was incredibly accurate and the suggested modifications reduced my anxiety significantly."
              </p>
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Transform Your Health?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands who have discovered their optimal health through personalized Ayurvedic guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="bg-white text-orange-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              <User className="h-5 w-5 mr-2" />
              Sign Up Now
            </Link>
            <Link 
              to="/assessment" 
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors inline-block"
            >
              Take Dosha Test
            </Link>
          </div>
        </div>
      </section>

      {/* Login Type Selection */}
      <section className="py-20 bg-cream-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Choose Your Login Type</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Access our specialized portal based on your role.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Patient Portal</h3>
              <p className="text-gray-600 mb-6">
                Access your dosha analysis, personalized diet plans, and wellness journey progress.
              </p>
              <Link 
                to="/register?type=patient" 
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-block w-full"
              >
                Patient Login
              </Link>
              <Link 
                to="/register?type=patient" 
                className="text-green-600 hover:text-green-700 text-sm mt-2 inline-block"
              >
                Register as Patient
              </Link>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Dietitian Portal</h3>
              <p className="text-gray-600 mb-6">
                Manage your patients, create custom plans, and monitor patient progress.
              </p>
              <Link 
                to="/register?type=dietitian" 
                className="bg-yellow-500 text-green-800 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors inline-block w-full"
              >
                Dietitian Login
              </Link>
              <Link 
                to="/register?type=dietitian" 
                className="text-yellow-600 hover:text-yellow-700 text-sm mt-2 inline-block"
              >
                Register as Dietitian
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Help & Support */}
      <section id="support" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">Help & Support</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            We're here to help you on your Ayurvedic journey. Find answers or get in touch with our support team.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-yellow-50 p-8 rounded-xl">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">?</span>
              </div>
              <h3 className="text-xl font-bold mb-4">FAQs</h3>
              <p className="text-gray-600 mb-6">
                Find quick answers to common questions about doshas, diet plans, and using our platform.
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                View FAQs
              </button>
            </div>
            
            <div className="bg-red-50 p-8 rounded-xl">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Contact Us</h3>
              <p className="text-gray-600 mb-6">
                Get in touch with our wellness experts for personalized support.
              </p>
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-yellow-400" />
                <span className="text-xl font-bold">AyurBalance</span>
              </div>
              <p className="text-green-200 text-sm">
                Transforming lives through personalized Ayurvedic guidance and modern technology.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-200">
                <li><a href="#about" className="hover:text-white">About Ayurveda</a></li>
                <li><a href="#features" className="hover:text-white">Platform Features</a></li>
                <li><a href="#testimonials" className="hover:text-white">Success Stories</a></li>
                <li><Link to="/assessment" className="hover:text-white">Take Assessment</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-green-200">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">FAQs</a></li>
                <li><a href="#" className="hover:text-white">Expert Consultations</a></li>
                <li><a href="#" className="hover:text-white">Live Chat</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-green-200">
                <li>📧 support@ayurbalance.com</li>
                <li>📞 1-800-AYUR-HELP</li>
                <li>🌐 www.ayurbalance.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
            <p>&copy; 2024 AyurBalance. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;