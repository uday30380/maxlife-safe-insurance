import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import RiskAssessment from './pages/RiskAssessment';
import InsurancePlans from './pages/InsurancePlans';
import ClaimsAndAlerts from './pages/ClaimsAndAlerts';
import AdminAnalytics from './pages/AdminAnalytics';
import Settings from './pages/Settings';

import { AuthProvider, useAuth } from './context/AuthContext';

// Auth Guard Component
const RequireAuth = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  // If user is logged in but profile is missing or incomplete (e.g. from Google Login without setup)
  const isProfileIncomplete = !currentUser.profileData || !currentUser.profileData.onboardingComplete;
  
  if (isProfileIncomplete) {
    const isOnboardingPage = window.location.pathname === '/onboarding';
    if (!isOnboardingPage) {
      return <Navigate to="/onboarding" replace />;
    }
  }
  
  return children;
};

// Public Only Form (redirect to dashboard if logged in)
const PublicRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          
          <Route element={<RequireAuth><Layout /></RequireAuth>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/risk" element={<RiskAssessment />} />
            <Route path="/plans" element={<InsurancePlans />} />
            <Route path="/claims" element={<ClaimsAndAlerts />} />
            <Route path="/admin" element={<AdminAnalytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/onboarding" element={<Onboarding />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
