export const scholarships = [
  { id: 1, name: 'National Means-cum-Merit Scholarship', state: 'ALL', category: 'GENERAL', maxIncome: 300000, deadline: '2025-10-30' },
  { id: 2, name: 'Post Matric Scholarship (SC)', state: 'Maharashtra', category: 'SC', maxIncome: 250000, deadline: '2025-11-15' },
  { id: 3, name: 'EBC Scholarship (State)', state: 'Gujarat', category: 'GENERAL', maxIncome: 800000, deadline: '2025-12-01' },
  { id: 4, name: 'Girls Education Scholarship', state: 'Tamil Nadu', category: 'GIRLS', maxIncome: 600000, deadline: '2025-10-10' },
];

export const careerRoadmaps = {
  default: {
    course: 'B.Sc General',
    exams: ['CUET', 'State Universities'],
    skills: ['Communication', 'Research', 'Excel'],
    jobs: ['Analyst', 'Assistant', 'Coordinator']
  },
  BTECH_CSE: {
    course: 'B.Tech Computer Science',
    exams: ['JEE Main', 'JEE Advanced', 'State CETs'],
    skills: ['DSA', 'OOPS', 'Databases', 'Web Dev', 'Cloud'],
    jobs: ['SDE', 'Full-Stack Developer', 'Cloud Engineer', 'Data Engineer']
  },
  BCOM: {
    course: 'B.Com',
    exams: ['CET', 'DUET'],
    skills: ['Accounting', 'Excel', 'Tally', 'Business Communication'],
    jobs: ['Accountant', 'Analyst', 'Banking Associate']
  }
};

export const skillCatalog = {
  'Data Scientist': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Pandas'],
  'Software Engineer': ['DSA', 'Java', 'Spring', 'Databases', 'Git'],
  'Banking Associate': ['Accounting', 'Excel', 'Compliance'],
};

export const colleges = [
  { id: 101, name: 'IIT Delhi', city: 'New Delhi', state: 'Delhi', naac: 'A++', nba: true, nirf: 3, hostel: true, transport: true, gov: true },
  { id: 102, name: 'VIT Vellore', city: 'Vellore', state: 'Tamil Nadu', naac: 'A++', nba: true, nirf: 8, hostel: true, transport: true, gov: false },
  { id: 103, name: 'Manipal Institute of Technology', city: 'Manipal', state: 'Karnataka', naac: 'A', nba: true, nirf: 21, hostel: true, transport: true, gov: false },
  { id: 104, name: 'Delhi University', city: 'New Delhi', state: 'Delhi', naac: 'A++', nba: false, nirf: 13, hostel: true, transport: true, gov: true },
  { id: 105, name: 'Gujarat University', city: 'Ahmedabad', state: 'Gujarat', naac: 'A', nba: false, nirf: 50, hostel: false, transport: true, gov: true }
];
