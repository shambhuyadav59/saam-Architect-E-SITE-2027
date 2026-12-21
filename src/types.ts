export type ProjectCategory =
  | 'Residential'
  | 'Masterplanning'
  | 'Interior'
  | 'Commercial'
  | 'Civic & Sacred'
  | 'Visualization';

export interface Project {
  id: string;
  monographCode: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  location: string;
  country: 'Nepal' | 'India' | 'Nepal & India';
  year: string;
  area: string;
  role: string;
  software?: string;
  heroImage: string;
  gallery: string[];
  galleryCaptions?: string[];
  description: string;
  philosophy: string;
  specs: {
    structuralSystem: string;
    primaryMaterials: string[];
    climateStrategy: string;
    lightOrientation: string;
  };
  features: string[];
}

export interface EngagementType {
  id: string;
  title: string;
  durationMinutes: number;
  durationLabel: string;
  feeLabel: string;
  description: string;
  idealFor: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  currencyLabel: string;
  description: string;
  deliverables: string[];
  icon: string;
  featured?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  duration: string;
  description: string;
  keyDeliverables: string[];
  focus: string;
}

export interface AppointmentRecord {
  id: string;
  referenceId: string;
  engagementType: string;
  durationMinutes: number;
  date: string;
  timeSlot: string;
  timeZone: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  description: string;
  referralSource?: string;
  status: 'confirmed' | 'pending' | 'rescheduled' | 'cancelled';
  createdAt: string;
  googleCalendarUrl: string;
  icsData?: string;
}
