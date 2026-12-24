import type { SkillGroup } from './types';

// Skill names come from the brief. No proficiency levels or percentages are shown.
// `icon` is a simple-icons export name; entries without one use a text badge (`short`) or a Lucide icon.

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'Python', icon: 'siPython' },
      { name: 'Java', icon: 'siOpenjdk' },
      { name: 'C', icon: 'siC' },
    ],
  },
  {
    title: 'Artificial Intelligence',
    items: [
      { name: 'Artificial Intelligence' },
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
      { name: 'Computer Vision' },
      { name: 'Data Science' },
    ],
  },
  {
    title: 'Data Analytics',
    items: [
      { name: 'SQL', icon: 'siSqlite' },
      { name: 'Power BI', short: 'PBI' },
      { name: 'Data Analysis' },
      { name: 'Data Visualization' },
    ],
  },
  {
    title: 'Web Development',
    items: [
      { name: 'HTML', icon: 'siHtml5' },
      { name: 'CSS', icon: 'siCss' },
      { name: 'JavaScript', icon: 'siJavascript' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: 'siGit' },
      { name: 'GitHub', icon: 'siGithub' },
      { name: 'VS Code', short: 'VS' },
    ],
  },
  {
    title: 'Core Competencies',
    items: [
      { name: 'Data Structures and Algorithms' },
      { name: 'Problem Solving' },
      { name: 'Technical Leadership' },
      { name: 'Team Collaboration' },
    ],
  },
];
