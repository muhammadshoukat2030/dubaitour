export interface Tour {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  duration: string;
  rating: number;
  reviews: number;
  included: string[];
  notIncluded: string[];
  gallery: string[];
}

export interface Category {
  id: string;
  title: string;
  image: string;
  slug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}
