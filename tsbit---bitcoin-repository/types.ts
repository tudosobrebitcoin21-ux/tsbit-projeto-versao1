
export enum Category {
  APRENDER = 'Aprender',
  COMPRAR = 'Comprar',
  GUARDAR = 'Guardar',
  GASTAR = 'Gastar',
  REUNIR = 'Reunir',
  RECEBER = 'Receber',
  FERRAMENTAS = 'Ferramentas',
  OUTROS = 'Outros', 
  VAGAS = 'Vagas Bitcoin' 
}

export interface ResourceLinks {
  website?: string;
  youtube?: string;
  instagram?: string;
  twitter?: string;
  spotify?: string;
  course?: string;
  amazon?: string;
  telegram?: string;
  discord?: string;
  [key: string]: string | undefined;
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  category: Category;
  displayCategories?: string[]; 
  subcategory?: string; 
  links: ResourceLinks;
  url?: string; 
  iconType: 'video' | 'shop' | 'wallet' | 'map' | 'group' | 'podcast' | 'tool' | 'job' | 'book' | 'shield' | 'card' | 'qr';
  imageUrl?: string;
  typeTag?: string;
  highlight?: boolean;
}

export interface TickerData {
  usd: number;
  brl: number;
  blockHeight: number;
  fees: number; 
  lastBlockTime: number; 
  mayerMultiple?: number; 
  mvrv?: number;
  blocksToHalving: number;
  halvingDate: string; 
}
