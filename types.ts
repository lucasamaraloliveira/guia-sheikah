export enum Tab {
  OVERVIEW = 'VISÃO GERAL',
  QUESTS = 'MISSÕES',
  SHRINES = 'SANTUÁRIOS',
  MAP = 'MAPA',
  ITEMS = 'ITENS',
  KOROKS = 'KOROKS',
  ASSISTANT = 'GUIA HYLIANO'
}

export interface Memory {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  found: boolean;
  coordinates: [number, number]; // [lat, lng]
}

export interface Quest {
  id: string;
  title: string;
  type: 'Main' | 'Side' | 'Shrine' | 'DLC';
  description: string;
  location: string;
  completed: boolean;
}

export interface GameItem {
  id: string;
  name: string;
  category: 'Arma' | 'Arco' | 'Escudo' | 'Armadura' | 'Material' | 'Comida' | 'Outro';
  location: string;
  effect?: string;
  collected: boolean;
}

export interface MapRegion {
  id: string;
  name: string;
  shrines: number;
  koroks: number;
  towers: boolean;
}

export interface MapLocation {
  id: string;
  name: string;
  region: string;
  type: 'Santuário' | 'Torre' | 'Aldeia' | 'Estábulo' | 'Ponto de Interesse';
  description: string;
}

export interface Shrine {
  id: string;
  name: string;
  region: string;
  completed: boolean;
  hasCoffer: boolean;
  type: 'Comum' | 'Bênção' | 'Teste de Força';
  coordinates?: { x: number, y: number };
}

export interface KorokSeed {
  id: string;
  region: string;
  description: string;
  collected: boolean;
}

export interface EquipmentSet {
  id: string;
  name: string;
  pieces: string[]; // Names of items
  bonus?: string;
  collected: boolean;
}

export interface UserStats {
  questsCompleted: number;
  shrinesCompleted: number;
  koroksCollected: number;
  armorSetsCompleted: number;
  totalCompletion: number;
}
