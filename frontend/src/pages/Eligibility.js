import React, { useState } from 'react';
import { useI18n } from '../contexts/I18nContext';

const STATES = ['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Gujarat','Haryana','Himachal Pradesh','Jammu & Kashmir','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal'];

const Eligibility = () => {
  const { t } = useI18n();
  const [form, setForm] = useState({ state: '', income: '', category: '', gender: '' });
  const [result, setResult] = useState(null);

  const check = () => {
    const eligible = [];
    if (form.gender === 'Female') eligible.push('Girls Education Scholarship');
    if (form.category === 'SC' && Number(form.income) <= 250000) eligible.push('Post Matric Scholarship (SC)');
    if (form.state === 'Gujarat' && Number(form.income) <= 800000) eligible.push('EBC Scholarship (State)');
    if (Number(form.income) <= 300000) eligible.push('National Means-cum-Merit Scholarship');
    setResult(eligible);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Auto-Eligibility Checker</h1>
        <div className="card space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('state')}</label>
              <select className="input-field" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                <option value="">{t('state')}</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('income')}</label>
              <input className="input-field" type="number" value={form.income} onChange={(e) => setForm({ ...form, income: e.target.value })} placeholder={t('income')} />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('category')}</label>
              <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">{t('category')}</option>
                <option value="GENERAL">General</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Gender</label>
              <select className="input-field" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <button className="btn-primary" onClick={check}>Check Eligibility</button>
        </div>

        {result && (
          <div className="card mt-6">
            <h2 className="text-xl font-semibold mb-2">Eligible Scholarships</h2>
            {result.length === 0 ? (
              <p className="text-gray-600">No matches based on current inputs.</p>
            ) : (
              <ul className="list-disc list-inside text-gray-700">
                {result.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Eligibility;
