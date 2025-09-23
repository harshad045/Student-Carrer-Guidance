import React, { useMemo, useRef, useState } from 'react';
import { useQuery } from 'react-query';
import { mockAPI } from '../services/api';
import { useI18n } from '../contexts/I18nContext';

const Step = ({ title, items, color }) => (
  <div className="relative pl-8">
    <div className={`absolute left-0 top-1 w-3 h-3 rounded-full ${color}`}></div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {items.map((it, i) => (
        <span key={i} className="px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm">{it}</span>
      ))}
    </div>
  </div>
);

const Modal = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
        {children}
        <div className="mt-4 text-right">
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

const CareerRoadmap = () => {
  const { t } = useI18n();
  const [courseKey, setCourseKey] = useState('BTECH_CSE');
  const [streamModal, setStreamModal] = useState(false);
  const [planModal, setPlanModal] = useState(false);
  const [selectedStream, setSelectedStream] = useState('PCM');
  const printRef = useRef();

  const { data, isLoading } = useQuery(['roadmap', courseKey], () => mockAPI.getCareerRoadmap(courseKey));

  const weeklyPlan = useMemo(() => ({
    PCM: ['Math DSA (3x/week)', 'Physics concepts (2x/week)', 'Coding practice (2x/week)'],
    PCB: ['Bio diagrams (3x/week)', 'Chemistry numericals', 'Mock tests'],
    Commerce: ['Accounting practice', 'Quant for CAT', 'Excel daily'],
    Arts: ['Reading + writing', 'GK & current affairs', 'Language practice']
  }), []);

  const onExport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8" ref={printRef}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{t('roadmapTitle')}</h1>
          <div className="flex items-center gap-2">
            <button className="btn-secondary" onClick={() => setStreamModal(true)}>{t('pickStream')}</button>
            <button className="btn-secondary" onClick={() => setPlanModal(true)}>{t('autoWeeklyPlan')}</button>
            <button className="btn-primary" onClick={onExport}>{t('exportPdf')}</button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <select className="input-field w-56" value={courseKey} onChange={(e) => setCourseKey(e.target.value)}>
            <option value="BTECH_CSE">B.Tech Computer Science</option>
            <option value="BCOM">B.Com</option>
            <option value="default">B.Sc General</option>
          </select>
          <div className="text-sm text-gray-600">{t('stream')}: {selectedStream}</div>
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-2">{t('selectedCourse')}</h2>
              <p className="text-gray-700">{data.course}</p>
            </div>

            <div className="card">
              <div className="border-l-2 border-gray-200 space-y-6">
                <Step title={t('entranceExams')} items={data.exams} color="bg-purple-500" />
                <Step title={t('coreSkills')} items={data.skills} color="bg-blue-500" />
                <Step title={t('outcomes')} items={data.jobs} color="bg-green-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="card">
                <h3 className="font-semibold mb-2">{t('practiceExams')}</h3>
                <p className="text-sm text-gray-600 mb-3">Mock tests for {data.exams[0]} and more</p>
                <button className="btn-primary w-full">{t('startMockTest')}</button>
              </div>
              <div className="card">
                <h3 className="font-semibold mb-2">{t('skillPlan')}</h3>
                <p className="text-sm text-gray-600 mb-3">Weekly plan to cover core skills</p>
                <button className="btn-secondary w-full" onClick={() => setPlanModal(true)}>{t('generatePlan')}</button>
              </div>
              <div className="card">
                <h3 className="font-semibold mb-2">{t('scholarships')}</h3>
                <p className="text-sm text-gray-600 mb-3">Find scholarships for this course</p>
                <a className="btn-primary w-full inline-block text-center" href="/scholarships">{t('exploreScholarships')}</a>
              </div>
            </div>
          </div>
        )}
      </div>

      <Modal open={streamModal} onClose={() => setStreamModal(false)}>
        <h3 className="text-lg font-semibold mb-3">{t('pickStream')}</h3>
        <div className="grid grid-cols-2 gap-3">
          {['streams_pcm','streams_pcb','streams_commerce','streams_arts'].map((key) => (
            <button key={key} className={`border rounded-lg p-3 hover:bg-gray-50 ${selectedStream === t(key) ? 'border-primary-600' : ''}`} onClick={() => setSelectedStream(t(key))}>
              {t(key)}
            </button>
          ))}
        </div>
      </Modal>

      <Modal open={planModal} onClose={() => setPlanModal(false)}>
        <h3 className="text-lg font-semibold mb-3">{t('autoWeeklyPlan')}</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          {(weeklyPlan[selectedStream] || []).map((li, idx) => (
            <li key={idx}>{li}</li>
          ))}
        </ul>
        <div className="mt-4">
          <button className="btn-primary">{t('save')}</button>
        </div>
      </Modal>
    </div>
  );
};

export default CareerRoadmap;
