import { Job, Company, User } from '@/types';

export const companies: Company[] = [
  {
    id: '1',
    name: 'TechCorp',
    logo: '/companies/techcorp.png',
    website: 'https://techcorp.com',
    description: 'Leading technology company specializing in cloud solutions and AI.',
    industry: 'Technology',
    size: '1000-5000',
    location: 'San Francisco, CA'
  },
  {
    id: '2',
    name: 'InnovateLabs',
    logo: '/companies/innovatelabs.png',
    website: 'https://innovatelabs.com',
    description: 'Startup focused on revolutionary healthcare technology solutions.',
    industry: 'Healthcare Technology',
    size: '50-200',
    location: 'Boston, MA'
  },
  {
    id: '3',
    name: 'DesignStudio',
    logo: '/companies/designstudio.png',
    website: 'https://designstudio.com',
    description: 'Creative agency specializing in digital experiences and branding.',
    industry: 'Design & Creative',
    size: '20-50',
    location: 'New York, NY'
  }
];

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    companyLogo: '/companies/techcorp.png',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: {
      min: 120000,
      max: 180000,
      currency: 'USD'
    },
    description: 'We are looking for a Senior Frontend Developer to join our team and help build next-generation web applications. You will work with cutting-edge technologies including React, TypeScript, and modern build tools.',
    requirements: [
      '5+ years of experience with React and TypeScript',
      'Strong understanding of modern JavaScript (ES6+)',
      'Experience with state management libraries (Redux, Zustand)',
      'Proficiency in CSS-in-JS or modern CSS frameworks',
      'Experience with testing frameworks (Jest, React Testing Library)',
      'Knowledge of web performance optimization'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Comprehensive health insurance',
      'Flexible work arrangements',
      'Professional development budget',
      '401(k) matching',
      'Unlimited PTO'
    ],
    postedDate: '2024-02-10',
    applicationDeadline: '2024-03-15',
    department: 'Engineering',
    experienceLevel: 'senior',
    remote: true,
    featured: true
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'InnovateLabs',
    companyLogo: '/companies/innovatelabs.png',
    location: 'Boston, MA',
    type: 'full-time',
    salary: {
      min: 110000,
      max: 150000,
      currency: 'USD'
    },
    description: 'Join our product team to drive innovation in healthcare technology. You will be responsible for product strategy, roadmap planning, and cross-functional collaboration.',
    requirements: [
      '3+ years of product management experience',
      'Experience in healthcare or medical technology',
      'Strong analytical and data-driven decision making skills',
      'Excellent communication and leadership abilities',
      'Experience with Agile development methodologies',
      'Bachelor\'s degree in relevant field'
    ],
    benefits: [
      'Competitive salary',
      'Health, dental, and vision insurance',
      'Stock options',
      'Flexible PTO',
      'Professional development opportunities',
      'Remote-friendly culture'
    ],
    postedDate: '2024-02-08',
    applicationDeadline: '2024-03-10',
    department: 'Product',
    experienceLevel: 'mid',
    remote: false,
    featured: true
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    companyLogo: '/companies/designstudio.png',
    location: 'New York, NY',
    type: 'full-time',
    salary: {
      min: 85000,
      max: 120000,
      currency: 'USD'
    },
    description: 'Create beautiful and intuitive user experiences for our clients. You will work on diverse projects ranging from web applications to mobile apps.',
    requirements: [
      '3+ years of UX/UI design experience',
      'Proficiency in Figma, Sketch, or Adobe Creative Suite',
      'Strong portfolio demonstrating design thinking',
      'Experience with user research and usability testing',
      'Understanding of responsive design principles',
      'Knowledge of design systems and component libraries'
    ],
    benefits: [
      'Creative and collaborative work environment',
      'Health insurance',
      'Flexible working hours',
      'Professional development budget',
      'Modern design tools and equipment',
      'Team retreats and events'
    ],
    postedDate: '2024-02-12',
    applicationDeadline: '2024-03-20',
    department: 'Design',
    experienceLevel: 'mid',
    remote: true,
    featured: false
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'TechCorp',
    companyLogo: '/companies/techcorp.png',
    location: 'San Francisco, CA',
    type: 'full-time',
    salary: {
      min: 130000,
      max: 190000,
      currency: 'USD'
    },
    description: 'Join our data science team to extract insights from large datasets and build machine learning models that drive business decisions.',
    requirements: [
      'PhD or Master\'s in Data Science, Statistics, or related field',
      'Strong programming skills in Python or R',
      'Experience with machine learning frameworks (TensorFlow, PyTorch)',
      'Knowledge of SQL and database systems',
      'Experience with data visualization tools',
      'Strong statistical analysis skills'
    ],
    benefits: [
      'Competitive compensation package',
      'Comprehensive benefits',
      'Research and conference budget',
      'Flexible work arrangements',
      'State-of-the-art computing resources',
      'Collaborative research environment'
    ],
    postedDate: '2024-02-11',
    applicationDeadline: '2024-03-18',
    department: 'Data Science',
    experienceLevel: 'senior',
    remote: true,
    featured: true
  },
  {
    id: '5',
    title: 'Marketing Coordinator',
    company: 'InnovateLabs',
    companyLogo: '/companies/innovatelabs.png',
    location: 'Boston, MA',
    type: 'full-time',
    salary: {
      min: 55000,
      max: 70000,
      currency: 'USD'
    },
    description: 'Support our marketing team in executing campaigns, managing social media, and analyzing marketing performance.',
    requirements: [
      '1-2 years of marketing experience',
      'Bachelor\'s degree in Marketing or related field',
      'Experience with social media platforms',
      'Knowledge of Google Analytics and marketing tools',
      'Strong written and verbal communication skills',
      'Creative thinking and problem-solving abilities'
    ],
    benefits: [
      'Growth opportunities',
      'Health insurance',
      'Paid time off',
      'Professional development',
      'Collaborative team environment',
      'Flexible schedule'
    ],
    postedDate: '2024-02-09',
    applicationDeadline: '2024-03-12',
    department: 'Marketing',
    experienceLevel: 'entry',
    remote: false,
    featured: false
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'TechCorp',
    companyLogo: '/companies/techcorp.png',
    location: 'Remote',
    type: 'full-time',
    salary: {
      min: 115000,
      max: 160000,
      currency: 'USD'
    },
    description: 'Build and maintain our cloud infrastructure, implement CI/CD pipelines, and ensure system reliability and security.',
    requirements: [
      '4+ years of DevOps or infrastructure experience',
      'Experience with AWS, Azure, or Google Cloud',
      'Knowledge of containerization (Docker, Kubernetes)',
      'Proficiency in Infrastructure as Code (Terraform, CloudFormation)',
      'Experience with CI/CD tools (Jenkins, GitHub Actions)',
      'Strong scripting skills (Bash, Python)'
    ],
    benefits: [
      'Remote-first culture',
      'Competitive salary and equity',
      'Comprehensive health benefits',
      'Home office stipend',
      'Professional development budget',
      'Annual team offsites'
    ],
    postedDate: '2024-02-13',
    applicationDeadline: '2024-03-25',
    department: 'Engineering',
    experienceLevel: 'mid',
    remote: true,
    featured: false
  }
];

export const sampleUser: User = {
  id: '1',
  name: 'Nawneet Kumar Singh',
  email: 'nawneet.kumar.singh@example.com',
  avatar: '/avatars/nawneet-kumar-singh.png',
  role: 'jobseeker',
  profile: {
    title: 'Frontend Developer',
    bio: 'Passionate frontend developer with 5 years of experience building modern web applications.',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js'],
    experience: 5,
    education: [
      {
        degree: 'Bachelor of Computer Science',
        institution: 'University of Technology',
        year: 2019
      }
    ],
    resume: '/resumes/nawneet-kumar-singh.pdf',
    location: 'San Francisco, CA',
    salary: {
      min: 100000,
      max: 140000,
      currency: 'USD'
    }
  }
};
