export const profile = {
  name: 'Elcid Tesoro',
  title: 'Full-Stack JavaScript Developer',
  email: 'hiimcidz@gmail.com',
  location: 'Philippines',
  github: 'https://github.com/developer-cid',
  linkedin: 'https://www.linkedin.com/in/dev-elcid-tesoro/',
  photo: 'images/profile.png',
  resume: 'docs/Elcid_Tesoro_Resume.pdf',
  summary:
    'I am a software developer with experience in building and maintaining web applications. I primarily work with JavaScript, React, Node.js, MeteorJS, and MongoDB, focusing on frontend development, backend services, and business applications.',
};
export const skills = [
  {
    title: 'Frontend',
    description: 'Interfaces that make complex workflows approachable.',
    items: ['JavaScript (ES6+)', 'React', 'HTML', 'CSS'],
    icon: 'frontend',
  },
  {
    title: 'Backend',
    description: 'Application logic and service integrations.',
    items: ['Node.js', 'MeteorJS', 'REST APIs'],
    icon: 'backend',
  },
  {
    title: 'Data',
    description: 'Data modeling, reporting and application queries.',
    items: ['MongoDB', 'MySQL', 'Aggregation pipelines'],
    icon: 'data',
  },
  {
    title: 'Engineering practices',
    description: 'Maintainable production software.',
    items: ['Git', 'Debugging', 'Background jobs', 'API integration'],
    icon: 'tools',
  },
];
export const experience = [
  {
    company: 'Innovation Love Inc. · OnePropertee',
    role: 'Full-Stack JavaScript Developer',
    period: 'Jun 2019 – Present',
    notes: [
      'Developed production property and lead-management features using React, MeteorJS, Node.js and MongoDB.',
      'Implemented property visit scheduling, conflict detection, permissions, status transitions and notifications.',
      'Refined aggregation queries, refactored application logic and supported API integrations and background processing.',
    ],
  },
  {
    company: 'W-Tech Solutions, Inc.',
    role: 'Full-Stack Developer',
    period: 'Feb 2018 – Jun 2019',
    notes: [
      'Developed web applications and backend API services for processing and presenting data.',
      'Worked on MySQL-backed application features.',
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
    title: 'Property visit scheduling',
    category: 'Professional work',
    subtitle: 'Turning complex scheduling rules into reliable workflows.',
    stack: ['React', 'MeteorJS', 'MongoDB'],
    flow: ['Visit request', 'Rules & permissions', 'Schedule status', 'Notifications'],
    problem:
      'Coordinate property visits while respecting availability, participant permissions and scheduling conflicts.',
    contribution:
      'Implemented scheduling workflows, conflict detection, status transitions and user notifications.',
    outcome:
      'Delivered scheduling functionality within a production property platform. Quantitative results are not disclosed.',
  },
  {
    id: '02',
    title: 'Property & lead management',
    category: 'Professional work',
    subtitle: 'Supporting real-world property and lead-management operations.',
    stack: ['React', 'Node.js', 'MeteorJS', 'MongoDB'],
    flow: ['User interface', 'Business logic', 'Data queries', 'Workflow updates'],
    problem: 'Support business workflows across property and lead-management features.',
    contribution:
      'Developed full-stack features, refined aggregation queries, integrated APIs and debugged navigation and discussion behavior.',
    outcome:
      'Maintained and improved production application functionality and code maintainability.',
  },
  {
    id: '03',
    title: 'Data processing & reporting',
    category: 'Professional work',
    subtitle: 'Making application data useful to business users.',
    stack: ['REST APIs', 'MySQL', 'Web applications'],
    flow: ['Data input', 'Backend service', 'Database', 'Presentation'],
    problem: 'Process, analyze and present application data.',
    contribution:
      'Developed backend API services and MySQL-backed web application features at W-Tech Solutions.',
    outcome:
      'Supported data processing and presentation features. No verified performance metrics are available.',
  },
  {
    id: '04',
    title: 'Multi-branch hospital management',
    category: 'Planned personal project',
    subtitle: 'A learning project for multi-branch healthcare workflows.',
    stack: ['React', 'Node.js', 'MongoDB', 'Flutter (planned)'],
    flow: ['Patient', 'Appointment API', 'Availability', 'Branch'],
    problem:
      'Design a system for patient registration, doctor availability, appointments and billing.',
    contribution:
      'Planned scope includes role-based access, validation, transactions and double-booking prevention.',
    outcome: 'Not yet implemented; listed as a learning roadmap, not completed work.',
  },
];
