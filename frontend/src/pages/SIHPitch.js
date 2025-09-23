import React from 'react';

const SIHPitch = () => {
  const rows = [
    { existing: 'Shiksha, Careers360', offer: 'Course & college info', gap: 'No personalization, no AI', our: 'AI-driven personalized suggestions' },
    { existing: 'CareerGuide, Mindler', offer: 'Career tests (paid)', gap: 'Expensive, no govt. focus', our: 'Free + Govt. integration' },
    { existing: 'Govt. Portals (Diksha, NCS)', offer: 'E-learning, job info', gap: 'Scattered, not unified', our: 'One-stop integrated portal' },
    { existing: 'Coursera, Udemy', offer: 'Online skill courses', gap: 'No career roadmap', our: 'Skill + Career + Scholarships roadmap' },
    { existing: 'Generic Chatbots', offer: 'Answer queries', gap: 'No domain-specific training', our: 'Fine-tuned NLP career assistant' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">SIH Pitch - Innovation Overview</h1>
        <div className="card overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="text-gray-700">
                <th className="py-3 px-4">Existing Solutions</th>
                <th className="py-3 px-4">Features They Offer</th>
                <th className="py-3 px-4">Gaps / Limitations</th>
                <th className="py-3 px-4">Our Innovation</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{r.existing}</td>
                  <td className="py-3 px-4">{r.offer}</td>
                  <td className="py-3 px-4 text-gray-700">{r.gap}</td>
                  <td className="py-3 px-4 text-primary-700 font-semibold">{r.our}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card mt-6">
          <h2 className="text-xl font-semibold mb-2">Must-Have Differentiators</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>AI-driven personalization (NLP + Transformers)</li>
            <li>Unified portal: colleges, courses, scholarships, e-books, skills</li>
            <li>Career roadmap: course → exams → skills → jobs</li>
            <li>Scholarship recommender with deadline alerts</li>
            <li>Skill-gap analyzer with resource suggestions</li>
            <li>Local language support</li>
            <li>Secure backend and govt. data integration (future)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SIHPitch;
