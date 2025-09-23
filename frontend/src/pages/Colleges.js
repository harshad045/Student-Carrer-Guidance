import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { mockAPI } from '../services/api';

const Colleges = () => {
  const [filters, setFilters] = useState({ state: '', naac: '', nba: false, hostel: false, transport: false });
  const [origin, setOrigin] = useState('New Delhi');
  const [maxMinutes, setMaxMinutes] = useState(60);

  const { data, isLoading } = useQuery(['colleges', filters], () => mockAPI.getColleges(filters));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Colleges</h1>

        <div className="card mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
          <input className="input-field" placeholder="State" value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value })} />
          <select className="input-field" value={filters.naac} onChange={(e) => setFilters({ ...filters, naac: e.target.value })}>
            <option value="">NAAC</option>
            <option value="A++">A++</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.nba} onChange={(e) => setFilters({ ...filters, nba: e.target.checked })} /> NBA
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.hostel} onChange={(e) => setFilters({ ...filters, hostel: e.target.checked })} /> Hostel
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.transport} onChange={(e) => setFilters({ ...filters, transport: e.target.checked })} /> Transport
          </label>
        </div>

        <div className="card mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input className="input-field" placeholder="Your location (for commute)" value={origin} onChange={(e) => setOrigin(e.target.value)} />
          <input className="input-field" type="number" placeholder="Max commute (min)" value={maxMinutes} onChange={(e) => setMaxMinutes(Number(e.target.value))} />
          <button className="btn-secondary">Update Map</button>
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.map((c) => (
              <div key={c.id} className="card">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{c.name}</h3>
                  <span className="text-sm text-gray-600">NIRF {c.nirf}</span>
                </div>
                <div className="text-sm text-gray-600 mb-2">{c.city}, {c.state} • NAAC {c.naac} {c.nba ? '• NBA' : ''}</div>
                <div className="flex gap-2 text-xs">
                  {c.hostel && <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">Hostel</span>}
                  {c.transport && <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">Transport</span>}
                  {c.gov ? <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">Government</span> : <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full">Private</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Colleges;
