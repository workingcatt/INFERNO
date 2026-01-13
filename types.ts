export enum ModalType {
  NONE = 'NONE',
  WORLD = 'WORLD',
  CHARACTER = 'CHARACTER',
  WEBTOON = 'WEBTOON',
  MAP = 'MAP'
}

export interface MenuItem {
  id: ModalType;
  title: string;
  subtitle: string;
  isSpecial?: boolean; // For the character card blue text
  imgUrl?: string;
}

export interface WebtoonEpisode {
  id: number;
  title: string;
  date: string;
  img?: string; // Added optional image property
}

export interface CharacterStats {
  strength: number; // 0-100
  agility: number;
  syncRate: number; // Ignition sync rate
  intelligence: number;
}

export interface CharacterProfile {
  id: string;
  name: string;
  codeName: string;
  role: string;
  roleColor: string; // tailwind color class
  faction: string; // e.g., "INFERNO", "ASH BORN"
  stage: string; // New: Ignition Stage (1-5)
  description: string;
  stats?: CharacterStats;
  isLocked?: boolean;
  emotionId?: number; // Added for image handling
}