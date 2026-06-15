export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface PracticeArea {
  id: string;
  icon: string;
  title: string;
  description: string;
  longDescription?: string;
  slug: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  image: string;
  education: string[];
  barMemberships: string[];
  email?: string;
  phone?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  author: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}
