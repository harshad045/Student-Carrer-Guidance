import React, { useState, useMemo } from 'react';
import { mockAPI } from '../services/api';
import { useI18n } from '../contexts/I18nContext';

const resourcesMap = {
  Python: [{ name: 'NPTEL Python', link: 'https://nptel.ac.in' }, { name: 'YouTube Playlists', link: 'https://youtube.com' }],
  'Machine Learning': [{ name: 'NPTEL ML', link: 'https://nptel.ac.in' }, { name: 'Coursera ML', link: 'https://coursera.org' }],
  SQL: [{ name: 'Mode SQL', link: 'https://mode.com/sql-tutorial' }],
  Statistics: [{ name: 'Khan Academy Stats', link: 'https://khanacademy.org' }],
  Pandas: [{ name: 'Pandas Docs', link: 'https://pandas.pydata.org' }],
  DSA: [{ name: 'NeetCode', link: 'https://neetcode.io' }],
  Java: [{ name: 'Java Tutorial', link: 'https://docs.oracle.com/javase/tutorial/' }],
  Spring: [{ name: 'Spring Guides', link: 'https://spring.io/guides' }],
  Databases: [{ name: 'SQLBolt', link: 'https://sqlbolt.com' }],
  Git: [{ name: 'Git Docs', link: 'https://git-scm.com/doc' }],
  Accounting: [{ name: 'Accounting Basics', link: 'https://www.accountingcoach.com' }],
  Excel: [{ name: 'Excel Training', link: 'https://support.microsoft.com/en-us/excel' }],
  Compliance: [{ name: 'Banking Compliance Intro', link: 'https://example.com' }],
};

const SkillGap = () => {
  const { t } = useI18n();
  const [targetRole, setTargetRole] = useState('Data Scientist');
  const [skills, setSkills] = useState(['Python']);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    const r = await mockAPI.analyzeSkillGap(targetRole, skills);
    setResult(r);
    setLoading(false);
  };

  const suggested = useMemo(() => {
    if (!result) return [];
    return result.missingSkills.flatMap((s) => (resourcesMap[s] || []).map((r) => ({ skill: s, ...r })));
  }, [result]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('skillGapTitle')}</h1>

        <div className="card mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('targetRole')}</label>
            <select className="input-field" value={targetRole} onChange={(e) => setTargetRole(e.target.value)}>
              <option>Data Scientist</option>
              <option>Software Engineer</option>
              <option>Banking Associate</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('yourSkills')}</label>
            <input className="input-field" value={skills.join(', ')} onChange={(e) => setSkills(e.target.value.split(',').map(s => s.trim()).filter(Boolean))} />
          </div>

          <button className="btn-primary" onClick={analyze} disabled={loading}>
            {loading ? '...' : t('analyzeGap')}
          </button>
        </div>

        {result && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-2">Missing Skills for {result.targetRole}</h2>
              {result.missingSkills.length === 0 ? (
                <p className="text-green-700">{t('youAreAllSet')}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {result.missingSkills.map((s, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm">{s}</span>
                  ))}
                </div>
              )}
            </div>

            {suggested.length > 0 && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-2">{t('resources')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {suggested.map((r, idx) => (
                    <a key={idx} href={r.link} target="_blank" rel="noreferrer" className="p-4 border rounded-lg hover:shadow">
                      <div className="text-sm text-gray-500 mb-1">{r.skill}</div>
                      <div className="font-semibold text-gray-900">{r.name}</div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillGap;
