import React, { useState } from 'react';
import { mockAPI } from '../services/api';
import { useI18n } from '../contexts/I18nContext';

const prompts = [
  'Suggest government engineering colleges in Gujarat under 1 lakh/year',
  'Scholarships for girls in Maharashtra for B.Com',
  'Roadmap to become Data Scientist after 12th PCM',
  'Entrance exams for MBBS and preparation plan'
];

const AIAssistant = () => {
  const { t } = useI18n();
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hi! Ask me anything about courses, careers, or scholarships.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg) return;
    const userMsg = { role: 'user', text: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    const resp = await mockAPI.chatAI(userMsg.text);
    setMessages(prev => [...prev, { role: 'assistant', text: resp.reply }]);
    setLoading(false);
  };

  const copyLastAnswer = async () => {
    const last = [...messages].reverse().find(m => m.role === 'assistant');
    if (!last) return;
    await navigator.clipboard.writeText(last.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{t('aiTitle')}</h1>
          <button className="btn-secondary" onClick={copyLastAnswer}>{copied ? t('copied') : t('copy')}</button>
        </div>

        <div className="card h-[500px] flex flex-col">
          <div className="mb-3">
            <div className="text-sm text-gray-600 mb-2">{t('quickPrompts')}</div>
            <div className="flex flex-wrap gap-2">
              {prompts.map((p, i) => (
                <button key={i} className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-sm" onClick={() => send(p)}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[80%] px-4 py-2 rounded-lg ${m.role === 'assistant' ? 'bg-gray-100 text-gray-900' : 'bg-primary-600 text-white ml-auto'}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="text-sm text-gray-500">Assistant is typing...</div>}
          </div>
          <div className="mt-4 flex gap-2">
            <input className="input-field flex-1" placeholder={t('typeQuestion')} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key==='Enter' && send()} />
            <button className="btn-primary" onClick={() => send()}>{t('send')}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
