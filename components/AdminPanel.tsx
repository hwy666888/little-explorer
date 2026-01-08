
import React, { useState, useRef } from 'react';
import { Photo, RegionKey } from '../types';
import { REGIONS } from '../constants';

interface AdminPanelProps {
  photos: Photo[];
  onAdd: (photo: Photo) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ photos, onAdd, onDelete, onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [formData, setFormData] = useState({
    location: '',
    region: 'china' as RegionKey,
    url: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    coords: { x: 50, y: 50 }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setFormData({ ...formData, coords: { x, y } });
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(photos);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `baby_memories_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedPhotos = JSON.parse(event.target?.result as string);
          if (Array.isArray(importedPhotos)) {
            if (window.confirm('导入数据将覆盖现有本地照片，确定吗？')) {
              localStorage.setItem('explorer_photos', JSON.stringify(importedPhotos));
              window.location.reload();
            }
          }
        } catch (err) {
          alert('数据文件格式错误！');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.location || !formData.url) {
      alert('请填写地点并上传照片！');
      return;
    }

    const newPhoto: Photo = {
      id: Date.now().toString(),
      ...formData
    };

    onAdd(newPhoto);
    setFormData({ ...formData, location: '', url: '', description: '', coords: { x: 50, y: 50 } });
    alert('照片已存入您的手机！');
  };

  return (
    <div className="flex flex-col h-screen bg-[#fffbeb] overflow-y-auto px-4 py-16 md:px-20">
      <div className="max-w-4xl mx-auto w-full space-y-8 pb-20">
        
        {/* 顶部控制台 */}
        <div className="bg-white/80 backdrop-blur p-6 rounded-[2.5rem] shadow-sm border border-orange-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-cartoon text-orange-900">足迹编辑器</h2>
            <p className="text-xs text-orange-800/50 font-bold uppercase tracking-wider">Moments & Map Positioning</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExport} className="px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-xs font-bold hover:bg-orange-100 border border-orange-200">📥 备份</button>
            <button onClick={() => importInputRef.current?.click()} className="px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-xs font-bold hover:bg-orange-100 border border-orange-200">📤 同步
              <input ref={importInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            </button>
            <button onClick={() => setShowGuide(!showGuide)} className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center shadow-lg hover:rotate-12 transition-all">💡</button>
          </div>
        </div>

        {showGuide && (
          <div className="bg-orange-100/50 border-2 border-orange-200 p-6 rounded-[2rem] animate-in slide-in-from-top">
            <h3 className="font-cartoon text-xl text-orange-900 mb-2">💡 小提示</h3>
            <p className="text-sm text-orange-800 font-medium">
              1. 填写地点、选择分类并上传照片。<br/>
              2. <b>设置地图位置</b>：点击下方模拟地图上的任意位置，确定照片在点亮图上的坐标。<br/>
              3. 保存后，进入对应地区的“地图模式”即可看到亮起的星星！
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[3rem] shadow-xl border border-orange-50 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="地点：如上海、北京..." className="w-full p-4 rounded-2xl bg-orange-50/30 border-2 border-transparent focus:border-orange-400 outline-none font-bold" />
            <select value={formData.region} onChange={e => setFormData({...formData, region: e.target.value as RegionKey})} className="w-full p-4 rounded-2xl bg-orange-50/30 border-2 border-transparent outline-none focus:border-orange-400 font-bold">
              {REGIONS.map(r => <option key={r.key} value={r.key}>{r.icon} {r.label}</option>)}
            </select>
          </div>

          <div onClick={() => fileInputRef.current?.click()} className="w-full h-48 rounded-[2.5rem] border-4 border-dashed border-orange-100 bg-orange-50/20 flex flex-col items-center justify-center cursor-pointer hover:bg-orange-50 transition-all overflow-hidden relative">
            {formData.url ? <img src={formData.url} className="w-full h-full object-cover" /> : <span className="text-orange-400 font-bold">📸 点击上传宝宝照片</span>}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </div>

          {/* 地图定位器 */}
          <div className="space-y-2">
            <label className="text-xs font-black text-orange-900/40 ml-4 uppercase">在地图上标记位置 (点击下方区域)</label>
            <div 
              onClick={handleMapClick}
              className="relative w-full h-40 bg-orange-100/30 rounded-2xl border-2 border-orange-100 overflow-hidden cursor-crosshair"
            >
              <div className="absolute inset-0 flex items-center justify-center text-orange-200/50 font-cartoon text-4xl select-none">MAP AREA</div>
              <div 
                className="absolute w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-lg animate-bounce"
                style={{ left: `${formData.coords.x}%`, top: `${formData.coords.y}%`, marginLeft: '-8px', marginTop: '-8px' }}
              />
            </div>
          </div>

          <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="写一段成长感悟..." className="w-full p-4 rounded-2xl bg-orange-50/30 border-2 border-transparent focus:border-orange-400 outline-none resize-none font-medium" />

          <button type="submit" className="w-full py-5 bg-orange-500 text-white rounded-2xl font-bold text-xl shadow-lg hover:bg-orange-600 transition-all">保存到我的探索集</button>
        </form>

        <section className="space-y-4">
          <h3 className="px-6 font-cartoon text-xl text-orange-900/60">我的时光相册 ({photos.length})</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {photos.slice().reverse().map(photo => (
              <div key={photo.id} className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                <img src={photo.url} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                  <button onClick={() => onDelete(photo.id)} className="px-3 py-1 bg-white text-red-500 rounded-full text-xs font-bold">移除</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
