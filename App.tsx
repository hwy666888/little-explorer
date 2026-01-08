
import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import RegionView from './components/RegionView';
import AdminPanel from './components/AdminPanel';
import { Photo, RegionKey } from './types';
import { INITIAL_PHOTOS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'home' | 'region' | 'admin'>('home');
  const [activeRegion, setActiveRegion] = useState<RegionKey | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('explorer_photos');
    if (saved) {
      setPhotos(JSON.parse(saved));
    } else {
      setPhotos(INITIAL_PHOTOS);
    }
  }, []);

  const savePhotos = (newPhotos: Photo[]) => {
    setPhotos(newPhotos);
    localStorage.setItem('explorer_photos', JSON.stringify(newPhotos));
  };

  const handleEnterRegion = (region: RegionKey) => {
    setActiveRegion(region);
    setCurrentView('region');
  };

  const handleAddPhoto = (newPhoto: Photo) => {
    savePhotos([...photos, newPhoto]);
  };

  const handleDeletePhoto = (id: string) => {
    savePhotos(photos.filter(p => p.id !== id));
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#fffbeb]">
      {/* 背景光晕装饰 */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-200/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-pink-200/20 blur-[120px] rounded-full"></div>

      {/* 视图切换逻辑 */}
      <div className="relative w-full h-full">
        {currentView === 'home' && (
          <div className="animate-in fade-in duration-700">
            <Home 
              photos={photos} 
              onEnterRegion={handleEnterRegion} 
            />
          </div>
        )}

        {currentView === 'region' && activeRegion && (
          <div className="animate-in slide-in-from-right duration-700">
            <RegionView 
              region={activeRegion}
              photos={photos.filter(p => p.region === activeRegion)}
              onBack={() => setCurrentView('home')}
            />
          </div>
        )}

        {currentView === 'admin' && (
          <div className="absolute inset-0 z-50 animate-in slide-in-from-top duration-700">
            <AdminPanel 
              photos={photos} 
              onAdd={handleAddPhoto} 
              onDelete={handleDeletePhoto} 
              onBack={() => setCurrentView('home')} 
            />
          </div>
        )}
      </div>

      {/* 右上角 管理/添加 按钮 */}
      <button 
        onClick={() => setCurrentView(currentView === 'admin' ? 'home' : 'admin')}
        className={`fixed top-6 right-6 z-[100] h-12 px-5 rounded-full flex items-center justify-center gap-2 transition-all duration-500 shadow-xl group border-2 active:scale-95 ${
          currentView === 'admin' 
            ? 'bg-orange-500 border-orange-400 text-white' 
            : 'bg-white border-white hover:border-orange-200'
        }`}
      >
        <span className={`text-sm font-bold ${currentView === 'admin' ? 'text-white' : 'text-orange-600'}`}>
          {currentView === 'admin' ? '完成返回' : '上传照片'}
        </span>
        <div className={`transition-transform duration-500 ${currentView === 'admin' ? 'rotate-45' : ''}`}>
          {currentView === 'admin' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg className="stroke-orange-600" width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="3.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
          )}
        </div>
      </button>
    </div>
  );
};

export default App;
