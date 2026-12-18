// Page settings for the Markdown case studies and reports in src/content/projects.
// The prose comes from the Markdown file; everything around it comes from here.

import { links } from './site';

export interface Metric { value: string; label: string }
export interface MetaRow { label: string; value: string }
export interface Action { label: string; href: string; primary?: boolean }

export interface CaseStudyConfig {
  eyebrow: string;
  meta: MetaRow[];
  metrics?: Metric[];
  actions: Action[];
}

export const caseStudies: Record<string, CaseStudyConfig> = {
  'predicting-the-madness': {
    eyebrow: 'NCAA basketball · Predictive modeling',
    meta: [
      { label: 'Project', value: 'Course project · DTSC 2302' },
      { label: 'Data source', value: 'Kaggle March Machine Learning Mania · 2003 onward' },
      { label: 'Methods', value: 'Logistic regression · KNN · Random Forest · XGBoost' },
      { label: 'Tools', value: 'Python · pandas · scikit-learn · XGBoost' },
    ],
    metrics: [
      { value: '78.0%', label: 'Unseen 2026 bracket accuracy' },
      { value: '46 / 59', label: 'Games predicted correctly' },
      { value: '4', label: 'Models compared' },
      { value: 'Michigan', label: 'Champion, predicted correctly' },
    ],
    actions: [
      { label: 'Technical report →', href: '/projects/predicting-the-madness-report/', primary: true },
      { label: 'Code ↗', href: links.madnessCode },
    ],
  },
  'home-field-advantage': {
    eyebrow: 'NFL · Exploratory analysis',
    meta: [
      { label: 'Project', value: 'Course project · DTSC 2301' },
      { label: 'Data source', value: 'nflverse game data · 2000–2023' },
      { label: 'Methods', value: 'Descriptive statistics · Five-year rolling averages' },
      { label: 'Tools', value: 'Python · pandas · matplotlib · seaborn' },
    ],
    metrics: [
      { value: '6,175', label: 'Regular-season games' },
      { value: '56.26%', label: 'Home win rate' },
      { value: '+2.23', label: 'Average home margin (points)' },
      { value: '49.80%', label: '2020, the only sub-50% season' },
    ],
    actions: [
      { label: 'Technical report →', href: '/projects/home-field-advantage-report/', primary: true },
      { label: 'Code ↗', href: links.homeFieldCode },
    ],
  },
  'predicting-the-madness-report': {
    eyebrow: 'Technical report · NCAA basketball',
    meta: [
      { label: 'Project', value: 'Course project · DTSC 2302' },
      { label: 'Companion', value: 'Predicting the Madness case study' },
    ],
    actions: [
      { label: '← Case study', href: '/projects/predicting-the-madness/', primary: true },
      { label: 'Code ↗', href: links.madnessCode },
    ],
  },
  'home-field-advantage-report': {
    eyebrow: 'Technical report · NFL',
    meta: [
      { label: 'Project', value: 'Course project · DTSC 2301' },
      { label: 'Companion', value: 'Home-Field Advantage case study' },
    ],
    actions: [
      { label: '← Case study', href: '/projects/home-field-advantage/', primary: true },
      { label: 'Code ↗', href: links.homeFieldCode },
    ],
  },
  'teammate-matcher-report': {
    eyebrow: 'Technical report · Teamora research',
    meta: [
      { label: 'Project', value: 'Course team project · DTSC 2301/2302' },
      { label: 'Companion', value: 'Teamora case study' },
    ],
    actions: [
      { label: '← Teamora case study', href: '/projects/teamora/', primary: true },
      { label: 'Research code ↗', href: links.teamoraResearchCode },
    ],
  },
};
