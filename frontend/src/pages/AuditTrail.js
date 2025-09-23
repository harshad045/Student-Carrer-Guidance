import React, { useMemo, useState } from 'react';

const MOCK = [
  { id: 1, ts: Date.now()-86400000, user: 'admin', action: 'UPDATED_COLLEGE', details: 'Changed fees for VIT' },
  { id: 2, ts: Date.now()-3600000, user: 'counselor1', action: 'ADDED_SCHOLARSHIP', details: 'New state scholarship added' },
  { id: 3, ts: Date.now()-1800000, user: 'admin', action: 'VERIFIED_DATA', details: 'NAAC rating verified for DU' }
];

const AuditTrail = () => {
  const [q, setQ] = useState('');

  const list = useMemo(() => MOCK.filter(m => m.user.includes(q) || m.action.includes(q) || m.details.toLowerCase().includes(q.toLowerCase())), [q]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Audit Trail</h1>
        <div className="card mb-6">
          <input className="input-field" placeholder="Filter by user/action/details" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="card">
          <div className="space-y-3">
            {list.map((m) => (
              <div key={m.id} className="p-3 border rounded">
                <div className="text-sm text-gray-600">{new Date(m.ts).toLocaleString()} • {m.user}</div>
                <div className="font-semibold">{m.action}</div>
                <div className="text-sm text-gray-700">{m.details}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTrail;
