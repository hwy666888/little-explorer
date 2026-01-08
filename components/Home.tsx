
import React from 'react';
import { Photo, RegionKey } from '../types';
import { REGIONS } from '../constants';

interface HomeProps {
  photos: Photo[];
  onEnterRegion: (region: RegionKey) => void;
}

const Home: React.FC<HomeProps> = ({ photos, onEnterRegion }) => {
  const latestPhoto = photos[photos.length - 1];

  return (
    <div className="flex flex-col h-screen items-center py-8 px-6 relative z-10 overflow-hidden">
      {/* 顶部标题栏 - 稍微压缩间距 */}
      <div className="text-center space-y-2 mb-4 shrink-0">
        <div className="inline-block px-3 py-1 bg-white/50 backdrop-blur rounded-full text-orange-600 text-[10px] font-black tracking-widest uppercase">
          Boy's Growing Journey
        </div>
        <h1 className="text-4xl md:text-6xl font-cartoon text-orange-950 leading-tight">
          小小的世界纪录<br/>成长的我
        </h1>
      </div>

      {/* 中心特色展示 - 使用 flex-1 和 min-h-0 确保它在剩余空间内自适应，不挤压底部 */}
      <div className="flex-1 min-h-0 w-full flex items-center justify-center relative">
        <div className="relative group cursor-pointer transition-transform hover:scale-105 duration-500 max-h-full">
          <div className="absolute -inset-4 bg-orange-200/30 blur-2xl rounded-full animate-pulse"></div>
          <div className="polaroid w-[240px] md:w-[320px] relative z-10 mx-auto">
            <div className="aspect-[4/5] bg-slate-100 overflow-hidden rounded-sm">
              <img 
                src={latestPhoto?.url || 'https://images.unsplash.com/photo-1502086223501-7ea24ec8f4f0?q=80&w=1000'} 
                className="w-full h-full object-cover" 
                alt="Latest memory"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="font-cartoon text-lg text-orange-900 truncate px-2">
                最新发现：{latestPhoto?.location || '出发吧！'}
              </p>
            </div>
          </div>
          {/* 漂浮装饰 */}
          <div className="absolute -top-4 -right-4 text-3xl animate-bounce">✈️</div>
          <div className="absolute -bottom-2 -left-4 text-3xl animate-pulse delay-700">☁️</div>
        </div>
      </div>

      {/* 底部导航 - 增加上边距，减小图标尺寸，确保完整性 */}
      <div className="w-full max-w-5xl shrink-0 mt-6 pb-4">
        <p className="text-center text-orange-800/40 font-bold mb-4 text-[10px] tracking-[0.3em] uppercase">
          点击下方图标 开启探索之旅
        </p>
        <div className="flex justify-center flex-wrap gap-3 md:gap-6">
          {REGIONS.map((region) => (
            <button
              key={region.key}
              onClick={() => onEnterRegion(region.key)}
              className="flex flex-col items-center gap-2 group transition-transform active:scale-95"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white shadow-md flex items-center justify-center text-2xl md:text-3xl transition-all group-hover:bg-orange-500 group-hover:text-white group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-orange-200">
                {region.icon}
              </div>
              <span className="font-bold text-orange-950/70 text-xs group-hover:text-orange-600 transition-colors">
                {region.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
