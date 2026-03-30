import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  RiSearchLine, RiDownload2Fill, RiMagicLine, RiLoader4Line, 
  RiHeartFill, RiHeartLine, RiCloseLine, RiExpandDiagonalLine,
  RiInformationLine, RiSparklingFill, RiGithubFill, RiTwitterXFill, RiInstagramLine,
  RiArrowDownLine
} from "@remixicon/react";

const API_KEY = "5XFzaBn19fUDs8AWtTiTjgJ1b5umAJS8xFuMXfa9ArOfPK7R5EFjJr21";

// --- Sub-Component: Loading Skeleton ---
const SkeletonCard = () => (
  <div className="break-inside-avoid mb-4 rounded-xl bg-[#111] animate-pulse h-64 w-full border border-white/5" />
);

// --- Sub-Component: Footer ---
const Footer = () => (
  <footer className="mt-6 border-t border-white/5 bg-[#050505] py-8 px-6 md:px-12 lg:px-20">
    <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col items-center md:items-start gap-1">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1 rounded-lg shadow-lg shadow-blue-600/20">
            <RiSparklingFill size={14} />
          </div>
          <span className="font-black tracking-widest text-[11px] uppercase">Vibe.Studio</span>
        </div>
        <p className="text-gray-600 text-[9px] tracking-widest uppercase mt-1">Pexels Ecosystem • 2026</p>
      </div>

      <div className="flex gap-8 text-gray-500">
        <a href="#" className="hover:text-white transition-colors active:scale-90"><RiGithubFill size={18} /></a>
        <a href="#" className="hover:text-blue-400 transition-colors active:scale-90"><RiTwitterXFill size={18} /></a>
        <a href="#" className="hover:text-pink-500 transition-colors active:scale-90"><RiInstagramLine size={18} /></a>
      </div>

      <div className="text-center md:text-right">
        <p className="text-gray-500 text-[9px] uppercase tracking-[0.2em] font-medium italic opacity-60">High-End Visual Interface</p>
      </div>
    </div>
  </footer>
);

