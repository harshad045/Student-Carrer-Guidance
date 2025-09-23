import React, { useMemo, useState } from 'react';
import { colleges as mockColleges } from '../utils/mockData';

const metrics = ['nirf','hostel','transport','nba','gov'];

const Radar = ({ items }) => {
  const size = 220, center = size/2, radius = 90;
  const pointsFor = (vals) => vals.map((v, i) => {
    const angle = (Math.PI * 2 * i) / vals.length - Math.PI / 2;
    const r = radius * v;
    return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
  }).join(' ');
  const grid = [0.25, 0.5, 0.75, 1];
  return (
    <svg width={size} height={size} className="mx-auto">
      {grid.map((g, idx) => (
        <circle key={idx} cx={center} cy={center} r={radius * g} fill="none" stroke="#e5e7eb" />
      ))}
      {items.map((it, idx) => (
        <polygon key={idx} points={pointsFor(it.values)} fill={idx===0?'#3b82f620':'#10b98120'} stroke={idx===0?'#3b82f6':'#10b981'} />
      ))}
    </svg>
  );
};

const normalize = (c) => [
  1 - Math.min(c.nirf/100,1),
  c.hostel ? 1 : 0,
  c.transport ? 1 : 0,
  c.nba ? 1 : 0,
  c.gov ? 1 : 0
];

const Compare = () => {
  const [ids, setIds] = useState(['101','102']);

  const items = useMemo(() => ids.map(id => mockColleges.find(c => String(c.id)===String(id))).filter(Boolean), [ids]);

  const radarItems = useMemo(() => items.map((c) => ({ name: c.name, values: normalize(c) })), [items]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Compare Programs</h1>

        <div className="card mb-6">
          <div className="flex gap-2 items-end">
            {ids.map((id, idx) => (
              <input key={idx} className="input-field" placeholder={`College ID ${idx+1}`} value={id} onChange={(e) => {
                const next = [...ids];
                next[idx] = e.target.value; setIds(next);
              }} />
            ))}
            {ids.length < 4 && (
              <button className="btn-secondary" onClick={() => setIds([...ids, ''])}>+ Add</button>
            )}
          </div>
          <div className="text-sm text-gray-600 mt-2">Demo IDs: 101, 102, 103, 104, 105</div>
        </div>

        <div className="card">
          <Radar items={radarItems} />
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((c) => (
              <div key={c.id} className="p-3 border rounded">
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-gray-600">NIRF {c.nirf} • NAAC {c.naac} {c.nba ? '• NBA' : ''}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compare;
