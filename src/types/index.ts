export interface Owner {
  id: string;
  fullName: string;
  nationalId: string;
  email: string;
  phone: string;
  address: string;
  photoUrl?: string;
}

export type ParcelStatus = 'Verified' | 'Pending' | 'Disputed' | 'Sold' | 'Available';

export interface Parcel {
  id: string; // e.g. PL-2491
  ownerId: string;
  ownerName: string;
  sizeHectares: number;
  location: string;
  status: ParcelStatus;
  coordinates: [number, number][]; // Polygon coordinates
  center: [number, number]; // Center coordinate [lat, lng]
  surveyPlanId: string;
  landUse: string; // Residential, Agricultural, Commercial, Industrial, Mixed Use
  valuationAmount: number;
  lastUpdated: string;
  titleDeedNumber: string;
  zoningCode: string;
}

export interface SurveyRecord {
  id: string;
  parcelId: string;
  surveyorName: string;
  surveyDate: string;
  planNumber: string;
  boundaryPoints: { lat: number; lng: number }[];
  documentUrl: string;
}

export interface Transaction {
  id: string;
  parcelId: string;
  sellerName: string;
  buyerName: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
  documentUrl: string;
}

export interface Dispute {
  id: string;
  parcelId: string;
  complainantName: string;
  complainantPhone: string;
  description: string;
  dateFiled: string;
  status: 'Open' | 'Under Review' | 'Resolved';
  resolutionDetails?: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'Citizen' | 'Surveyor' | 'Registrar' | 'Admin';
  photoUrl?: string;
  joinedDate: string;
}

export interface VerificationResult {
  success: boolean;
  message: string;
  parcel?: Parcel;
  owner?: Owner;
  matchDetails?: {
    idMatch: boolean;
    nameMatch: boolean;
  };
}