// --- Sub-Component: Image Modal ---
const ImageModal = ({ photo, onClose, isLiked, onToggleLike, onDownload }) => {
  if (!photo) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 lg:p-20"
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-7xl max-h-[90vh] md:max-h-full bg-[#0a0a0a] rounded-xl overflow-hidden border border-white/10 flex flex-col md:flex-row shadow-[0_0_80px_rgba(0,0,0,0.9)]"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-[110] p-2.5 bg-black/50 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10 transition-all active:scale-90">
          <RiCloseLine size={24} />
        </button>

        <div className="flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[350px] md:min-h-0">
          <img src={photo.src.large2x} alt={photo.alt} className="w-full h-full object-contain p-2 md:p-6" />
        </div>

        <div className="w-full md:w-80 lg:w-[400px] p-8 md:p-12 flex flex-col justify-between bg-[#0a0a0a] border-t md:border-t-0 md:border-l border-white/5 overflow-y-auto">
          <div>
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-sm shadow-lg shadow-blue-600/20">
                    {photo.photographer[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-bold truncate">@{photo.photographer.split(' ')[0]}</p>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest font-medium">Verified Artist</p>
                </div>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-black leading-[1.1] tracking-tighter mb-6 italic opacity-90">
              {photo.alt || "Cinematic Vision"}
            </h2>
            
            <div className="space-y-4 border-t border-white/5 pt-8">
              <div className="flex items-center gap-4 text-gray-500 text-[11px] md:text-xs font-mono">
                <RiExpandDiagonalLine size={18} className="text-blue-500" />
                <span>{photo.width} × {photo.height} PX</span>
              </div>
              <div className="flex items-center gap-4 text-gray-500 text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold">
                <RiInformationLine size={18} className="text-blue-500" />
                <span>Studio Grade Asset</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex gap-4">
            <button 
              onClick={() => onToggleLike(photo.id)}
              className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-black transition-all text-[10px] uppercase tracking-widest ${isLiked ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'}`}
            >
              {isLiked ? <RiHeartFill size={20}/> : <RiHeartLine size={20}/>}
              {isLiked ? 'Saved' : 'Save'}
            </button>
            <button 
              onClick={() => onDownload(photo.src.original, photo.photographer)}
              className="p-5 bg-white text-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-90"
            >
              <RiDownload2Fill size={22} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const App = () => {
  const [apiData, setApiData] = useState([]);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("Minimalist Aesthetic");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [likedImages, setLikedImages] = useState(new Set());

  const moods = ["Cyberpunk", "Zen", "Industrial", "Ethereal", "Architectural", "Brutalism"];

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const url = `https://api.pexels.com/v1/search?query=${search}&page=${page}&per_page=20`;
      const { data } = await axios(url, { headers: { Authorization: API_KEY } });
      setApiData((prev) => (page === 1 ? data.photos : [...prev, ...data.photos]));
    } catch (err) { console.error("Sync Error:", err); }
    setLoading(false);
  }, [search, page]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const toggleLike = (id) => {
    setLikedImages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const handleDownload = async (imgUrl, photographer) => {
    try {
      const response = await fetch(imgUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `VibeStudio-${photographer}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) { console.error("Download Failed:", e); }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-3xl border-b border-white/5 px-6 md:px-12 lg:px-16 py-4 md:py-6 flex items-center justify-between gap-4 md:gap-10">
        <div 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} 
          className="flex items-center gap-2.5 cursor-pointer shrink-0 group transition-transform active:scale-95"
        >
          <div className="bg-blue-600 p-2 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] group-hover:rotate-12 transition-transform duration-500">
            <RiSparklingFill size={20} />
          </div>
          <span className="font-black tracking-tighter text-[11px] md:text-xs uppercase hidden sm:block">Vibe.Studio</span>
        </div>
        
        <form 
          onSubmit={(e) => { e.preventDefault(); setPage(1); setSearch(query || "Trending"); }} 
          className="relative flex-1 max-w-4xl"
        >
          <input 
            type="text" 
            placeholder="Search high-end visual assets..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 md:py-4.5 px-12 md:px-16 text-[11px] md:text-sm focus:border-blue-500/50 outline-none transition-all focus:bg-white/10 placeholder:text-gray-600"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <RiSearchLine className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        </form>

        <button 
          onClick={() => { setPage(1); setSearch(moods[Math.floor(Math.random()*moods.length)]); }} 
          className="p-3 md:p-4.5 bg-white/5 hover:bg-white/10 rounded-xl text-blue-400 shrink-0 border border-white/5 transition-all active:scale-90"
          title="Random Vibe"
        >
          <RiMagicLine size={22} />
        </button>
      </nav>

      <main className="pt-28 md:pt-44 px-6 md:px-12 lg:px-16 pb-10 w-full max-w-[2000px] mx-auto">
        
        <header className="mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            key={search}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-blue-500 text-[9px] md:text-[11px] font-black uppercase tracking-[0.5em] mb-3">Vault / Exploration</p>
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase italic leading-none opacity-90 drop-shadow-2xl">
              {search}
            </h1>
            <div className="h-1.5 w-20 md:w-36 bg-blue-600 mt-8 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.6)]"></div>
          </motion.div>
        </header>

        <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 md:gap-8 space-y-4 md:space-y-8">
          {apiData.map((photo, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              key={photo.id + index}
              className="group relative break-inside-avoid rounded-xl overflow-hidden cursor-zoom-in border border-white/5 bg-[#0a0a0a] shadow-xl"
              onClick={() => setSelectedPhoto(photo)}
            >
              <img 
                src={photo.src.large} 
                alt={photo.alt} 
                className="w-full h-auto block transition-transform duration-[2.5s] ease-out group-hover:scale-110" 
                loading="lazy" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent opacity-0 md:group-hover:opacity-100 transition-all duration-500 p-6 md:p-8 flex flex-col justify-between">
                <div className="flex justify-end transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                   <button 
                    onClick={(e) => { e.stopPropagation(); toggleLike(photo.id); }} 
                    className={`p-3.5 rounded-full backdrop-blur-2xl border transition-all ${likedImages.has(photo.id) ? 'bg-red-500 border-red-500 shadow-lg shadow-red-500/30' : 'bg-white/10 border-white/10 hover:bg-white/20'}`}
                   >
                     {likedImages.has(photo.id) ? <RiHeartFill size={18} /> : <RiHeartLine size={18} />}
                   </button>
                </div>
                <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-blue-400 font-bold uppercase tracking-[0.2em] mb-1">Visual Artist</span>
                    <p className="text-sm font-bold text-white truncate max-w-[140px]">@{photo.photographer.split(' ')[0]}</p>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDownload(photo.src.original, photo.photographer); }} 
                    className="p-4 bg-white text-black rounded-full shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:rotate-12 active:scale-90"
                  >
                    <RiDownload2Fill size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {loading && Array(10).fill(0).map((_, i) => <SkeletonCard key={i} />)}
        </div>

        {/* --- Load More Button (Refined Size & Content) --- */}
        <div className="mt-10 flex justify-center">
          <button 
            onClick={() => setPage(p => p + 1)}
            disabled={loading}
            className="group relative flex items-center gap-3 px-10 py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-[9px] rounded-full transition-all hover:bg-blue-600 hover:text-white active:scale-95 disabled:opacity-50 shadow-xl shadow-white/5"
          >
            {loading ? (
              <RiLoader4Line size={18} className="animate-spin" />
            ) : (
              <>
                <span>Load More Discovery</span>
                <RiArrowDownLine size={16} className="group-hover:translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </main>

      <Footer />

      <AnimatePresence>
        {selectedPhoto && (
          <ImageModal 
            photo={selectedPhoto} 
            onClose={() => setSelectedPhoto(null)} 
            isLiked={likedImages.has(selectedPhoto.id)}
            onToggleLike={toggleLike}
            onDownload={handleDownload}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;