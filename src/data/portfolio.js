export const profile = {
  name: 'Elcid Tesoro',
  title: 'Full-Stack Developer',
  email: 'hiimcidz@gmail.com',
  location: 'Philippines',
  github: 'https://github.com/developer-cid',
  linkedin: 'https://www.linkedin.com/in/dev-elcid-tesoro/',
  photo: 'images/profile.png',
  summary:
    'I develop and maintain web applications, working across frontend, backend, and databases.',
  about: [
    "I'm based in the Philippines, with a professional background in real estate, banking, insurance, and data processing applications.",
    "At OnePropertee, I worked on property visit scheduling, CRM systems, referral management, home loan applications, and workflow automation. My responsibilities also included database optimization, troubleshooting, and maintaining existing application features.",
    "I enjoy solving technical problems and learning new technologies."
  ],
};
export const skills = [
  {
    title: 'Frontend',
    description: 'Web interfaces, forms, and application features.',
    items: ['JavaScript (ES6+)', 'React', 'HTML', 'CSS', 'SCSS', 'Reactstrap'],
    icon: 'frontend',
  },
  {
    title: 'Backend',
    description: 'Application logic, APIs, and service integrations.',
    items: ['Node.js', 'MeteorJS', 'REST APIs'],
    icon: 'backend',
  },
  {
    title: 'Databases',
    description: 'Data modeling, reporting and application queries.',
    items: ['MongoDB', 'MySQL', 'Aggregation pipelines', 'Indexing', 'Query optimization'],
    icon: 'data',
  },
  {
    title: 'Development tools & practices',
    description: 'Tools and practices used in day-to-day development.',
    items: [
      'Git',
      'Debugging',
      'Background jobs',
      'API integration',
      'Refactoring',
      'Data migrations',
    ],
    icon: 'tools',
  },
];
export const experience = [
  {
    company: 'Innovation Love Inc. · OnePropertee',
    role: 'Full-Stack JavaScript Developer',
    period: 'Jun 2019 – Present',
    notes: [
      'Developed and maintained features for a real estate marketplace and CRM platform using JavaScript, React, MeteorJS, and MongoDB.',
      'Implemented property visit scheduling, including conflict detection, agent matching and assignment, cancellation, user permissions, and automated notifications.',
      'Developed lead management and referral workflows, including lead classification, partner endorsements, officer assignment, and sales pipeline automation.',
      'Worked on home loan assessment, affordability calculations, bank applications, and document submission features.',
      'Implemented property reservation reporting, commission calculations, and buyer incentive features.',
      'Developed buyer dashboard features, property recommendations, lead matching, and customer engagement workflows.',
      'Improved MongoDB queries, aggregation pipelines, database indexes, and background processing.',
      'Maintained existing application features, resolved production issues, refactored code, and supported data migrations and third-party integrations.',
    ],
    technologies: [
      'JavaScript',
      'React',
      'MeteorJS',
      'MongoDB',
      'Reactstrap',
      'HTML',
      'CSS',
      'SCSS',
      'Git',
    ],
  },
  {
    company: 'W-Tech Solutions, Inc.',
    role: 'Full-Stack Developer',
    period: 'Feb 2018 – Jun 2019',
    notes: [
      'Developed web applications and backend API services for processing and presenting data.',
    ],
  },
  {
    company: 'Firstcom Solutions Pte Ltd',
    role: 'Web Programmer',
    period: 'Apr 2017 – Sep 2017',
    notes: ['Built and enhanced WordPress websites and responsive functionality.'],
  },
  {
    company: 'Bank of Makati',
    role: 'Application System Engineer',
    period: 'Nov 2015 – Apr 2017',
    notes: [
      'Maintained internal data-management and reporting applications; resolved user issues and prepared database reports.',
    ],
  },
  {
    company: 'ActiveLink Insurance Brokers Inc.',
    role: 'IT Programmer',
    period: 'Jun 2014 – Sep 2015',
    notes: ['Developed internal data-management and reporting applications.'],
  },
];
export const projects = [
  {
    id: '01',
    title: 'Property Visit Management',
    category: 'Professional project',
    subtitle: 'Scheduling property visits between buyers, sellers, and agents.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Visit request', 'Availability checks', 'Agent assignment', 'Notifications'],
    problem: 'Coordinate visits and handle scheduling conflicts.',
    contribution:
      'Implemented schedule validation, agent matching, permissions, acceptance, cancellation, and notifications.',
  },
  {
    id: '02',
    title: 'Leads CRM & Workflow Automation',
    category: 'Professional project',
    subtitle: 'Managing buyer inquiries and sales pipeline activities.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Inquiry', 'Classification', 'Assignment', 'Pipeline updates'],
    problem: 'Support lead qualification and assignment.',
    contribution:
      'Worked on lead classification, officer assignment, automated status updates, and database queries.',
  },
  {
    id: '03',
    title: 'One Partnership & Referrals',
    category: 'Professional project',
    subtitle: 'Referral and endorsement workflows for real estate partners.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Referral', 'Eligibility', 'Partner response', 'Status update'],
    problem: 'Coordinate referrals between sellers, brokers, and internal teams.',
    contribution:
      'Implemented endorsements, premium referral handling, acceptance and decline workflows, and managed broker handling.',
  },
  {
    id: '04',
    title: 'Home Loan Management',
    category: 'Professional project',
    subtitle: 'Loan assessment and bank application features.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Assessment', 'Application', 'Documents', 'Submission'],
    problem: 'Support financing applications and document submission.',
    contribution:
      'Worked on affordability calculations, loan assessment, bank applications, document uploads, and email integration.',
  },
  {
    id: '05',
    title: 'Reservation & Commission Management',
    category: 'Professional project',
    subtitle: 'Property transaction reporting and financial calculations.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Reservation', 'Calculation', 'Validation', 'Reporting'],
    problem: 'Support reservation records and commission reporting.',
    contribution:
      'Implemented reservation reporting, commission calculations, and buyer incentive workflows.',
  },
  {
    id: '06',
    title: 'Buyer Dashboard & Property Matching',
    category: 'Professional project',
    subtitle: 'Property recommendations and buyer engagement features.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Buyer inquiry', 'Property matching', 'Recommendations', 'Notifications'],
    problem: 'Help buyers discover relevant properties based on their inquiries and preferences.',
    contribution:
      'Worked on buyer dashboard features, property recommendations, lead matching, and notification workflows.',
  },
];

export const education = {
  degree: 'Bachelor of Science in Computer Engineering',
  school: 'Universidad de Manila',
  period: '2008–2014',
};

export const contactLinks = [
  { label: profile.email, href: 'mailto:' + profile.email },
  ...[profile.github, profile.linkedin].filter(Boolean).map((url) => ({
    label: url.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    href: url,
  })),
];
