import React from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { courseAPI, studentAPI } from '../services/api';
import { BookOpen, Target, TrendingUp, Award, Search, Filter } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const { data: courses, isLoading: coursesLoading } = useQuery(
    'recommendedCourses',
    () => courseAPI.getRecommendations().then(res => res.data),
    { staleTime: 5 * 60 * 1000 }
  );

  const { data: profile, isLoading: profileLoading } = useQuery(
    'studentProfile',
    () => studentAPI.getProfile().then(res => res.data),
    { enabled: !!user }
  );

  const quickActions = [
    {
      title: 'Browse Courses',
      description: 'Explore available courses',
      icon: <BookOpen className="h-6 w-6" />,
      link: '/courses',
      color: 'bg-blue-500'
    },
    {
      title: 'Career Assessment',
      description: 'Take career assessment',
      icon: <Target className="h-6 w-6" />,
      link: '/assessment',
      color: 'bg-green-500'
    },
    {
      title: 'Find Scholarships',
      description: 'Search for scholarships',
      icon: <Award className="h-6 w-6" />,
      link: '/scholarships',
      color: 'bg-purple-500'
    },
    {
      title: 'Update Profile',
      description: 'Complete your profile',
      icon: <TrendingUp className="h-6 w-6" />,
      link: '/profile',
      color: 'bg-orange-500'
    }
  ];

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {profile?.firstName || user?.username}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's what's happening with your career journey.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="card hover:shadow-lg transition-shadow duration-200"
              >
                <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4`}>
                  {action.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {action.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Recommended Courses */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recommended Courses</h2>
            <Link to="/courses" className="text-primary-600 hover:text-primary-700 flex items-center">
              View all courses
              <Search className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="card animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses?.slice(0, 6).map((course) => (
                <div key={course.id} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {course.name}
                    </h3>
                    {course.rating && (
                      <span className="text-sm text-gray-500 flex items-center">
                        ⭐ {course.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {course.degree} • {course.durationYears} years
                  </p>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {course.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary-600">
                      {course.feesPerYear ? `₹${course.feesPerYear.toLocaleString()}/year` : 'Contact for fees'}
                    </span>
                    <Link
                      to={`/courses/${course.id}`}
                      className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Completion */}
        {profile && (
          <div className="card bg-primary-50 border-primary-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-primary-900">
                  Complete Your Profile
                </h3>
                <p className="mt-1 text-sm text-primary-700">
                  Add your interests, career goals, and academic details to get more personalized recommendations.
                </p>
                <div className="mt-3">
                  <Link
                    to="/profile"
                    className="btn-primary text-sm"
                  >
                    Update Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
