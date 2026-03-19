import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bike, X, ChevronLeft, ChevronRight, Star, DollarSign, Gauge, Settings } from 'lucide-react';

const VipAraclarMotorsiklet = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const araclar = [
    {
      id: 1,
      isim: "Yamaha Aerox 155",
      resim: "/images/motorsiklet/aerox155.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "aerox155",
      yildiz: 3
    },
    {
      id: 2,
      isim: "Honda CB650R",
      resim: "/images/motorsiklet/cb650r.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "cb650r",
      yildiz: 3
    },
    {
      id: 3,
      isim: "BMW S1000RR",
      resim: "/images/motorsiklet/godzbmws1000rr.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "godzbmws1000rr",
      yildiz: 3
    },        
    {
      id: 4,
      isim: "Kawasaki Ninja H2",
      resim: "/images/motorsiklet/godzninjah2.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "godzninjah2",
      yildiz: 3
    },
    {
      id: 5,
      isim: "Harley-Davidson Iron 883",
      resim: "/images/motorsiklet/claw.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "claw",
      yildiz: 3
    },
    {
      id: 6,
      isim: "Custom Chopper",
      resim: "/images/motorsiklet/lpchopper2.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "lpchopper2",
      yildiz: 3
    },
    {
      id: 7,
      isim: "Harley-Davidson Road Glide",
      resim: "/images/motorsiklet/rd.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1800₺",
      hiz: "250 - 280 km/h",
      motor: "rd",
      yildiz: 3
    },    
    {
      id: 8,
      isim: "Kawasaki Ninja VH2",
      resim: "/images/motorsiklet/ninjah2.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "ninjah2",
      yildiz: 3
    },
    {
      id: 9,
      isim: "RR01",
      resim: "/images/motorsiklet/rr01.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rr01",
      yildiz: 3
    },
    {
      id: 10,
      isim: "BMW S1000RR",
      resim: "/images/motorsiklet/km1000rr.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2800₺",
      hiz: "250 - 280 km/h",
      motor: "km1000rr",
      yildiz: 3
    },
    {
      id: 11,
      isim: "Kawasaki Ninja ZX-6R",
      resim: "/images/motorsiklet/kawagala.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "kawagala",
      yildiz: 3
    },
    {
      id: 12,
      isim: "Yamaha YZF-R7",
      resim: "/images/motorsiklet/yzfr7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "yzfr7",
      yildiz: 3
    },
    {
      id: 13,
      isim: "Kawasaki Z800",
      resim: "/images/motorsiklet/z8r.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "z8r",
      yildiz: 3
    },
    {
      id: 14,
      isim: "Kawasaki Ninja ZX-10R",
      resim: "/images/motorsiklet/zx10r.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "zx10r",
      yildiz: 3
    },
    {
      id: 15,
      isim: "Yamaha YZF-R6",
      resim: "/images/motorsiklet/zx6r.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "zx6r",
      yildiz: 3
    },                                            
    {
      id: 16,
      isim: "Kawasaki Ninja ZX-6R",
      resim: "/images/motorsiklet/yzfr6.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "yzfr6",
      yildiz: 3
    },
    {
      id: 17,
      isim: "2014 BMW R1200GS Adventure",
      resim: "/images/motorsiklet/2014bmw.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    }, 
    {
      id: 18,
      isim: "2003 Honda CB 1300",
      resim: "/images/motorsiklet/2003hondacb.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 20,
      isim: "2020 Triumph Rocket 3 R",
      resim: "/images/motorsiklet/2020triumph.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 21,
      isim: "2022 Benelli TRK 502 X",
      resim: "/images/motorsiklet/2022benelli.webp",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1200₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 22,
      isim: "2021 Yamaha MT09",
      resim: "/images/motorsiklet/2021yamaha.webp",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1200₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 23,
      isim: "2020 Yamaha MT10",
      resim: "/images/motorsiklet/2020yamaha.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1400₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 24,
      isim: "2021 Kawasaki Z900",
      resim: "/images/motorsiklet/2021kawasaki.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 25,
      isim: "2022 Italjet Dragster 200",
      resim: "/images/motorsiklet/2022italjet.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 26,
      isim: "2023 Honda ADV 150",
      resim: "/images/motorsiklet/2023hondaavd.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 27,
      isim: "2023 Honda Africa Twin",
      resim: "/images/motorsiklet/2023africa.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 28,
      isim: "2023 Honda CB500F",
      resim: "/images/motorsiklet/2023honda.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 29,
      isim: "2025 Honda CB1000",
      resim: "/images/motorsiklet/2025honda.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 30,
      isim: "2025 Yamaha Tmax560",
      resim: "/images/motorsiklet/2025amaha.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 31,
      isim: "2025 Honda X-ADV 750",
      resim: "/images/motorsiklet/honda.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 32,
      isim: "Bimota Tesi H2",
      resim: "/images/motorsiklet/bimotatesi.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 33,
      isim: "Cyberpunk 2077 Nazare",
      resim: "/images/motorsiklet/cyberpunk2077.webp",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 34,
      isim: "Honda New PCX160",
      resim: "/images/motorsiklet/hondanew.jpg",  
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 35,
      isim: "Kawasaki Ninja ZX10R KRT",
      resim: "/images/motorsiklet/kawasakininja.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1200₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 36,
      isim: "Kawasaki ZX-R 750 1989",
      resim: "/images/motorsiklet/kawasaki.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 37,
      isim: "Nagasaki Shinobi R",
      resim: "/images/motorsiklet/nagasakishinobi.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 38,
      isim: "Pegassi Bati 701",
      resim: "/images/motorsiklet/royal.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 39,
      isim: "Royal Enfield Bullet Standard 350",
      resim: "/images/motorsiklet/pegassbati.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 40,
      isim: "Shinobi Drag",
      resim: "/images/motorsiklet/shinobidrag.jpg",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2400₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
    },  
    {
      id: 41,
      isim: "Yamaha R1 2007",
      resim: "/images/motorsiklet/yamahar1.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2600₺",
      hiz: "250 - 280 km/h",
      motor: "...",
      yildiz: 3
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
          <div className="max-w-5xl w-full bg-gradient-to-br from-gray-900 to-black border border-orange-500/30 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[50vh]"><img src={selectedImage.resim} alt={selectedImage.isim} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" /></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4"><h2 className="text-3xl font-bold text-white">{selectedImage.isim}</h2><div className="flex items-center gap-1">{[...Array(selectedImage.yildiz)].map((_, i) => (<Star key={i} className="w-5 h-5 text-orange-400 fill-current" />))}</div></div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedImage.aciklama}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 text-center"><Gauge className="w-6 h-6 text-orange-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Max Hız</p><p className="text-white font-bold text-lg">{selectedImage.hiz}</p></div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 text-center"><Settings className="w-6 h-6 text-orange-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Motor Kodu</p><p className="text-white font-bold text-lg">{selectedImage.motor}</p></div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 text-center"><DollarSign className="w-6 h-6 text-orange-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Fiyat</p><p className="text-white font-bold text-lg">{selectedImage.fiyat}</p></div>
              </div>
              <div className="text-center text-gray-500 text-sm">{currentIndex + 1} / {araclar.length}</div>
            </div>
          </div>
        </div>
      )}
      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.15),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/araclar" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 rounded-xl text-orange-400 font-medium transition-all duration-300"><ArrowLeft className="w-4 h-4" /><span>Araç Kategorilerine Dön</span></Link>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-2xl shadow-orange-500/40"><Bike className="w-10 h-10 text-white" /></div>
            <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">MOTOSİKLETLER</span></h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">Özel motosiklet koleksiyonu - Fotoğraflara tıklayarak detayları görün</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {araclar.map((arac, index) => (
              <div key={arac.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 hover:scale-[1.02]">
                <div className="relative h-48 overflow-hidden"><img src={arac.resim} alt={arac.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-3 left-3 right-3"><h3 className="text-white font-bold text-lg truncate">{arac.isim}</h3><div className="flex items-center justify-between"><span className="text-orange-400 font-semibold">{arac.fiyat}</span><div className="flex items-center gap-1">{[...Array(arac.yildiz)].map((_, i) => (<Star key={i} className="w-3 h-3 text-orange-400 fill-current" />))}</div></div></div></div>
                <div className="p-4"><p className="text-gray-400 text-sm line-clamp-2">{arac.aciklama}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclarMotorsiklet;
