
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { Project, Achievement } from './types';

export const SKILL_CATEGORIES = [
  {
    id: 'prog',
    title: "PROGRAMMING",
    skills: ["Python", "Java", "C++", "C", "JavaScript"]
  },
  {
    id: 'web',
    title: "FULL STACK",
    skills: ["HTML5", "CSS3", "React", "Vite", "Tailwind CSS", "Bootstrap", "Node.js", "Express.js", "MongoDB", "MERN Stack"]
  },
  {
    id: 'data',
    title: "DATA & AI",
    skills: ["Data Analysis", "SQL", "Pandas", "NumPy", "Visualization", "Predictive Modeling", "Machine Learning", "Generative AI", "Prompt Engineering"]
  },
  {
    id: 'tools',
    title: "OPS & TOOLS",
    skills: ["Git & GitHub", "REST APIs", "JWT Auth", "Cloudinary", "Automation", "Project Management", "CI/CD"]
  },
  {
    id: 'soft',
    title: "LEADERSHIP",
    skills: ["Problem Solving", "Critical Thinking", "Team Leadership", "Communication", "Agile Management"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Admin Panel CMS',
    tagline: 'Scalable Content Management',
    description: 'A robust MERN stack dashboard with role-based access control and real-time updates.',
    longDescription: 'Built during my tenure at Vidhema Solutions, this Admin Panel CMS serves as a centralized hub for content management. It features secure JWT authentication, role-based access control (RBAC), and CRUD operations for managing resources. Integrated with Cloudinary for efficient media handling, it ensures high performance and scalability for enterprise needs.',
    category: 'Full Stack',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary'],
    githubUrl: 'https://github.com/NotYourBr0/my-dashboard',
    liveUrl: 'https://my-dashboard-jade-nu.vercel.app/'
  },
  {
    id: 'p3',
    name: 'Image to PDF Converter',
    tagline: 'Utility Web App',
    description: 'A streamlined tool for converting image collections into organized PDF documents.',
    longDescription: 'A practical utility application allowing users to upload, reorder, and convert images into a single PDF file. It utilizes Multer for efficient file handling and PDFKit for server-side generation, ensuring high-quality output without browser lag.',
    category: 'Full Stack',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
    techStack: ['React', 'Node.js', 'Express', 'Multer', 'PDFKit'],
    githubUrl: 'https://github.com/NotYourBr0/Free_Images_To_PDF',
    liveUrl: 'https://imgs2pdf.vercel.app/'
  },
  {
    id: 'p4',
    name: 'Myntra Clone',
    tagline: 'Pixel-Perfect UI Replication',
    description: 'A high-fidelity frontend clone of the Myntra e-commerce platform focusing on UX and responsiveness.',
    longDescription: 'Demonstrating advanced frontend engineering skills, this project replicates the complex UI/UX of a major e-commerce platform. It features smooth transitions using Framer Motion, a responsive grid system with Tailwind CSS, and optimized asset loading with Vite.',
    category: 'Full Stack',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/NotYourBr0/Myntra-Clone',
    liveUrl: 'https://myntra-clone-xi-seven.vercel.app/'
  },
  {
    id: 'p5',
    name: 'AI Gemini Chatbot',
    tagline: 'Generative AI Interface',
    description: 'A modern conversational interface built with React and powered by the Google Gemini API.',
    longDescription: 'This application leverages the power of the Google Gemini Large Language Model to provide intelligent, context-aware responses. Built with React for a snappy UI, it demonstrates seamless integration of third-party AI APIs into a frontend architecture, featuring markdown rendering, history management, and custom system instructions.',
    category: 'AI/ML',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    techStack: ['React', 'Google Gemini API', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/NotYourBr0'
  },
  {
    id: 'p6',
    name: 'Flappy Bird Game',
    tagline: 'Canvas API Experiment',
    description: 'A recreation of the classic game using pure JavaScript and the HTML5 Canvas API.',
    longDescription: 'A study in game loop logic and rendering performance. This project utilizes the HTML5 Canvas API to render graphics at 60fps, managing collision detection, gravity simulation, and score tracking with vanilla JavaScript.',
    category: 'Tools',
    imageUrl: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&q=80&w=1000',
    techStack: ['JavaScript', 'HTML5 Canvas', 'CSS3'],
    githubUrl: 'https://github.com/NotYourBr0'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 1,
        title: "CodeFiesta 4.0 Winner",
        date: "2025",
        issuer: "CodeFiesta Hackathon",
        type: "Hackathon",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000",
        description: "Secured 1st place competing against 200+ teams. Built an innovative AI-driven solution under strict time constraints, demonstrating rapid prototyping and ML integration skills."
    },
    {
        id: 2,
        title: "Software Engineer Certified",
        date: "2024",
        issuer: "HackerRank",
        type: "Certification",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
        description: "Validated problem-solving skills and proficiency in core computer science concepts, algorithms, and data structures."
    },
    {
        id: 3,
        title: "IBM AI Engineering",
        date: "2024",
        issuer: "IBM",
        type: "Certification",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000",
        description: "Comprehensive specialization covering Machine Learning, Deep Learning, and AI deployment strategies."
    },
    {
        id: 4,
        title: "Advanced SQL",
        date: "2023",
        issuer: "365 Data Science",
        type: "Certification",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=1000",
        description: "Mastery of complex queries, stored procedures, window functions, and database optimization techniques."
    },
    {
        id: 5,
        title: "Automation Professional",
        date: "Aug 2025",
        issuer: "Automation Anywhere",
        type: "Certification",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
        description: "Certified in building and deploying automated bots for enterprise process automation."
    }
];

export const BRAND_NAME = 'Kartik Swami';
export const EMAIL = 'ks806425@gmail.com';
export const LINKEDIN = 'https://linkedin.com/in/kartik--swami';
export const GITHUB = 'https://github.com/NotYourBr0';
