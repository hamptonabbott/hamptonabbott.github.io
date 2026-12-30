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
  ogImage: '/assets/images/og-hampton-abbott.png',
};

/**
 * FBS pipeline status. Switch to 'complete' on January 26 (after the Jan 25
 * national championship) and fill in finalAccuracy. Every page that shows the
 * status reads it from here, so the two states can never disagree.
 */
export const fbs = {
  status: 'live' as 'live' | 'complete',
  finalAccuracy: '', // e.g. '71.4%': fill in for the 'complete' state
  dashboard: '/projects/fbs-win-probability/dashboard/',
  // Public, read-only API behind the dashboard. CORS allows only hamptonabbott.com, www and the v2 preview.
  api: 'https://ew5oumjws3.execute-api.us-east-1.amazonaws.com/v1/dashboard',
  code: 'https://github.com/fbs-forecasting-lab/fbs-win-probability-pipeline',
};

export const links = {
  creditDashboard:
    'https://public.tableau.com/app/profile/hampton.abbott/viz/Credit-RiskDefaultPrediction/Overview',
  creditCode: 'https://github.com/hamptonabbott/credit-risk-analysis',
  creditData: 'https://www.kaggle.com/datasets/wordsforthewise/lending-club',
  teamoraApp: 'https://teamora.streamlit.app/',
  teamoraCode: 'https://github.com/hamptonabbott/teamora',
  teamoraResearchCode: 'https://github.com/hamptonabbott/teammate-matcher',
  madnessCode: 'https://github.com/hamptonabbott/predicting-the-madness',
  homeFieldCode: 'https://github.com/hamptonabbott/home-field-advantage',
  spotify: 'https://open.spotify.com/show/5ohqTF9qHeTBwHGxVytUAh',
  applePodcasts: 'https://podcasts.apple.com/us/podcast/niner-stats/id1680201296',
};

/** NinerStats: the three featured episodes (titles as published, Spotify episode links). */
export const podcastEpisodes = [
  {
    title: 'NFL Week 3 / CFP Predictions',
    url: 'https://open.spotify.com/episode/7pysxQ5Mx4G7OgvGDQmmuW',
  },
  {
    title: 'Ravens & Lamar Jackson, NBA Crystal Ball, and the CFP Puzzle',
    url: 'https://open.spotify.com/episode/6qqhP8pMexNykGxOCefqkM',
  },
  {
    title: 'Wake Forest Football, NFL Awards, and Crystal Ball',
    url: 'https://open.spotify.com/episode/1kBved18Iwih1lNh3sDVL7',
  },
];
