import React, { useState } from 'react';

const PrivacyCenter = () => {
  const [consent, setConsent] = useState(() => JSON.parse(localStorage.getItem('consent') || 'true'));
  const [retention, setRetention] = useState(() => localStorage.getItem('retention') || '12');

  const exportData = () => {
    const data = { profile: { name: 'Demo User' }, prefs: { lang: localStorage.getItem('lang') } };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'student_data.json'; a.click(); URL.revokeObjectURL(url);
  };

  const save = () => {
    localStorage.setItem('consent', JSON.stringify(consent));
    localStorage.setItem('retention', retention);
    alert('Saved');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Center</h1>
        <div className="card space-y-4">
          <div>
            <h3 className="font-semibold mb-1">Data Export</h3>
            <button className="btn-secondary" onClick={exportData}>Download My Data (JSON)</button>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Consent</h3>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I consent to personalized recommendations.
            </label>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Data Retention (months)</h3>
            <select className="input-field w-40" value={retention} onChange={(e) => setRetention(e.target.value)}>
              <option value="6">6</option>
              <option value="12">12</option>
              <option value="24">24</option>
            </select>
          </div>
          <div>
            <button className="btn-primary" onClick={save}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyCenter;
