import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Rocket, X, ChevronLeft, ChevronRight, Star, DollarSign, Gauge, Settings } from 'lucide-react';

const VipAraclarSuper = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const araclar = [
    {
      id: 1,
      isim: "Amels 200",
      resim: "/images/tekneclass/amels.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "amels",
      yildiz: 5
    }, 
    {
      id: 2,
      isim: "2018 Aeroboat SV12",
      resim: "/images/tekneclass/aroboat.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "aroboat",
      yildiz: 5
    }, 
    {
      id: 3,
      isim: "2011 Yamaha FX HO",
      resim: "/images/tekneclass/yamahafx.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "yamahafx",
      yildiz: 5
    }, 
    {
      id: 4,
      isim: "2GO Vessel",
      resim: "/images/tekneclass/vessel.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "vessel",
      yildiz: 5
    }, 
    {
      id: 5,
      isim: "Explorer Yacht",
      resim: "/images/tekneclass/yacht.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "yacht",
      yildiz: 5
    }, 
    {
      id: 6,
      isim: "Avisa",
      resim: "/images/tekneclass/avisa.webp",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "avisa",
      yildiz: 5
    }, 
    {
      id: 7,
      isim: "Blade Runner 35",
      resim: "/images/tekneclass/runner.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "runner",
      yildiz: 5
    },                           
    {
      id: 8,
      isim: "Bugatti niniette",
      resim: "/images/tekneclass/niniette.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "niniette",
      yildiz: 5
    }, 
    {
      id: 9,
      isim: "Frauscher 2016",
      resim: "/images/tekneclass/frauscher.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "frauscher",
      yildiz: 5
    }, 
    {
      id: 10,
      isim: "Lamborghini Tecnomar 63",
      resim: "/images/tekneclass/tecnomar.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "tecnomar",
      yildiz: 5
    },  
    {
      id: 11,
      isim: "M31 Widebody 2018",
      resim: "/images/tekneclass/widebody.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "widebody",
      yildiz: 5
    }, 
    {
      id: 12,
      isim: "Sea Ray 510 Fly",
      resim: "/images/tekneclass/510fly.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "510fly",
      yildiz: 5
    },
    {
      id: 13,
      isim: "Sea Ray 650 fly",
      resim: "/images/tekneclass/610fly.jpg",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "610fly",
      yildiz: 5
    }, 
    {
      id: 14,
      isim: "Submersible",
      resim: "/images/tekneclass/submersible.webp",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "submersible",
      yildiz: 5
    }, 
    {
      id: 15,
      isim: "Toro",
      resim: "/images/tekneclass/toro.webp",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "toro",
      yildiz: 5
    }                                
  ];

  const openModal = (index) => { setCurrentIndex(index); setSelectedImage(araclar[index]); };
  const closeModal = () => setSelectedImage(null);
  const nextImage = () => { const i = (currentIndex + 1) % araclar.length; setCurrentIndex(i); setSelectedImage(araclar[i]); };
  const prevImage = () => { const i = (currentIndex - 1 + araclar.length) % araclar.length; setCurrentIndex(i); setSelectedImage(araclar[i]); };

  return (
    <div className="min-h-screen bg-black">
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={closeModal}>
          <button onClick={closeModal} className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><X className="w-6 h-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronRight className="w-6 h-6" /></button>
          <div className="max-w-5xl w-full bg-gradient-to-br from-gray-900 to-black border border-blue-500/30 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[50vh]"><img src={selectedImage.resim} alt={selectedImage.isim} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" /></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4"><h2 className="text-3xl font-bold text-white">{selectedImage.isim}</h2><div className="flex items-center gap-1">{[...Array(selectedImage.yildiz)].map((_, i) => (<Star key={i} className="w-5 h-5 text-blue-400 fill-current" />))}</div></div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedImage.aciklama}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center"><Gauge className="w-6 h-6 text-blue-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Max Hız</p><p className="text-white font-bold text-lg">{selectedImage.hiz}</p></div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center"><Settings className="w-6 h-6 text-blue-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Motor Kodu</p><p className="text-white font-bold text-lg">{selectedImage.motor}</p></div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center"><DollarSign className="w-6 h-6 text-blue-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Fiyat</p><p className="text-white font-bold text-lg">{selectedImage.fiyat}</p></div>
              </div>
              <div className="text-center text-gray-500 text-sm">{currentIndex + 1} / {araclar.length}</div>
            </div>
          </div>
        </div>
      )}
      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/araclar" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-400 font-medium transition-all duration-300"><ArrowLeft className="w-4 h-4" /><span>Araç Kategorilerine Dön</span></Link>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-2xl shadow-blue-500/40"><Rocket className="w-10 h-10 text-white" /></div>
            <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">YAT - TEKNE ARAÇLARI</span></h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">En hızlı yat - tekne koleksiyonu - Fotoğraflara tıklayarak detayları görün</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {araclar.map((arac, index) => (
              <div key={arac.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02]">
                <div className="relative h-48 overflow-hidden"><img src={arac.resim} alt={arac.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-3 left-3 right-3"><h3 className="text-white font-bold text-lg truncate">{arac.isim}</h3><div className="flex items-center justify-between"><span className="text-blue-400 font-semibold">{arac.fiyat}</span><div className="flex items-center gap-1">{[...Array(arac.yildiz)].map((_, i) => (<Star key={i} className="w-3 h-3 text-blue-400 fill-current" />))}</div></div></div></div>
                <div className="p-4"><p className="text-gray-400 text-sm line-clamp-2">{arac.aciklama}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclarSuper;
