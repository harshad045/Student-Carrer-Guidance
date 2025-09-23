import React, { useEffect, useMemo, useState } from 'react';
import { mockAPI } from '../services/api';
import { useI18n } from '../contexts/I18nContext';

const SearchAll = () => {
  const { language } = useI18n();
  const [q, setQ] = useState('engineering delhi');
  const [res, setRes] = useState({ colleges: [], scholarships: [] });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('savedSearches') || '[]'));

  const search = async () => {
    setLoading(true);
    const r = await mockAPI.searchAll(q, language);
    setRes(r);
    setLoading(false);
  };

  useEffect(() => { search(); /* initial */ }, []);

  const saveSearch = () => {
    const entry = { q, language, alert: true, ts: Date.now() };
    const next = [entry, ...saved].slice(0, 20);
    setSaved(next);
    localStorage.setItem('savedSearches', JSON.stringify(next));
  };

  const toggleAlert = (idx) => {
    const next = saved.map((s, i) => i === idx ? { ...s, alert: !s.alert } : s);
    setSaved(next);
    localStorage.setItem('savedSearches', JSON.stringify(next));
  };

  const summary = useMemo(() => `${res.colleges.length} colleges, ${res.scholarships.length} scholarships`, [res]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Search (Semantic-like)</h1>
        <div className="card mb-4">
          <div className="flex gap-2">
            <input className="input-field flex-1" placeholder="Search colleges/courses/scholarships..." value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key==='Enter' && search()} />
            <button className="btn-primary" onClick={search}>{loading ? '...' : 'Search'}</button>
            <button className="btn-secondary" onClick={saveSearch}>Save</button>
          </div>
          <div className="text-sm text-gray-600 mt-2">{summary}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-3">Colleges</h2>
            <div className="space-y-3">
              {res.colleges.map((c) => (
                <div key={c.id} className="p-3 border rounded-lg">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-sm text-gray-600">{c.city}, {c.state} • NAAC {c.naac} • NIRF {c.nirf}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h2 className="text-xl font-semibold mb-3">Scholarships</h2>
            <div className="space-y-3">
              {res.scholarships.map((s) => (
                <div key={s.id} className="p-3 border rounded-lg">
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-sm text-gray-600">State: {s.state} • Deadline: {s.deadline}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card mt-6">
          <h2 className="text-xl font-semibold mb-3">Saved Searches</h2>
          {saved.length === 0 ? (
            <div className="text-sm text-gray-600">No saved searches yet.</div>
          ) : (
            <div className="space-y-2">
              {saved.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <div className="font-medium">{s.q}</div>
                    <div className="text-xs text-gray-600">{new Date(s.ts).toLocaleString()} • Lang: {s.language}</div>
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={s.alert} onChange={() => toggleAlert(i)} /> Alerts
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchAll;
