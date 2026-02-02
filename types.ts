export enum Tab {
  HOME = 'HOME',
  VIP = 'VIP',
  PROFILE = 'PROFILE',
  QUIZ = 'QUIZ' // Virtual tab for the quiz view
}

export enum Subject {
  ONE = 'Subject 1',
  FOUR = 'Subject 4'
}

export enum VIPType {
  NONE = 'NONE',
  MONTHLY = '30 Days',
  QUARTERLY = '60 Days',
  LIFETIME = 'Permanent'
}

export interface User {
  isLoggedIn: boolean;
  phone: string;
  username: string;
  vipType: VIPType;
  vipExpiry: number | null; // Timestamp
  questionsAnswered: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  type: 'image' | 'text';
  imageUrl?: string;
}

export const FREE_TRIAL_LIMIT = 5;