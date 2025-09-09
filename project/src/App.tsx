import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DietitianDashboard from './pages/DietitianDashboard';
import DoshaAssessment from './pages/DoshaAssessment';
import ProtectedRoute from './components/ProtectedRoute';

function AppRoutes() {
  const { user } = useAuth();
  
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route 
        path="/assessment" 
        element={
          <ProtectedRoute>
            <DoshaAssessment />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/patient/dashboard" 
        element={
          <ProtectedRoute userType="patient">
            <PatientDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dietitian/dashboard" 
        element={
          <ProtectedRoute userType="dietitian">
            <DietitianDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          user ? (
            <Navigate to={user.userType === 'patient' ? '/patient/dashboard' : '/dietitian/dashboard'} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;