export interface Location {
  address: string;
  latitude: number;
  longitude: number;
}

export interface Major {
  id: number;
  name: string;
  description: string;
}

export interface LanguageRequirement {
  test: string;
  minScore: number;
}

export interface AdmissionInfo {
  gpaRequirement: number;
  languageRequirements: LanguageRequirement[];
  tuition: {
    domestic: number;
    international: number;
    currency: string;
  };
}

export interface University {
  id: number;
  name: string;
  nameEn: string;
  country: string;
  region: string;
  logo?: string;
  ranking?: number;
  description: string;
  isFavorite: boolean;
  location: Location;
}

export interface UniversityDetail extends University {
  website?: string;
  majors: Major[];
  admissionInfo: AdmissionInfo;
  mentorCount: number;
}

export interface UniversityListResponse {
  universities: University[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
