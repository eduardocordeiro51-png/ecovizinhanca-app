export enum Screen {
  Onboarding = 'ONBOARDING',
  Dashboard = 'DASHBOARD',
  ActionMap = 'ACTION_MAP',
  Challenges = 'CHALLENGES',
  Community = 'COMMUNITY',
  Profile = 'PROFILE',
}

export enum Pillar {
  EnvironmentalManagement = 'Gestão Ambiental',
  EnergyEfficiency = 'Energia e Eficiência',
  UrbanPlanning = 'Planejamento Urbano',
  SustainableEconomy = 'Economia Sustentável',
  SocialGovernance = 'Social e Governança',
}

export interface User {
  name: string;
  ecoName: string;
  email: string;
  cep: string;
  level: 'Semente' | 'Broto' | 'Árvore' | 'Floresta';
  ecoCoins: number;
  xp: number;
  xpToNextLevel: number;
  avatarUrl: string;
  stats: {
    co2SavedKg: number;
    waterSavedLiters: number;
    recycledKg: number;
  };
  badges: string[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  pillar: Pillar;
  ecoCoins: number;
  isCompleted: boolean;
}

export enum MapPointType {
  Recycling = '♻️ Gestão de Resíduos',
  GreenArea = '🌳 Áreas Verdes',
  Energy = '🔋 Energia e Mobilidade',
  LocalEconomy = '🛒 Economia Local',
  Alert = '⚠️ Alertas',
}

export interface MapPoint {
  id: string;
  name: string;
  type: MapPointType;
  position: { top: string; left: string };
  details: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
}

export interface Mutirao {
    id: string;
    title: string;
    date: string;
    location: string;
    participants: number;
    description: string;
}
