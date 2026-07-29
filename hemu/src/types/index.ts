export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  composition: string;
  strength: string;
  manufacturer: string;
  image: string;
  images: string[];
  benefits: string[];
  uses: string[];
  indications: string[];
  dosage: string;
  administration: string;
  precautions: string[];
  warnings: string[];
  sideEffects: string[];
  storage: string;
  packaging: string;
  shelfLife: string;
  variants: { name: string; strength: string }[];
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
  price: number;
  compareAtPrice?: number;
  rating?: number;
  reviewCount?: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  heroImage: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  description: string;
  image: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}
