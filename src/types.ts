export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic render lucide icons
  details: string[];
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'domestic' | 'international' | 'umrah' | 'holiday';
  description: string;
  highlights: string[];
  included: string[];
  excluded: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
  location: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  location: string;
  category: 'beaches' | 'mountains' | 'heritage' | 'cities';
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BookingRequest {
  id: string;
  packageName?: string;
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  guestsCount: number;
  serviceType: string;
  specialRequests?: string;
  status: 'pending' | 'confirmed';
}
