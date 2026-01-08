
import { RegionInfo } from './types';

export const REGIONS: RegionInfo[] = [
  { key: 'china', label: '中国', icon: '🇨🇳' },
  { key: 'europe', label: '欧洲', icon: '🇪🇺' },
  { key: 'russia', label: '俄罗斯', icon: '🇷🇺' },
  { key: 'japan', label: '日本', icon: '🇯🇵' },
  { key: 'korea', label: '韩国', icon: '🇰🇷' },
  { key: 'usa', label: '美国', icon: '🇺🇸' },
];

export const INITIAL_PHOTOS = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1544662227-897b4ec8b6c4?q=80&w=1000&auto=format&fit=crop',
    location: '嘉峪关',
    region: 'china',
    date: '2024-08-15',
    description: '在大漠深处，看长城的尽头。',
    coords: { x: 45, y: 40 }
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1000&auto=format&fit=crop',
    location: '东京铁塔',
    region: 'japan',
    date: '2024-10-01',
    description: '和孩子一起在铁塔下许愿。',
    coords: { x: 70, y: 60 }
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?q=80&w=1000&auto=format&fit=crop',
    location: '上海迪士尼',
    region: 'china',
    date: '2023-12-25',
    description: '最快乐的一天！',
    coords: { x: 82, y: 65 }
  }
];
