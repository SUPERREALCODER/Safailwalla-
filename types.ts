
export enum ServiceCategory {
  HOME = 'HOME',
  CORPORATE = 'CORPORATE'
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  basePrice: number;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  category: ServiceCategory;
  status: 'new' | 'contacted' | 'contracted' | 'completed';
  score: number;
  createdAt: string;
}

export interface QuoteRequest {
  serviceId: string;
  areaSize: number;
  frequency: 'one-time' | 'weekly' | 'monthly';
  category: ServiceCategory;
}
