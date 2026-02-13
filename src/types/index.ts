export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
  applicationDeadline: string;
  department: string;
  experienceLevel: 'entry' | 'mid' | 'senior' | 'executive';
  remote: boolean;
  featured: boolean;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  industry: string;
  size: string;
  location: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'jobseeker' | 'employer';
  profile?: JobSeekerProfile | EmployerProfile;
}

export interface JobSeekerProfile {
  title: string;
  bio: string;
  skills: string[];
  experience: number;
  education: Education[];
  resume: string;
  location: string;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
}

export interface EmployerProfile {
  company: Company;
  jobsPosted: number;
  activeJobs: number;
}

export interface Education {
  degree: string;
  institution: string;
  year: number;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: 'pending' | 'reviewing' | 'interview' | 'rejected' | 'accepted';
  appliedDate: string;
  coverLetter: string;
}

export interface SearchFilters {
  query: string;
  location: string;
  jobType: string[];
  experienceLevel: string[];
  salary: {
    min: number;
    max: number;
  };
  remote: boolean;
  company: string;
}
