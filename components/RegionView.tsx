
import React, { useEffect, useRef, useState } from 'react';
import { Photo, RegionKey } from '../types';
import { REGIONS } from '../constants';

interface RegionViewProps {
  region: RegionKey;
  photos: Photo[];
  onBack: () => void;
}

const RegionView: React.FC<RegionViewProps> = ({ region, photos, onBack }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const [viewMode, setViewMode] = useState<'map' | 'gallery'>(region === 'china' ? 'map' : 'gallery');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const info = REGIONS.find(r => r.key === region);

  // 自动滚动逻辑
  useEffect(() => {
    if (viewMode !== 'gallery') return;
    const container = scrollRef.current;
    if (!container || photos.length === 0) return;

    let animationId: number;
    const scroll = () => {
      if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += 0.35;
      }
      setScrollPos(container.scrollLeft);
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [photos.length, viewMode]);

  const getCardEffect = (index: number) => {
    const container = scrollRef.current;
    if (!container) return {};
    const cardWidth = 380 + 64;
    const cardX = index * cardWidth - scrollPos;
    const containerWidth = container.clientWidth;
    const relativePos = cardX / containerWidth;
    let opacity = 1;
    if (relativePos < 0.2) opacity = Math.max(0, relativePos * 5);
    let blur = 0;
    if (relativePos > 0.6) blur = Math.min(12, (relativePos - 0.6) * 30);
    return {
      opacity,
      filter: `blur(${blur}px)`,
      transform: `scale(${0.9 + (1 - Math.abs(relativePos - 0.3)) * 0.1})`,
    };
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#fffdf5]">
      {/* 顶部标题栏 */}
      <div className="absolute top-8 md:top-12 text-center z-30 w-full px-6 flex flex-col items-center">
        <div className="flex gap-2 mb-4">
          <button onClick={onBack} className="px-4 py-2 bg-white/80 backdrop-blur rounded-full text-orange-600 font-bold shadow-sm border border-orange-100 active:scale-95 transition-all">
            ← 返回首页
          </button>
          {region === 'china' && (
            <div className="flex bg-orange-100 p-1 rounded-full">
              <button 
                onClick={() => setViewMode('map')}
                className={`px-4 py-1 rounded-full text-sm font-bold transition-all ${viewMode === 'map' ? 'bg-orange-500 text-white shadow-md' : 'text-orange-400'}`}
              >
                点亮地图
              </button>
              <button 
                onClick={() => setViewMode('gallery')}
                className={`px-4 py-1 rounded-full text-sm font-bold transition-all ${viewMode === 'gallery' ? 'bg-orange-500 text-white shadow-md' : 'text-orange-400'}`}
              >
                回忆画廊
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center gap-3">
          <span className="text-3xl md:text-5xl">{info?.icon}</span>
          <h2 className="text-3xl md:text-5xl font-cartoon text-orange-950">{info?.label}之旅</h2>
        </div>
      </div>

      {/* 地图模式内容 */}
      {viewMode === 'map' && region === 'china' && (
        <div className="w-full h-full flex items-center justify-center p-4 md:p-20 relative">
          <div className="relative w-full max-w-4xl aspect-[4/3] bg-orange-50/30 rounded-[3rem] border-4 border-dashed border-orange-100 flex items-center justify-center overflow-hidden">
             {/* 简易卡通中国地图 SVG */}
             <svg viewBox="0 0 1000 800" className="w-full h-full opacity-20 fill-orange-200 stroke-orange-300 stroke-2">
                <path d="M200,200 Q400,100 600,150 T900,300 Q950,500 800,700 T500,750 Q300,700 150,550 T200,200" />
                <path d="M700,200 Q750,150 800,220" fill="none" /> {/* 模拟辽东半岛 */}
                <circle cx="850" cy="650" r="20" /> {/* 模拟台湾省 */}
                <circle cx="650" cy="750" r="10" /> {/* 模拟海南省 */}
             </svg>
             
             {/* 点亮足迹点 */}
             {photos.map(photo => (
               <button
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="absolute w-6 h-6 -ml-3 -mt-3 group"
                style={{ left: `${photo.coords.x}%`, top: `${photo.coords.y}%` }}
               >
                 <div className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-75"></div>
                 <div className="relative w-full h-full bg-orange-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[10px] group-hover:scale-150 transition-transform">
                   ⭐
                 </div>
                 <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white px-2 py-1 rounded-lg shadow-xl text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                   {photo.location}
                 </div>
               </button>
             ))}

             {/* 预览弹窗 */}
             {selectedPhoto && (
               <div className="absolute inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-sm bg-orange-950/10" onClick={() => setSelectedPhoto(null)}>
                 <div className="polaroid w-[280px] md:w-[350px] animate-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
                    <img src={selectedPhoto.url} className="w-full aspect-[4/5] object-cover rounded-sm mb-4" />
                    <h3 className="font-cartoon text-xl text-orange-950">@{selectedPhoto.location}</h3>
                    <p className="text-sm text-orange-800/60 font-medium">{selectedPhoto.description}</p>
                    <button onClick={() => setSelectedPhoto(null)} className="mt-4 w-full py-2 bg-orange-100 text-orange-600 rounded-xl font-bold text-xs uppercase tracking-widest">关闭</button>
                 </div>
               </div>
             )}
          </div>
        </div>
      )}

      {/* 画廊模式内容 */}
      {viewMode === 'gallery' && (
        <div className="w-full relative px-[10vw] z-10">
          <div className="absolute inset-y-0 left-0 w-[25vw] bg-gradient-to-r from-[#fffdf5] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-[25vw] bg-gradient-to-l from-[#fffdf5] to-transparent z-20 pointer-events-none"></div>
          <div ref={scrollRef} className="flex gap-16 overflow-x-hidden py-24 items-center no-scrollbar">
            {photos.length > 0 ? (
              [...photos, ...photos, ...photos].map((photo, idx) => (
                <div key={`${photo.id}-${idx}`} className="flex-shrink-0 w-[300px] md:w-[380px]" style={getCardEffect(idx)}>
                  <div className="polaroid shadow-2xl">
                    <div className="aspect-[4/5] rounded-sm overflow-hidden bg-white">
                      <img src={photo.url} className="w-full h-full object-cover" />
                    </div>
                    <div className="mt-6 text-center space-y-2">
                      <h3 className="font-cartoon text-xl md:text-2xl text-orange-950 truncate">@{photo.location}</h3>
                      <p className="text-orange-800/60 text-xs md:text-sm italic font-medium line-clamp-2 px-2">"{photo.description || '记录每一寸阳光'}"</p>
                      <div className="pt-2 text-[9px] font-black text-orange-300 tracking-widest uppercase">{photo.date}</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full text-center py-40">
                <p className="font-cartoon text-3xl text-orange-200">点击右上角上传第一张照片吧！</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 底部装饰小语 */}
      <div className="absolute bottom-10 text-orange-800/30 font-bold tracking-[0.5em] text-[10px] uppercase z-10">
        World Explorer Baby Memories
      </div>
    </div>
  );
};

export default RegionView;
