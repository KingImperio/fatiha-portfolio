/**
 * Canonical portfolio content for Fatiha Abdurrazzaq (Agbalaya).
 * Source: "Fatiha Abdurrazzaq CV CFI .pdf" (18 Nov 2026) — the most complete CV version.
 * All facts below are taken directly from the CV; do not invent employers, dates or credentials.
 */

export const profile = {
  name: 'Fatiha Abdurrazzaq',
  fullName: 'Fatiha Abdurrazzaq (Agbalaya)',
  role: 'Civil Engineer · QC & Weld Inspection',
  focus: 'Structural Steel · Oil & Gas · EPC/EPCIM',
  location: 'Ikorodu, Lagos State, Nigeria',
  address: '8, Saka Sonoiki Street, Hilltop Estate, Radio, Ikorodu, Lagos State',
  phone: '+234 704 916 2138',
  phoneDisplay: '07049162138',
  email: 'fatihaabdrazzaq@gmail.com',
  cv: `${import.meta.env.BASE_URL}fatiha-abdurrazzaq-cv.pdf`,
  summary:
    'Civil Engineering graduate with hands-on experience in site supervision, construction project execution, and quality/weld inspection on structural steel works, including compliance verification against engineering drawings, WPS, AWS D1.1, and ASME standards. Comfortable working within EPC/EPCIM-style project environments involving fabrication, inspection and documentation. Seeking an entry-level engineering role in a structured, mentorship-driven, oil & gas-focused environment.',
  shortSummary:
    'Civil Engineering graduate specialising in site supervision, structural steel quality and weld inspection.',
  stats: [
    { value: '03', label: 'Field & site roles' },
    { value: 'AWS D1.1', label: 'Weld standard' },
    { value: 'ASME', label: 'Code compliance' },
    { value: 'IWCF', label: 'Well control trained' },
  ],
};

export const competencyGroups = [
  { id: 'all', label: 'All' },
  { id: 'inspection', label: 'Inspection & NDT' },
  { id: 'site', label: 'Site & Project' },
  { id: 'docs', label: 'Documentation & Tools' },
] as const

export const competencies = [
  {
    code: 'C-01',
    group: 'site',
    title: 'Site Supervision & Construction Execution',
    detail: 'Day-to-day site coordination, execution oversight and progress control.',
    tags: ['Site Supervision', 'Construction Execution'],
  },
  {
    code: 'C-02',
    group: 'inspection',
    title: 'Quality & Weld Inspection',
    detail: 'Dimensional inspection, visual testing and code compliance verification.',
    tags: ['AWS D1.1', 'ASME', 'WPS'],
  },
  {
    code: 'C-03',
    group: 'inspection',
    title: 'Non-Destructive Testing',
    detail: 'Assisting lead inspectors with NDT on structural steel components.',
    tags: ['Magnetic Particle (MPI)', 'Ultrasonic Testing (UT)'],
  },
  {
    code: 'C-04',
    group: 'site',
    title: 'Engineering Drawing Interpretation',
    detail: 'Verifying fit-up, joint preparation and structural details against drawings.',
    tags: ['Drawings', 'Fit-up'],
  },
  {
    code: 'C-05',
    group: 'docs',
    title: 'Project & QC Documentation',
    detail: 'Load-out documents, inspection records and material usage tracking.',
    tags: ['QC Documentation', 'Load-out'],
  },
  {
    code: 'C-06',
    group: 'site',
    title: 'Health, Safety & Quality Compliance',
    detail: 'Adherence to site safety protocols, specifications and quality standards.',
    tags: ['HSE', 'Quality Compliance'],
  },
  {
    code: 'C-07',
    group: 'docs',
    title: 'Office & Digital Tools',
    detail: 'Documentation and reporting with the Microsoft Office suite.',
    tags: ['MS Office'],
  },
];

