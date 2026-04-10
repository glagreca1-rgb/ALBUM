export enum StickerType {
  NORMAL = 'normal',
  HOLOGRAPHIC = 'holographic',
  GOLD = 'gold',
  PUZZLE = 'puzzle',
}

export interface Sticker {
  id: number;
  name: string;
  type: StickerType;
  description: string;
  page: number;
  imageUrl?: string;
}

export interface AlbumPage {
  id: number;
  title: string;
  description: string;
  stickerRange: [number, number];
}
