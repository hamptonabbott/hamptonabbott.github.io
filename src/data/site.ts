// One place for links and facts used across pages.

export const site = {
  name: 'Hampton Abbott',
  title: 'Hampton Abbott | Data, Business & Sports Analytics',
  description:
    'Hampton Abbott brings more than a decade of business operations experience to data, business and sports analytics. Based in Charlotte, NC.',
  email: 'abbott.hampton@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hamptonabbott',
  github: 'https://github.com/hamptonabbott',
  resume: '/assets/Hampton_Abbott_Resume.pdf',
  ogImage: '/assets/images/og-preview.png',
};

/**
 * FBS pipeline status. Switch to 'complete' on January 26 (after the Jan 25
 * national championship) and fill in finalAccuracy. Every page that shows the
 * status reads it from here, so the two states can never disagree.
 */
export const fbs = {
  status: 'live' as 'live' | 'complete',
  finalAccuracy: '', // e.g. '71.4%': fill in for the 'complete' state
  dashboard: '', // live dashboard URL: due January 6
  code: 'https://github.com/fbs-forecasting-lab/fbs-win-probability-pipeline',
};

export const links = {
  creditDashboard:
    'https://public.tableau.com/app/profile/hampton.abbott/viz/Credit-RiskDefaultPrediction/Overview',
  creditCode: 'https://github.com/hamptonabbott/credit-risk-analysis',
  teamoraApp: 'https://teamora.streamlit.app/',
  teamoraCode: 'https://github.com/hamptonabbott/teamora',
  teamoraResearchCode: 'https://github.com/hamptonabbott/teammate-matcher',
  madnessCode: 'https://github.com/hamptonabbott/predicting-the-madness',
  homeFieldCode: 'https://github.com/hamptonabbott/home-field-advantage',
  spotify: '', // NinerStats on Spotify
  applePodcasts: '', // NinerStats on Apple Podcasts
};
