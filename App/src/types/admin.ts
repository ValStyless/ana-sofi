export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface SurveyStats {
  facebook: number;
  instagram: number;
  tiktok: number;
  propaganda: number;
}

export interface Proposal {
  id: string;
  fullName: string;
  phone: string | null;
  email: string;
  message: string;
  status: 'unread' | 'read' | 'attended';
  createdAt: string;
}