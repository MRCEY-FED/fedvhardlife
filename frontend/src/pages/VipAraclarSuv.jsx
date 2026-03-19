import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mountain, X, ChevronLeft, ChevronRight, Star, DollarSign, Gauge, Settings } from 'lucide-react';

const VipAraclarSuv = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const araclar = [
    {
      id: 1,
      isim: "Range Rover Sport SVR",
      resim: "/images/sclassarac/autobio.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "autobio",
      yildiz: 5
    },
    {
      id: 2,
      isim: "Lamborghini Revuelto",
      resim: "/images/sclassarac/amrevu23mg.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6500₺",
      hiz: "250 - 280 km/h",
      motor: "amrevu23mg",
      yildiz: 5
    },
    {
      id: 3,
      isim: "Toyota Supra (A90)",
      resim: "/images/sclassarac/a90sh.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "a90sh",
      yildiz: 5
    },
    {
      id: 4,
      isim: "BMW M8 Competition",
      resim: "/images/sclassarac/bmw8mm.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "bmw8mm",
      yildiz: 5
    },
    {
      id: 5,
      isim: "Ferrari 488 Pista",
      resim: "/images/sclassarac/488animated.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "488animated",
      yildiz: 5
    },
    {
      id: 6,
      isim: "Mercedes-AMG A45",
      resim: "/images/sclassarac/a45.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "a45",
      yildiz: 5
    },
    {
      id: 7,
      isim: "BMW M3 E36",
      resim: "/images/sclassarac/ckm3e36.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "ckm3e36",
      yildiz: 5
    },
    {
      id: 8,
      isim: "Toyota Crown",
      resim: "/images/sclassarac/crownbp.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "crownbp",
      yildiz: 5
    },                            
    {
      id: 9,
      isim: "Lamborghini Huracán",
      resim: "/images/sclassarac/choilambo.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "7000₺",
      hiz: "250 - 280 km/h",
      motor: "choilambo",
      yildiz: 5
    },
    {
      id: 10,
      isim: "Bugatti Chiron Super Sport",
      resim: "/images/sclassarac/chironsuper.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "chironsuper",
      yildiz: 5
    },    
    {
      id: 11,
      isim: "Chevrolet Corvette C8",
      resim: "/images/sclassarac/c8p1.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "c8p1",
      yildiz: 5
    },    
    {
      id: 12,
      isim: "W Motors Lykan Hypersport",
      resim: "/images/sclassarac/bmwvision.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "bmwvision",
      yildiz: 5
    },    
    {
      id: 13,
      isim: "Mazda CX-30",
      resim: "/images/sclassarac/cx30wz.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6500₺",
      hiz: "250 - 280 km/h",
      motor: "cx30wz",
      yildiz: 5
    },    
    {
      id: 14,
      isim: "Mercedes-Benz G-Class",
      resim: "/images/sclassarac/DL_G900.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "DL_G900",
      yildiz: 5
    },    
    {
      id: 15,
      isim: "Cadillac Escalade",
      resim: "/images/sclassarac/escaladeprime.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "escaladeprime",
      yildiz: 5
    },    
    {
      id: 16,
      isim: "Lamborghini Aventador Ultimae",
      resim: "/images/sclassarac/gcmlanboultimae.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "7000₺",
      hiz: "250 - 280 km/h",
      motor: "gcmlanboultimae",
      yildiz: 5
    },    
    {
      id: 17,
      isim: "Nissan Skyline GT-R R34",
      resim: "/images/sclassarac/gtz34be.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6700₺",
      hiz: "250 - 280 km/h",
      motor: "gtz34be",
      yildiz: 5
    },    
    {
      id: 18,
      isim: "Koenigsegg One:1",
      resim: "/images/sclassarac/gxone.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "gxone",
      yildiz: 5
    },    
    {
      id: 19,
      isim: "Lamborghini Huracán 2",
      resim: "/images/sclassarac/huracanpriorbeast.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "7000₺",
      hiz: "250 - 280 km/h",
      motor: "huracanpriorbeast",
      yildiz: 5
    },    
    {
      id: 20,
      isim: "Audi RS7",
      resim: "/images/sclassarac/ikx3abt20.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "ikx3abt20",
      yildiz: 5
    },    
    {
      id: 21,
      isim: "Koenigsegg Jesko",
      resim: "/images/sclassarac/jesko.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "jesko",
      yildiz: 5
    },    
    {
      id: 22,
      isim: "Jeep Grand Cherokee Trackhawk",
      resim: "/images/sclassarac/killerhwak.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "killerhwak",
      yildiz: 5
    },    
    {
      id: 23,
      isim: "BMW M3 G80",
      resim: "/images/sclassarac/m3g80mp.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "m3g80mp",
      yildiz: 5
    },    
    {
      id: 24,
      isim: "BMW i8",
      resim: "/images/sclassarac/mi8.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "mi8",
      yildiz: 5
    },    
    {
      id: 25,
      isim: "Toyota Supra Mk4",
      resim: "/images/sclassarac/mk4hycade.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "mk4hycade",
      yildiz: 5
    },    
    {
      id: 26,
      isim: "Nissan GT-R R35 Nismo",
      resim: "/images/sclassarac/nismo20.webp",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6500₺",
      hiz: "250 - 280 km/h",
      motor: "nismo20",
      yildiz: 5
    },    
    {
      id: 27,
      isim: "Bugatti Chiron",
      resim: "/images/sclassarac/nitro11.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "nitro11",
      yildiz: 5
    },    
    {
      id: 28,
      isim: "Nissan Skyline GT-R R34",
      resim: "/images/sclassarac/r34h.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "r34h",
      yildiz: 5
    },    
    {
      id: 29,
      isim: "BMW M3 E36",
      resim: "/images/sclassarac/rmodm3joker.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodm3joker",
      yildiz: 5
    },    
    {
      id: 30,
      isim: "BMW M4 F82",
      resim: "/images/sclassarac/rmodm4unikat.webp",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6500₺",
      hiz: "250 - 280 km/h",
      motor: "rmodm4unikat",
      yildiz: 5
    },    
    {
      id: 31,
      isim: "Brabus Rocket 900",
      resim: "/images/sclassarac/rocket.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "rocket",
      yildiz: 5
    },    
    {
      id: 32,
      isim: "Rolls-Royce Ghost",
      resim: "/images/sclassarac/rrghostbyv.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "rrghostbyv",
      yildiz: 5
    },    
    {
      id: 33,
      isim: "Audi RS7",
      resim: "/images/sclassarac/rs7beast.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "rs7beast",
      yildiz: 5
    },    
    {
      id: 34,
      isim: "Lamborghini Sián",
      resim: "/images/sclassarac/sian.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "7000₺",
      hiz: "250 - 280 km/h",
      motor: "sian",
      yildiz: 5
    },    
    {
      id: 35,
      isim: "W Motors Fenyr Supersport",
      resim: "/images/sclassarac/wmfenyr.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "wmfenyr",
      yildiz: 5
    },    
    {
      id: 36,
      isim: "Lamborghini Centenario",
      resim: "/images/sclassarac/zentenario.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6600₺",
      hiz: "250 - 280 km/h",
      motor: "zentenario",
      yildiz: 5
    },    
    {
      id: 37,
      isim: "Brabus Rocket ZM900",
      resim: "/images/sclassarac/zm_rocket900.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "6000₺",
      hiz: "250 - 280 km/h",
      motor: "zm_rocket900",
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
          <div className="max-w-5xl w-full bg-gradient-to-br from-gray-900 to-black border border-green-500/30 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[50vh]"><img src={selectedImage.resim} alt={selectedImage.isim} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" /></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4"><h2 className="text-3xl font-bold text-white">{selectedImage.isim}</h2><div className="flex items-center gap-1">{[...Array(selectedImage.yildiz)].map((_, i) => (<Star key={i} className="w-5 h-5 text-green-400 fill-current" />))}</div></div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedImage.aciklama}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center"><Gauge className="w-6 h-6 text-green-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Max Hız</p><p className="text-white font-bold text-lg">{selectedImage.hiz}</p></div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center"><Settings className="w-6 h-6 text-green-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Motor Kodu</p><p className="text-white font-bold text-lg">{selectedImage.motor}</p></div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center"><DollarSign className="w-6 h-6 text-green-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Fiyat</p><p className="text-white font-bold text-lg">{selectedImage.fiyat}</p></div>
              </div>
              <div className="text-center text-gray-500 text-sm">{currentIndex + 1} / {araclar.length}</div>
            </div>
          </div>
        </div>
      )}
      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.15),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/araclar" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 rounded-xl text-green-400 font-medium transition-all duration-300"><ArrowLeft className="w-4 h-4" /><span>Araç Kategorilerine Dön</span></Link>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-2xl shadow-green-500/40"><Mountain className="w-10 h-10 text-white" /></div>
            <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 bg-clip-text text-transparent">S CLASS ARAÇLAR</span></h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">Lüks neonlu araç koleksiyonu - Fotoğraflara tıklayarak detayları görün</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {araclar.map((arac, index) => (
              <div key={arac.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-[1.02]">
                <div className="relative h-48 overflow-hidden"><img src={arac.resim} alt={arac.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-3 left-3 right-3"><h3 className="text-white font-bold text-lg truncate">{arac.isim}</h3><div className="flex items-center justify-between"><span className="text-green-400 font-semibold">{arac.fiyat}</span><div className="flex items-center gap-1">{[...Array(arac.yildiz)].map((_, i) => (<Star key={i} className="w-3 h-3 text-green-400 fill-current" />))}</div></div></div></div>
                <div className="p-4"><p className="text-gray-400 text-sm line-clamp-2">{arac.aciklama}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclarSuv;
