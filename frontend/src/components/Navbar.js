import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../contexts/I18nContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { language, setLanguage, languages, t } = useI18n();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const NavLinks = () => (
    <>
      <Link to="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('home')}</Link>
      <Link to="/courses" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('courses')}</Link>
      <Link to="/scholarships" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('scholarships')}</Link>
      <Link to="/roadmap" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('roadmap')}</Link>
      <Link to="/skill-gap" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('skillGap')}</Link>
      <Link to="/ai" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('ai')}</Link>
      <div className="relative">
        <button onClick={() => setMoreOpen(!moreOpen)} className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">More ▾</button>
        {moreOpen && (
          <div className="absolute left-0 mt-2 bg-white border rounded shadow z-50 w-56">
            <Link to="/eligibility" className="block px-4 py-2 text-sm hover:bg-gray-50">Eligibility</Link>
            <Link to="/loan-emi" className="block px-4 py-2 text-sm hover:bg-gray-50">Loan EMI</Link>
            <Link to="/search-all" className="block px-4 py-2 text-sm hover:bg-gray-50">Search</Link>
            <Link to="/colleges" className="block px-4 py-2 text-sm hover:bg-gray-50">Colleges</Link>
            <Link to="/compare" className="block px-4 py-2 text-sm hover:bg-gray-50">Compare</Link>
            <Link to="/privacy" className="block px-4 py-2 text-sm hover:bg-gray-50">Privacy Center</Link>
            <Link to="/audit" className="block px-4 py-2 text-sm hover:bg-gray-50">Audit Trail</Link>
            <Link to="/admin-analytics" className="block px-4 py-2 text-sm hover:bg-gray-50">Admin Analytics</Link>
          </div>
        )}
      </div>
    </>
  );

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-gray-900">StudentGuide</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <NavLinks />
            <select className="input-field w-32 h-9 py-1" value={language} onChange={(e) => setLanguage(e.target.value)}>
              {languages.map(l => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">
                  <User className="h-4 w-4" />
                  <span>{user?.username}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t('profile')}</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t('logout')}</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium">{t('login')}</Link>
                <Link to="/register" className="btn-primary">{t('register')}</Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-primary-600 p-2">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
              <NavLinks />
              <select className="input-field w-full" value={language} onChange={(e) => setLanguage(e.target.value)}>
                {languages.map(l => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
