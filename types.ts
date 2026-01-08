
export interface Photo {
  id: string;
  url: string;
  location: string;
  region: string;
  date: string;
  description: string;
  coords: { x: number; y: number }; // Percentage for SVG map positioning
}

export type RegionKey = 'china' | 'europe' | 'russia' | 'japan' | 'korea' | 'usa';

export interface RegionInfo {
  key: RegionKey;
  label: string;
  icon: string;
}
