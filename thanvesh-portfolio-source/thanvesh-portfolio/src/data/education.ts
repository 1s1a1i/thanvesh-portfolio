import type { Education, Certification, ExperienceEntry } from './types';

export const education: Education[] = [
  {
    title: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'Narayana Engineering College',
    location: 'Nellore, Andhra Pradesh',
    period: 'Current · 3rd year',
    detail: 'CGPA: 9.5/10',
    highlight: 'CGPA 9.5/10',
  },
  {
    title: 'Intermediate',
    institution: 'Viswasai Junior College',
    location: 'Nellore',
    period: '2024',
    detail: 'Percentage: 92%',
  },
  {
    title: 'Secondary School',
    institution: 'Dr. Kishore’s Ratnam EM High School',
    location: 'Nellore',
    period: '2022',
    detail: 'Percentage: 93.7%',
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: 'Technical Lead',
    organization: 'PromptWars Hackathon',
    context: 'Narayana Engineering College',
    bullets: [
      'Technical coordination for the event',
      'Supporting hackathon participants',
      'Technical event planning',
      'Team collaboration',
      'Supporting project development activities',
      'Coordinating technical requirements',
    ],
  },
];

export const certifications: Certification[] = [
  { title: 'Python Libraries for Data Science', issuer: 'Simplilearn' },
  { title: 'Artificial Intelligence', issuer: 'Simplilearn' },
  { title: 'SQL in Data Science' },
  { title: 'Power BI' },
  { title: 'Cybersecurity Fundamentals', issuer: 'Cisco' },
  { title: 'Artificial Intelligence', issuer: 'ICAT' },
  { title: 'Full-Stack Development (MERN), IoT and Mobile App Development', issuer: 'NASSCOM ThingQbator' },
];
