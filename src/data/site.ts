export const site = {
  name: 'Rodrigo Flores Bertolotti',
  title: 'Rodrigo Flores Bertolotti — AI Systems',
  description:
    'CS undergraduate at Oregon State University. I built a speech-to-text pipeline at Mibanco (Credicorp), do LLM-reliability research at the TRUE AI Lab, and build tools of my own.',
  // Recruiter-first lead: the positioning line the 30-second scan lands on
  // before any coursework metadata. Kept defensible verbatim.
  positioning: 'AI systems builder — data pipelines and LLM reliability.',
  focus:
    "CS undergraduate. I built a speech-to-text pipeline at Mibanco (Credicorp), do LLM-reliability research at OSU’s TRUE AI Lab, and build tools of my own.",
  education: {
    line: 'B.S. Computer Science, Oregon State University — completes June 2028. GPA 4.0, Honors Scholar Track B. Area of Specialization: Artificial Intelligence and Scalable Computing, an approved 34-credit custom area; its graduate-level courses are scheduled for 2027–28 through OSU’s Accelerated Master’s Program.',
    coursework:
      'Specialization — Artificial Intelligence and Scalable Computing: Vector Calculus I (completed 2025), Intro to Artificial Intelligence (in progress, Fall 2026); scheduled through 2028: Machine Learning, Deep Learning, Computer Vision I, Big Ideas in AI, Algorithms (Design, Analysis and Implementation), Parallel Programming, Cloud Application Development · Also: Computer Architecture & Assembly Language, Data Structures, Analysis of Algorithms, Calculus I–II, Linear Algebra, Discrete Mathematics, Statistics · Fall 2026: Intro to Databases, Software Engineering I, Web Development.',
  },
  contacts: [
    { label: 'Email', value: 'rf.bertolotti@gmail.com', href: 'mailto:rf.bertolotti@gmail.com' },
    { label: 'GitHub', value: 'github.com/rfbert', href: 'https://github.com/rfbert' },
    { label: 'LinkedIn', value: 'linkedin.com/in/rodrigo-bertolotti', href: 'https://www.linkedin.com/in/rodrigo-bertolotti' },
    { label: 'Resume', value: 'resume.pdf', href: '/resume.pdf' },
  ],
  awards: [
    { title: 'URSA Engage Undergraduate Research Award', detail: "OSU’s competitive, stipend-funded undergraduate research program — TRUE AI Lab (2025)" },
    { title: 'Vice President, Alpha Lambda Delta National Honor Society', detail: 'OSU chapter (since September 2025)' },
    { title: 'Treasurer, Cuban Salsa – Rueda de Casino Social Club', detail: 'Oregon State University (since October 2026)' },
    { title: 'LEAP — Leadership, Empowerment & Purpose Program', detail: 'OSU College of Engineering, completed 2025–26; helped two professors in Peru bring technology and AI tools into their university classrooms' },
    { title: 'Academic Excellence Award, Universidad de San Martín de Porres', detail: 'Top student for grades and class contribution' },
    { title: "Dean’s List, College of Engineering", detail: 'Spring 2026 — GPA 3.75+ with 12+ credits' },
    { title: 'Honor Roll, Oregon State University', detail: 'Every term enrolled, Fall 2024 – Spring 2026 (7 terms)' },
    { title: 'Diploma in Artificial Intelligence, USMP', detail: 'Final grade 98%; 100% in Fundamentals, Generative AI, and Applications (2025)' },
    { title: 'AI Fluency for Nonprofits', detail: 'Anthropic (May 2026)' },
    { title: 'Responsible Conduct of Research (All Disciplines)', detail: 'CITI Program (2025–2029)' },
    { title: 'Conflicts of Interest in Research Training', detail: 'CITI Program (2026–2029)' },
    { title: 'Specialized Certificate in Data Science and Artificial Intelligence', detail: 'Universidad de San Martín de Porres (Aug 2025)' },
    { title: 'Specialization Program in Data Science and AI Projects', detail: 'Universidad de San Martín de Porres (Jun 2025)' },
    { title: 'Google: Artificial Intelligence & Productivity', detail: 'Santander Open Academy (2026)' },
    { title: 'Volunteer Organizer, community donation & food drives', detail: '65+ children and families, Peru (2023)' },
  ],
  nav: [
    { label: 'Experience', href: '/experience/' },
    { label: 'Research', href: '/research/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'About', href: '/about/' },
  ],
} as const;
