import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { courseAPI } from '../services/api';
import { ArrowLeft, Star, Clock, DollarSign, BookOpen, Target, Award, Users } from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  
  const { data: course, isLoading, error } = useQuery(
    ['course', id],
    () => courseAPI.getById(id).then(res => res.data),
    { enabled: !!id }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <p className="text-gray-600 mb-4">The course you're looking for doesn't exist.</p>
          <Link to="/courses" className="btn-primary">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const jobProspects = course.jobProspects ? JSON.parse(course.jobProspects) : [];
  const furtherStudies = course.furtherStudies ? JSON.parse(course.furtherStudies) : [];
  const entranceExams = course.entranceExams ? JSON.parse(course.entranceExams) : [];
  const skillDevelopment = course.skillDevelopment ? JSON.parse(course.skillDevelopment) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link 
          to="/courses" 
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="card mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {course.name}
                  </h1>
                  <div className="flex items-center text-lg text-gray-600 mb-2">
                    <BookOpen className="h-5 w-5 mr-2" />
                    {course.degree}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.durationYears} years • {course.totalSemesters} semesters
                  </div>
                </div>
                {course.rating && (
                  <div className="flex items-center text-lg">
                    <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                    <span className="font-semibold">{course.rating.toFixed(1)}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  course.isGovernment 
                    ? 'bg-green-100 text-green-800'
                    : course.isPrivate
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {course.isGovernment ? 'Government' : course.isPrivate ? 'Private' : 'Other'}
                </span>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                  {course.type.replace('_', ' ')}
                </span>
                {course.isOnline && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                    Online Available
                  </span>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed">
                {course.description}
              </p>
            </div>

            {/* Course Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Eligibility */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Target className="h-5 w-5 mr-2 text-primary-600" />
                  Eligibility Criteria
                </h3>
                <p className="text-gray-700 text-sm">
                  {course.eligibilityCriteria || 'Contact the institution for detailed eligibility criteria.'}
                </p>
              </div>

              {/* Admission Process */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary-600" />
                  Admission Process
                </h3>
                <p className="text-gray-700 text-sm">
                  {course.admissionProcess || 'Contact the institution for admission details.'}
                </p>
              </div>
            </div>

            {/* Job Prospects */}
            {jobProspects.length > 0 && (
              <div className="card mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Award className="h-5 w-5 mr-2 text-primary-600" />
                  Career Opportunities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {jobProspects.map((job, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                      {job}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Further Studies */}
            {furtherStudies.length > 0 && (
              <div className="card mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Further Studies Options
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {furtherStudies.map((study, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {study}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Developed */}
            {skillDevelopment.length > 0 && (
              <div className="card mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Skills You'll Develop
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillDevelopment.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Fees */}
            <div className="card mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-primary-600" />
                Fee Structure
              </h3>
              <div className="space-y-2">
                {course.feesPerYear && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Per Year:</span>
                    <span className="font-semibold">₹{course.feesPerYear.toLocaleString()}</span>
                  </div>
                )}
                {course.totalFees && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Fees:</span>
                    <span className="font-semibold">₹{course.totalFees.toLocaleString()}</span>
                  </div>
                )}
                {!course.feesPerYear && !course.totalFees && (
                  <p className="text-gray-500 text-sm">Contact institution for fee details</p>
                )}
              </div>
            </div>

            {/* Entrance Exams */}
            {entranceExams.length > 0 && (
              <div className="card mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Entrance Exams
                </h3>
                <div className="space-y-2">
                  {entranceExams.map((exam, index) => (
                    <div key={index} className="text-sm text-gray-700">
                      • {exam}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="card">
              <div className="space-y-3">
                <button className="w-full btn-primary">
                  Add to Wishlist
                </button>
                <button className="w-full btn-secondary">
                  Contact Institution
                </button>
                <button className="w-full border border-primary-600 text-primary-600 hover:bg-primary-50 font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                  Get More Info
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
