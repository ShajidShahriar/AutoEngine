
export type VehicleCategory = "Electric" | "Luxury" | "SUVs" | "Performance";

export interface VehicleSpecs {
  acceleration?: string;
  range?: string;
  horsepower?: string;
  chargeTime?: string;
  engine?: string;
  transmission?: string;
  driveType?: string;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  trim: string;
  category: VehicleCategory;
  imageUrl: string;
  galleryUrls: string[];
  miles: string;
  specs: VehicleSpecs;
  features: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tag?: string;
  imageAlt: string;
}

export interface RecommendationAddOn {
  id: string;
  name: string;
  price: number;
}


export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  alt: string;
}

export interface OfficeLocation {
  city: string;
  country: string;
  role: string;
  icon: string;
}

export interface SuccessStory {
  author: string;
  role: string;
  text: string;
  rating: number;
  initial: string;
}


export interface VehicleFilters {
  search?: string;
  category?: VehicleCategory;
  maxPrice?: number;
}
