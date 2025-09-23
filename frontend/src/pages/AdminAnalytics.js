import React, { useState } from 'react';

const AdminAnalytics = () => {
  const [flags, setFlags] = useState(() => JSON.parse(localStorage.getItem('featureFlags') || '{}'));

  const toggleFlag = (key) => {
    const next = { ...flags, [key]: !flags[key] };
    setFlags(next);
    localStorage.setItem('featureFlags', JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Analytics & Experiments</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="card">
            <div className="text-sm text-gray-600">Active Students</div>
            <div className="text-3xl font-bold">1,284</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600">Avg Skill Progress</div>
            <div className="text-3xl font-bold">67%</div>
          </div>
          <div className="card">
            <div className="text-sm text-gray-600">Conversion Funnel (Apply)</div>
            <div className="text-3xl font-bold">12.5%</div>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">Recommendation CTR</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Courses</div><div className="text-2xl font-bold">8.2%</div></div>
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Scholarships</div><div className="text-2xl font-bold">5.9%</div></div>
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Skills</div><div className="text-2xl font-bold">10.1%</div></div>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">Content Freshness</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Courses Updated</div><div className="text-2xl font-bold">92%</div></div>
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Colleges Verified</div><div className="text-2xl font-bold">76%</div></div>
            <div className="p-3 border rounded"><div className="text-sm text-gray-600">Scholarships Current</div><div className="text-2xl font-bold">81%</div></div>
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">A/B Tests</h2>
          <div className="space-y-2">
            {['newRecoUI','aiCitations','scholarshipBadge'].map((k) => (
              <label key={k} className="flex items-center justify-between p-2 border rounded">
                <div className="font-medium">{k}</div>
                <input type="checkbox" checked={!!flags[k]} onChange={() => toggleFlag(k)} />
              </label>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Feature Flags</h2>
          <div className="text-sm text-gray-600">Persisted in localStorage</div>
          <pre className="mt-2 bg-gray-100 p-3 rounded text-xs">{JSON.stringify(flags, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
