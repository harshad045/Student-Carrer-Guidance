import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { studentAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, MapPin, GraduationCap, Target, Heart } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  const { data: profile, isLoading } = useQuery(
    'studentProfile',
    () => studentAPI.getProfile().then(res => res.data),
    { enabled: !!user }
  );

  const updateProfileMutation = useMutation(
    (profileData) => studentAPI.updateProfile(profileData),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('studentProfile');
        toast.success('Profile updated successfully!');
        setIsEditing(false);
      },
      onError: (error) => {
        toast.error('Failed to update profile');
      }
    }
  );

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: profile
  });

  const onSubmit = (data) => {
    updateProfileMutation.mutate(data);
  };

  const handleEdit = () => {
    reset(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    reset(profile);
    setIsEditing(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile not found</h2>
          <p className="text-gray-600">Please complete your registration first.</p>
        </div>
      </div>
    );
  }

  const interests = profile.interests ? JSON.parse(profile.interests) : [];
  const careerGoals = profile.careerGoals ? JSON.parse(profile.careerGoals) : [];
  const preferredLocations = profile.preferredLocations ? JSON.parse(profile.preferredLocations) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="card mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="text-gray-600">@{user?.username}</p>
            </div>
            <button
              onClick={handleEdit}
              className="btn-primary"
            >
              Edit Profile
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2 text-primary-600" />
                  Personal Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    {isEditing ? (
                      <input
                        {...register('firstName', { required: 'First name is required' })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.firstName}</p>
                    )}
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    {isEditing ? (
                      <input
                        {...register('lastName', { required: 'Last name is required' })}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.lastName}</p>
                    )}
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <p className="text-gray-900 flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {user?.email}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        {...register('phoneNumber')}
                        className="input-field"
                        placeholder="Enter phone number"
                      />
                    ) : (
                      <p className="text-gray-900 flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        {profile.phoneNumber || 'Not provided'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Birth
                    </label>
                    {isEditing ? (
                      <input
                        {...register('dateOfBirth')}
                        type="date"
                        className="input-field"
                      />
                    ) : (
                      <p className="text-gray-900">
                        {profile.dateOfBirth || 'Not provided'}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-primary-600" />
                  Address Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    {isEditing ? (
                      <textarea
                        {...register('address')}
                        className="input-field"
                        rows="3"
                        placeholder="Enter your address"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.address || 'Not provided'}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      {isEditing ? (
                        <input
                          {...register('city')}
                          className="input-field"
                          placeholder="Enter city"
                        />
                      ) : (
                        <p className="text-gray-900">{profile.city || 'Not provided'}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State
                      </label>
                      {isEditing ? (
                        <input
                          {...register('state')}
                          className="input-field"
                          placeholder="Enter state"
                        />
                      ) : (
                        <p className="text-gray-900">{profile.state || 'Not provided'}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Pincode
                      </label>
                      {isEditing ? (
                        <input
                          {...register('pincode')}
                          className="input-field"
                          placeholder="Enter pincode"
                        />
                      ) : (
                        <p className="text-gray-900">{profile.pincode || 'Not provided'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2 text-primary-600" />
                  Academic Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Class 12 Board
                    </label>
                    {isEditing ? (
                      <input
                        {...register('class12Board')}
                        className="input-field"
                        placeholder="e.g., CBSE, ICSE, State Board"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.class12Board || 'Not provided'}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Class 12 Percentage
                    </label>
                    {isEditing ? (
                      <input
                        {...register('class12Percentage', { 
                          min: 0, 
                          max: 100,
                          valueAsNumber: true 
                        })}
                        type="number"
                        className="input-field"
                        placeholder="Enter percentage"
                      />
                    ) : (
                      <p className="text-gray-900">
                        {profile.class12Percentage ? `${profile.class12Percentage}%` : 'Not provided'}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Class 12 Year
                    </label>
                    {isEditing ? (
                      <input
                        {...register('class12Year', { 
                          min: 2000, 
                          max: new Date().getFullYear(),
                          valueAsNumber: true 
                        })}
                        type="number"
                        className="input-field"
                        placeholder="Enter year"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.class12Year || 'Not provided'}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Budget Range
                    </label>
                    {isEditing ? (
                      <select
                        {...register('budgetRange')}
                        className="input-field"
                      >
                        <option value="">Select budget range</option>
                        <option value="0-50000">₹0 - ₹50,000</option>
                        <option value="50000-100000">₹50,000 - ₹1,00,000</option>
                        <option value="100000-200000">₹1,00,000 - ₹2,00,000</option>
                        <option value="200000-500000">₹2,00,000 - ₹5,00,000</option>
                        <option value="500000+">₹5,00,000+</option>
                      </select>
                    ) : (
                      <p className="text-gray-900">{profile.budgetRange || 'Not provided'}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Interests */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Heart className="h-5 w-5 mr-2 text-primary-600" />
                  Interests
                </h3>
                {interests.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {interest}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No interests added yet</p>
                )}
              </div>

              {/* Career Goals */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Target className="h-5 w-5 mr-2 text-primary-600" />
                  Career Goals
                </h3>
                {careerGoals.length > 0 ? (
                  <div className="space-y-2">
                    {careerGoals.map((goal, index) => (
                      <div key={index} className="flex items-start text-sm text-gray-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                        {goal}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No career goals added yet</p>
                )}
              </div>

              {/* Preferred Locations */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Preferred Study Locations
                </h3>
                {preferredLocations.length > 0 ? (
                  <div className="space-y-1">
                    {preferredLocations.map((location, index) => (
                      <div key={index} className="text-sm text-gray-700">
                        • {location}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No preferred locations added yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={handleCancel}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updateProfileMutation.isLoading}
                className="btn-primary"
              >
                {updateProfileMutation.isLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
