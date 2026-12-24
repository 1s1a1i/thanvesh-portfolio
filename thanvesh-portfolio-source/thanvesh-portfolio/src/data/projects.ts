import type { Project } from './types';

// Project data. Every feature, stack item and link here comes from the brief,
// the resume, or a repository README/code that was checked.
// Covers are original abstract illustrations, not product screenshots.
// liveDemo is intentionally empty: no demo URLs were provided.

export const projects: Project[] = [
  {
    id: 'blind-ai',
    number: '01',
    name: 'BLIND AI',
    category: 'AI & ML',
    status: 'Application',
    summary:
      'An AI-powered accessibility assistant that helps visually impaired people navigate their surroundings.',
    problem:
      'Visually impaired people need reliable help understanding nearby objects, reading text and moving through their surroundings.',
    solution:
      'A camera-based Flask application that describes the scene, estimates object distance and responds to voice commands for reading text and navigation support.',
    features: [
      'Object detection',
      'Distance estimation',
      'Text recognition',
      'Voice assistance',
      'Navigation support',
      'Accessibility-focused voice command interaction',
    ],
    stack: ['Python', 'Flask'],
    cover: '/projects/project-01-blind-ai.jpg',
    github: 'https://github.com/ysaithanvesh-yst/ai-blind-main-1',
  },
  {
    id: 'saferoad-ai',
    number: '02',
    name: 'SAFEROAD AI',
    category: 'AI & ML',
    status: 'Project',
    summary:
      'An intelligent road accident hotspot prediction system that analyses historical accident data to find high-risk road locations.',
    problem:
      'Road authorities need to know where accidents are most likely to happen so that safety measures can be targeted.',
    solution:
      'An AI platform that analyses historical accident data to identify high-risk road locations and support road safety decisions.',
    features: [
      'Accident hotspot prediction',
      'Machine learning-based risk analysis',
      'Interactive maps',
      'Accident data visualization',
      'Weather and road condition analysis',
      'Risk classification',
      'Safety recommendations',
    ],
    cover: '/projects/project-02-saferoad-ai.jpg',
  },
  {
    id: 'agricare-ai',
    number: '03',
    name: 'AGRICARE AI',
    category: 'AI & ML',
    status: 'Project',
    summary:
      'An offline-first, multilingual crop disease detection and farming assistant designed for farmers.',
    problem:
      'Farmers need quick help identifying crop diseases and access to farming guidance, often in areas with unreliable connectivity.',
    solution:
      'A farmer-friendly platform that analyses crop images to detect disease, gives farming recommendations and works offline, with multilingual assistance.',
    features: [
      'Crop disease detection',
      'Image-based analysis',
      'Offline-first functionality',
      'Multilingual assistance',
      'Farming recommendations',
      'Farmer-friendly interface',
    ],
    cover: '/projects/project-03-agricare-ai.jpg',
  },
  {
    id: 'kisan-connect',
    number: '04',
    name: 'KISAN CONNECT',
    category: 'Platforms & Web',
    status: 'Project',
    summary:
      'A farmer-to-customer marketplace that connects farmers directly with buyers and supports equipment rental and government scheme information.',
    problem:
      'Farmers often sell through intermediaries, and buyers have no direct route to local agricultural produce or equipment.',
    solution:
      'A digital marketplace with separate farmer, customer, officer and admin portals, covering product sales, pay-on-delivery and complaint management.',
    features: [
      'Farmer and customer portals',
      'Agricultural product marketplace',
      'Shopping cart',
      'Pay-on-delivery',
      'Equipment rental',
      'Farmer verification',
      'Government scheme information',
      'Complaint management',
      'Officer portal',
      'Multilingual support',
      'Admin dashboard',
    ],
    cover: '/projects/project-04-kisan-connect.jpg',
    github: 'https://github.com/1s1a1i/Kisan-Connect-Farmer-to-Customer-Marketplace',
  },
  {
    id: 'aegisops-ai',
    number: '05',
    name: 'AEGISOPS AI',
    category: 'Research',
    status: 'Research',
    summary:
      'A memory-driven cybersecurity incident response platform that checks past incidents before AI triage, built on Hindsight persistent memory and Groq reasoning.',
    problem:
      'Security analysts investigate alerts in isolation, so lessons from closed incidents stay buried and stateless AI tools treat each alert as new.',
    solution:
      'Every incident is checked against Hindsight memory before analysis. AI conclusions are labelled as unconfirmed until an analyst verifies them, and only verified outcomes are stored.',
    features: [
      'Recall of similar past incidents before AI triage',
      'Evidence-grounded triage separating observed evidence from AI hypotheses',
      'Human verification of root cause and resolution',
      'Verified outcomes stored in Hindsight memory',
      'SOC dashboard with incident queue, analysis and historical records',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'FastAPI', 'SQLite', 'Groq', 'Hindsight'],
    cover: '/projects/project-05-aegisops-ai.jpg',
    github: 'https://github.com/1s1a1i/AEGISOPS-AI',
  },
  {
    id: 'superior',
    number: '06',
    name: 'SUPERIOR',
    category: 'Platforms & Web',
    status: 'Application',
    summary:
      'A persistent project intelligence layer that keeps AI coding agents in sync with a project’s architecture, decisions, tasks and error history.',
    problem:
      'Every AI coding agent starts from zero, so context is lost between sessions, the same bug gets debugged twice and settled decisions are revisited.',
    solution:
      'One shared project brain, exposed through an MCP server, that stores decisions, errors, failed attempts and verified fixes for any MCP-compatible agent to use.',
    features: [
      'Project knowledge management',
      'Architecture context',
      'Technical decision history',
      'Task tracking',
      'Repository context',
      'AI agent memory integration',
      'Error case files that record dead ends before fixes',
    ],
    stack: ['Next.js', 'React', 'SQLite', 'Hindsight', 'MCP', 'Supabase Auth'],
    cover: '/projects/project-06-superior.jpg',
    github: 'https://github.com/1s1a1i/superior',
  },
  {
    id: 'vyom-ai',
    number: '07',
    name: 'VYOM AI',
    category: 'Research',
    status: 'Research concept',
    summary:
      'A sovereign AI infrastructure research concept for a software-first platform built on open-source technologies.',
    problem:
      'Organisations that want to run AI models on their own infrastructure need software that manages models, GPUs and deployment without depending on a single vendor.',
    solution:
      'A research and development concept for an open-source AI infrastructure platform. This is under exploration and is not a completed product.',
    features: [
      'AI model infrastructure',
      'GPU resource management',
      'Model deployment',
      'AI orchestration',
      'Research and development',
    ],
    cover: '/projects/project-07-vyom-ai.jpg',
  },
];

export const projectCategories = ['All', 'AI & ML', 'Platforms & Web', 'Research'] as const;