export const experience = [
  {
    role: 'QC Inspector',
    company: 'Dorman Long Engineering Limited',
    period: 'November 2025 – July 2026',
    type: 'Quality & Weld Inspection',
    bullets: [
      'Performed daily dimensional inspections and visual testing on structural steel components to ensure compliance with AWS D1.1 and ASME standards.',
      'Verified fit-up and joint preparation against engineering drawings and confirmed welders execute welds in accordance with Weld Procedure Specifications (WPS).',
      'Assisted Lead Inspectors in conducting Non-Destructive Tests (NDT), including Magnetic Particle Inspection (MPI) and Ultrasonic Testing (UT).',
      'Prepared load-out documents to aid delivery of structural components without mix-up.',
    ],
    tags: ['AWS D1.1', 'ASME', 'WPS', 'MPI', 'UT'],
  },
  {
    role: 'Site Engineer',
    company: 'Volia Nigeria Limited',
    period: 'October 2024 – January 2025',
    type: 'Construction Site Supervision',
    bullets: [
      'Supervised construction projects to ensure compliance with timelines, budgets, and quality standards.',
      'Interpreted architectural and engineering drawings to guide project execution.',
      'Oversaw site operations, ensuring adherence to safety protocols and project specifications.',
      'Maintained detailed financial records and managed budgets for individual construction projects.',
      'Monitored and documented the usage of materials to ensure efficient resource allocation.',
    ],
    tags: ['Site Operations', 'Budget Control', 'Drawings'],
  },
  {
    role: 'Site Engineer (SIWES)',
    company: 'Afstruct International Limited',
    period: 'June 2023 – November 2023',
    type: 'Industrial Training',
    bullets: [
      'Communicated site engineer instructions to on-site workers to ensure project alignment and efficiency.',
      'Site supervision and management.',
    ],
    tags: ['SIWES', 'Site Supervision'],
  },
  {
    role: 'Customer Experience Personnel',
    company: 'Fintrage Nigeria Limited',
    period: 'January 2025 – August 2025',
    type: 'Additional Experience',
    bullets: [
      'Served as the first point of contact for customers, ensuring a positive and seamless experience across all touchpoints.',
      'Addressed customer inquiries, issues, and complaints professionally and promptly via phone, email, WhatsApp chat, or in-person.',
    ],
    tags: ['Customer Service', 'Communication'],
  },
];

export const education = [
  {
    institution: 'Olusegun Agagu University of Science and Technology',
    location: 'Okitipupa, Ondo State',
    qualification: 'B.Eng. Civil Engineering, Second Class Upper',
    period: 'November 2018 – November 2024',
  },
  {
    institution: 'National Youth Service Corps (NYSC)',
    location: 'Nigeria',
    qualification: 'Certificate of National Service',
    period: 'June 2025 – May 2026',
  },
];

export const certifications = [
  {
    title: 'Level 1 Programme – Well Control Fundamentals',
    issuer: 'International Well Control Forum (IWCF)',
    year: '2026',
    detail:
      'Covered the complete well lifecycle, drilling rig systems, primary/secondary barrier management, and pressure control principles during drilling and well intervention operations.',
    tags: ['Well Lifecycle', 'Barrier Management', 'Pressure Control'],
  },
  {
    title: 'Well Operations Crew Resource Management (WOCRM)',
    issuer: 'International Well Control Forum (IWCF)',
    year: '2026',
    detail:
      'Focused on human factors, situational awareness, decision-making under operational constraints, leadership, risk communication, teamwork, and managing stress and fatigue in high-risk environments.',
    tags: ['CRM', 'Risk Communication', 'Leadership'],
  },
];

export const standards = ['AWS D1.1', 'ASME', 'WPS', 'MPI', 'UT', 'IWCF', 'EPC / EPCIM', 'MS Office'];

export type InspectionIcon = 'drawing' | 'measure' | 'weld' | 'ndt' | 'records';

export const inspectionSequence: {
  code: string;
  title: string;
  detail: string;
  icon: InspectionIcon;
}[] = [
  {
    code: 'S-01',
    title: 'Drawing check',
    detail: 'Verify dimensions, fit-up and joint preparation against engineering drawings.',
    icon: 'drawing',
  },
  {
    code: 'S-02',
    title: 'Visual & dimensional',
    detail: 'Daily dimensional inspection and visual testing of structural steel components.',
    icon: 'measure',
  },
  {
    code: 'S-03',
    title: 'WPS compliance',
    detail: 'Confirm welders execute welds in accordance with the Weld Procedure Specification.',
    icon: 'weld',
  },
  {
    code: 'S-04',
    title: 'NDT support',
    detail: 'Assist Lead Inspectors with Magnetic Particle and Ultrasonic Testing.',
    icon: 'ndt',
  },
  {
    code: 'S-05',
    title: 'Load-out records',
    detail: 'Prepare load-out documents so components are delivered without mix-up.',
    icon: 'records',
  },
];
