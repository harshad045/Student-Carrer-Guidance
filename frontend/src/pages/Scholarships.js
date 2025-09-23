import React, { useMemo, useState } from 'react';
import { useQuery } from 'react-query';
import { mockAPI } from '../services/api';
import { useI18n } from '../contexts/I18nContext';

const STATES = ['ALL','Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Gujarat','Haryana','Himachal Pradesh','Jammu & Kashmir','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal'];

const Scholarships = () => {
  const { t } = useI18n();
  const [filters, setFilters] = useState({ state: '', category: '', income: '' });
  const [sortByDeadline, setSortByDeadline] = useState(true);
  const [calendarView, setCalendarView] = useState(false);

  const { data, isLoading } = useQuery(['scholarships', filters, sortByDeadline], async () => {
    const list = await mockAPI.getScholarships({
      state: filters.state || undefined,
      category: filters.category || undefined,
      income: filters.income ? Number(filters.income) : undefined,
    });
    if (sortByDeadline) {
      return [...list].sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    }
    return list;
  });

  const groupsByMonth = useMemo(() => {
    if (!data) return {};
    return data.reduce((acc, s) => {
      const d = new Date(s.deadline);
      const key = `${d.toLocaleString('default', { month: 'long' })} ${d.getFullYear()}`;
      acc[key] = acc[key] || [];
      acc[key].push(s);
      return acc;
    }, {});
  }, [data]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('scholarshipsTitle')}</h1>

        <div className="card mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('state')}</label>
              <select className="input-field" value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value })}>
                <option value="">{t('state')}</option>
                {STATES.map((s) => (
                  <option key={s} value={s === 'ALL' ? '' : s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('category')}</label>
              <select className="input-field" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                <option value="">{t('category')}</option>
                <option value="GENERAL">General</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC">OBC</option>
                <option value="GIRLS">Girls</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t('income')}</label>
              <input className="input-field" type="number" placeholder={t('income')} value={filters.income} onChange={(e) => setFilters({ ...filters, income: e.target.value })} />
            </div>
            <div className="flex items-end gap-2">
              <button className="btn-secondary" onClick={() => setFilters({ state: '', category: '', income: '' })}>{t('reset')}</button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={sortByDeadline} onChange={(e) => setSortByDeadline(e.target.checked)} /> {t('sortByDeadline')}
            </label>
            <button className="btn-secondary" onClick={() => setCalendarView((v) => !v)}>{calendarView ? t('listView') : t('calendarView')}</button>
          </div>
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : calendarView ? (
          <div className="space-y-6">
            {Object.keys(groupsByMonth).sort((a,b) => new Date(a) - new Date(b)).map((monthKey) => (
              <div key={monthKey} className="card">
                <h3 className="text-lg font-semibold mb-3">{monthKey}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupsByMonth[monthKey].map((s) => (
                    <div key={s.id} className="p-4 border rounded-lg">
                      <h4 className="font-semibold text-gray-900">{s.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">State: {s.state}</p>
                      <p className="text-sm text-gray-600">Category: {s.category}</p>
                      <p className="text-sm text-gray-600">{t('deadline')}: {s.deadline}</p>
                      <button className="mt-3 btn-primary w-full">{t('apply')}</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.map((s) => (
              <div key={s.id} className="card">
                <h3 className="text-lg font-semibold text-gray-900">{s.name}</h3>
                <p className="text-sm text-gray-600 mt-1">State: {s.state}</p>
                <p className="text-sm text-gray-600">Category: {s.category}</p>
                <p className="text-sm text-gray-600">Max Income: ₹{s.maxIncome.toLocaleString()}</p>
                <p className="text-sm text-gray-600">{t('deadline')}: {s.deadline}</p>
                <button className="mt-3 btn-primary">{t('apply')}</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Scholarships;
