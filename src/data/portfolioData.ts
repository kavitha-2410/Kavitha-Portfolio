/**
 * Centralized Portfolio & ATS Resume Data Store
 * ---------------------------------------------
 * Edit any entry in this file to automatically update BOTH the portfolio
 * website sections and the Dynamic ATS Resume Builder output.
 */

export interface SkillItem {
  name: string;
  context: string;
  level: number;
}

export interface SkillCategory {
  id: 'frontend' | 'programming' | 'database' | 'tools';
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: string;
  workDescription: string;
  responsibilities: string[];
  skillsGained: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'JavaScript' | 'HTML & CSS';
  shortDescription: string;
  problemStatement: string;
  solution: string;
  mainFeatures: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  deploymentNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  collaboration?: string;
  dateRange?: string;
  issueDate?: string;
  certificateNo?: string;
  details: string;
  image: string;
  imageAlt: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  department?: string;
  institution: string;
  location?: string;
  duration: string;
  scoreLabel?: string;
  scoreValue?: string;
  details: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface PortfolioData {
  identity: {
    fullName: string;
    monogram: string;
    primaryTitle: string;
    roles: string[];
    availabilityStatus: string;
    heroSummary: string;
    portraitUrl: string;
    portraitAlt: string;
    originalResumePdfUrl: string;
  };
  contact: {
    email: string;
    phone: string;
    phoneHref: string;
    githubUrl: string;
    githubDisplay: string;
    linkedinUrl: string;
    linkedinDisplay: string;
    formspreeEndpoint: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    careerObjective: string;
    technicalInterests: string[];
    strengths: string[];
    languages: LanguageItem[];
  };
  skillCategories: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  education: EducationItem[];
}

export const portfolioData: PortfolioData = {
  identity: {
    fullName: 'T. Kavitha',
    monogram: 'TK.',
    primaryTitle: 'Frontend Developer & Aspiring Full Stack Developer',
    roles: [
      'Frontend Developer',
      'Aspiring Full Stack Developer',
      'Computer Science and Engineering Student',
    ],
    availabilityStatus: 'Open to Internships & Entry-Level Full Stack Roles',
    heroSummary:
      'Computer Science and Engineering student with hands-on internship and project experience building responsive, cross-browser web interfaces with HTML5, CSS3, Bootstrap, JavaScript, and SQL.',
    portraitUrl: '/assets/aistudio/Professional_Corporate_Portrait_599c6a7e.png',
    portraitAlt: 'Corporate studio portrait in formal black blazer and white collared shirt',
    originalResumePdfUrl: '/assets/aistudio/T-Kavitha-Resume__1__cf510628.pdf',
  },

  contact: {
    email: 'kavithat1819@gmail.com',
    phone: '+91 638-196-0151',
    phoneHref: 'tel:+916381960151',
    githubUrl: 'https://github.com/kavitha-2410',
    githubDisplay: 'github.com/kavitha-2410',
    linkedinUrl: 'https://www.linkedin.com/in/kavitha-t-111a09348/',
    linkedinDisplay: 'linkedin.com/in/kavitha-t-111a09348',
    // Replace with your live Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxxx")
    // or set VITE_FORMSPREE_ENDPOINT in your environment variables.
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '',
  },

  about: {
    headline: 'Building clean, responsive interfaces with a foundation in computer science and SQL.',
    paragraphs: [
      'I am pursuing my B.E. in Computer Science and Engineering at Unnamalai Institute of Technology (2023–2027), maintaining a 7.68 CGPA alongside practical web development experience.',
      'During my Frontend Developer Internship at CodeAlpha, I translated design mockups into responsive, cross-browser web pages using HTML, CSS, and JavaScript while refining layout consistency and front-end performance.',
      'Alongside frontend engineering, I am strengthening my relational database skills with SQL (MySQL) and C programming as I prepare for entry-level Full Stack Developer roles.',
    ],
    careerObjective:
      'Computer Science and Engineering student with hands-on experience building responsive web applications using HTML, CSS, Bootstrap and JavaScript through internships and personal projects. Seeking an entry-level Full Stack Developer role where I can apply my front-end and SQL skills and keep growing as a developer.',
    technicalInterests: [
      'Responsive Web Applications',
      'Interactive UI & DOM Engineering',
      'Relational Databases (MySQL)',
      'Full Stack Web Architecture',
    ],
    strengths: [
      'Translating UI mockups into structured, responsive layouts',
      'Cross-browser compatibility and layout consistency',
      'Structured problem-solving from problem definition to live deployment',
      'Continuous upskilling across frontend standards, SQL, and AI literacy',
    ],
    languages: [
      { language: 'Tamil', proficiency: 'Native' },
      { language: 'English', proficiency: 'Intermediate' },
    ],
  },

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      summary: 'Core web standards for responsive structure, styling, layout systems, and client-side interactivity.',
      items: [
        { name: 'HTML5', context: 'Semantic page structure & accessible sections', level: 92 },
        { name: 'CSS3', context: 'Responsive grids, styling, & layout consistency', level: 88 },
        { name: 'Bootstrap', context: 'Rapid responsive UI layout components', level: 82 },
        { name: 'JavaScript', context: 'DOM manipulation, filters & lightbox interactivity', level: 80 },
        { name: 'Responsive Web Design', context: 'Mobile, tablet & desktop screen adaptation', level: 88 },
        { name: 'Cross-Browser Compatibility', context: 'Consistent rendering verified during internship', level: 84 },
      ],
    },
    {
      id: 'programming',
      title: 'Programming Languages',
      summary: 'Foundational procedural programming and algorithmic logic.',
      items: [
        { name: 'C', context: 'Core programming fundamentals & structured logic', level: 78 },
      ],
    },
    {
      id: 'database',
      title: 'Database Technologies',
      summary: 'Relational data modeling and structured querying.',
      items: [
        { name: 'SQL (MySQL)', context: 'Relational queries, database basics & bootcamp training', level: 80 },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools & Platforms',
      summary: 'Daily development environments, version control, and static site hosting.',
      items: [
        { name: 'Git', context: 'Source version tracking & branch workflows', level: 84 },
        { name: 'GitHub', context: 'Repository hosting & project collaboration', level: 86 },
        { name: 'GitHub Pages', context: 'Production static deployment for web projects', level: 88 },
        { name: 'VS Code', context: 'Primary frontend development editor', level: 90 },
        { name: 'IntelliJ IDEA', context: 'Structured code editing & project workspace', level: 76 },
      ],
    },
  ],

