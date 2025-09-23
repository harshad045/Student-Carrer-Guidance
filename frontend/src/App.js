import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import Scholarships from './pages/Scholarships';
import CareerRoadmap from './pages/CareerRoadmap';
import SkillGap from './pages/SkillGap';
import AIAssistant from './pages/AIAssistant';
import Eligibility from './pages/Eligibility';
import LoanEMI from './pages/LoanEMI';
import SearchAll from './pages/SearchAll';
import Colleges from './pages/Colleges';
import Compare from './pages/Compare';
import PrivacyCenter from './pages/PrivacyCenter';
import AuditTrail from './pages/AuditTrail';
import AdminAnalytics from './pages/AdminAnalytics';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:id" element={<ProtectedRoute><CourseDetails /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                <Route path="/scholarships" element={<Scholarships />} />
                <Route path="/roadmap" element={<CareerRoadmap />} />
                <Route path="/skill-gap" element={<SkillGap />} />
                <Route path="/ai" element={<AIAssistant />} />

                <Route path="/eligibility" element={<Eligibility />} />
                <Route path="/loan-emi" element={<LoanEMI />} />
                <Route path="/search-all" element={<SearchAll />} />
                <Route path="/colleges" element={<Colleges />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/privacy" element={<PrivacyCenter />} />
                <Route path="/audit" element={<AuditTrail />} />
                <Route path="/admin-analytics" element={<AdminAnalytics />} />
              </Routes>
            </main>
            <Toaster position="top-right" />
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