  experience: [
    {
      id: 'codealpha-intern',
      role: 'Frontend Developer Intern',
      organization: 'CodeAlpha',
      duration: 'Dec 2025 – Jan 2026',
      type: 'Internship',
      workDescription:
        'Contributed to front-end web interface implementation, translating design mockups into responsive, cross-browser web pages with improved layout consistency and page performance.',
      responsibilities: [
        'Developed responsive web pages using HTML, CSS, and JavaScript, ensuring cross-browser compatibility.',
        'Assisted in designing user-friendly UI components based on given design mockups.',
        'Worked on improving website performance and layout consistency across pages.',
      ],
      skillsGained: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Responsive Web Design',
        'UI Component Implementation',
        'Cross-Browser Compatibility',
      ],
    },
  ],

  projects: [
    {
      id: 'image-gallery-website',
      title: 'Image Gallery Website',
      category: 'JavaScript',
      shortDescription:
        'Filterable photography gallery featuring category sorting, an interactive pop-up lightbox viewer, and a responsive multi-device grid.',
      problemStatement:
        'When many photos are shown on one page, it is confusing and hard to find a particular type of image.',
      solution:
        'Built a gallery with category filters so users see only the images they want, and a pop-up (lightbox) viewer to open any image in a bigger size. Used JavaScript DOM manipulation for smooth image changes and a responsive grid that fits mobile, tablet and desktop screens.',
      mainFeatures: [
        'Category filter controls to narrow down displayed photos immediately',
        'Pop-up lightbox viewer for inspecting any selected image at full scale',
        'Smooth JavaScript DOM-driven image transitions and navigation',
        'Responsive grid layout tailored for mobile, tablet, and desktop screens',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
      image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_9.42.08_AM__1__4520d99d.jpeg',
      imageAlt: 'Featured landscape photograph from the filterable Image Gallery Website',
      liveDemoUrl: 'https://kavitha-2410.github.io/Codealpha_Image-Gallery/',
      githubUrl: 'https://github.com/kavitha-2410',
      deploymentNote: 'Deployed on GitHub Pages',
    },
    {
      id: 'flower-shop-website',
      title: 'Flower Shop Website',
      category: 'HTML & CSS',
      shortDescription:
        'Responsive single-page storefront showcasing floral products, pricing, discount badges, customer reviews, and ambient background video.',
      problemStatement:
        'Small flower shops often lack an online presence, so customers cannot easily see the flowers, prices and offers available.',
      solution:
        'Built a responsive single-page website with Home, About, Product, Review and Contact sections, product cards showing prices and discount badges, customer reviews and a background video. Deployed it on GitHub Pages.',
      mainFeatures: [
        'Single-page navigation across Home, About, Product, Review, and Contact sections',
        'Structured product cards displaying flower pricing and promotional discount badges',
        'Customer review showcase and integrated background video hero section',
        'Responsive layout deployed publicly via GitHub Pages',
      ],
      technologies: ['HTML5', 'CSS3', 'GitHub Pages'],
      image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_9.42.08_AM_5fab70c9.jpeg',
      imageAlt: 'Pink tulip bouquet featured in the Flower Shop Website showcase',
      liveDemoUrl: 'https://kavitha-2410.github.io/Flower-Shop-Website/',
      githubUrl: 'https://github.com/kavitha-2410',
      deploymentNote: 'Deployed on GitHub Pages',
    },
  ],

  certifications: [
    {
      id: 'sql-bootcamp-letsupgrade',
      title: 'SQL Bootcamp',
      issuer: 'LetsUpgrade',
      collaboration: 'In collaboration with NSDC, ITM Edutech Training Pvt. Ltd. & GDG MAD',
      dateRange: '9 March 2026 – 11 March 2026 (3 Days)',
      issueDate: '16 March 2026',
      certificateNo: 'LUESQLMAR126273',
      details:
        'Completed the intensive 3-day SQL Bootcamp focused on relational database fundamentals and structured query operations.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.29.51_AM_40c0c7bd.jpeg',
      imageAlt: 'LetsUpgrade SQL Bootcamp Certificate of Completion issued 16 March 2026',
      verifyUrl: 'https://www.letsupgrade.in/verify',
      verifyLabel: 'Verify on LetsUpgrade',
    },
    {
      id: 'html-css-bootcamp-letsupgrade',
      title: 'HTML & CSS Bootcamp',
      issuer: 'LetsUpgrade',
      collaboration: 'In collaboration with The Good Community × Sirona Circle',
      dateRange: '5 March 2026 – 7 March 2026 (3 Days)',
      issueDate: '7 March 2026',
      certificateNo: 'LUEHTMLMAR1268',
      details:
        'Completed the 3-day HTML & CSS Bootcamp covering semantic markup, modern page styling, and responsive web layout fundamentals.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.29.50_AM_9afc07e3.jpeg',
      imageAlt: 'LetsUpgrade HTML and CSS Bootcamp Certificate of Completion issued 7 March 2026',
      verifyUrl: 'https://www.letsupgrade.in/verify',
      verifyLabel: 'Verify on LetsUpgrade',
    },
    {
      id: 'ai-fluency-anthropic',
      title: 'AI Fluency: Framework & Foundations',
      issuer: 'Anthropic',
      collaboration: 'With UCC, Ringling College of Art & Design, HEA & National Forum',
      details:
        'Certificate of Completion for AI Fluency: Framework & Foundations, covering core principles and practical frameworks for working effectively with AI systems.',
      image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_10.29.50_AM__1__394e45f1.jpeg',
      imageAlt: 'Anthropic AI Fluency Framework and Foundations Certificate of Completion',
    },
  ],

  education: [
    {
      id: 'be-cse',
      degree: 'B.E. Computer Science and Engineering',
      department: 'Department of Computer Science and Engineering',
      institution: 'Unnamalai Institute of Technology',
      duration: '2023 – 2027',
      scoreLabel: 'CGPA',
      scoreValue: '7.68',
      details:
        'Undergraduate engineering degree building core foundations in C programming, SQL (MySQL), web technologies, and software development.',
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Government Girls Higher Secondary School',
      location: 'Kovilpatti',
      duration: '2023',
      scoreLabel: 'Percentage',
      scoreValue: '72%',
      details: 'Completed higher secondary education with 72% aggregate.',
    },
    {
      id: 'sslc',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Government High School',
      location: 'Kovilpatti',
      duration: '2021',
      details: 'Completed secondary school education.',
    },
  ],
};
