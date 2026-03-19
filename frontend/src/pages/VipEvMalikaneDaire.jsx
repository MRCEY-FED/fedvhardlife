import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building, X, ChevronLeft, ChevronRight, Star, DollarSign, Maximize, MapPin, Bed, Bath, Car, Wifi, Shield, Eye, Heart, Share2, Images } from 'lucide-react';

const VipEvMalikaneDaire = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const mulkler = [
    {
      id: 1,
      isim: "Mirror Park Christmas Daire",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Kompakt ve modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "2000₺",
      metrekare: "120 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Mirror Park",
      yildiz: 4,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik"]
    },
    {
      id: 2,
      isim: "Mirror Park Müstakil Daire 6 Adet",
      resimler: [
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Kompakt ve modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "1000₺",
      metrekare: "65 m²",
      oda: "1+1",
      banyo: 1,
      garaj: 1,
      konum: "Mirror Park",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Balkon"]
    },
    {
      id: 3,
      isim: "Richman Glen Blv. Dublex Daire",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Kompakt ve modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "2000₺",
      metrekare: "125 m²",
      oda: "1+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Balkon", "Manzara"]
    },
    {
      id: 4,
      isim: "Richman Glen Blv. Müstakil Daire",
      resimler: [
        "/images/evler/house1.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Kompakt ve modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "1000₺",
      metrekare: "130 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Balkon", "Manzara", "Otopark"]
    },
    {
      id: 5,
      isim: "Vespucci Cannals Dublex Daire",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "İki katlı dublex modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "1000₺",
      metrekare: "160 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Vespucci",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Teras", "Manzara", "Otopark"]
    },
    {
      id: 6,
      isim: "Vinewood Hills Dublex Daire",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "İki katlı dublex modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "2000₺",
      metrekare: "110 m²",
      oda: "2+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Bahçe", "Barbekü"]
    },
    {
      id: 7,
      isim: "Vinewood Hills Dublex Daire",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "İki katlı dublex modern ekonomik daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "2500₺",
      metrekare: "160 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 4,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Teras", "360° Manzara"]
    },
    {
      id: 8,
      isim: "Mount Gorda Dublex Daire",
      resimler: [
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "İki katlı dublex modern bahçeli daire. Orta gelirli insanlar için ideal, stratejik konumda hayallerinizi süsleyecek bir daire.",
      fiyat: "1500₺",
      metrekare: "120 m²",
      oda: "2+1",
      banyo: 1,
      garaj: 0,
      konum: "Paleto Bay",
      yildiz: 3,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Klima", "İnternet", "Güvenlik", "Teras", "360° Manzara"]
    }
  ];

  const etiketRenkleri = {
    "Ekonomik": "from-green-500 to-emerald-600",
    "Popüler": "from-orange-500 to-amber-600",
    "Öne Çıkan": "from-blue-500 to-cyan-600",
    "Aile İçin": "from-pink-500 to-rose-600",
    "Premium": "from-purple-500 to-violet-600",
    "Bahçeli": "from-green-600 to-teal-600",
    "Sezonluk Ödeme": "from-indigo-500 to-blue-600",
    "VIP": "from-yellow-500 to-orange-600"
  };

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedItem(mulkler[index]);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setCurrentImageIndex(0);
  };

  const nextItem = () => {
    const newIndex = (currentIndex + 1) % mulkler.length;
    setCurrentIndex(newIndex);
    setSelectedItem(mulkler[newIndex]);
    setCurrentImageIndex(0);
  };

  const prevItem = () => {
    const newIndex = (currentIndex - 1 + mulkler.length) % mulkler.length;
    setCurrentIndex(newIndex);
    setSelectedItem(mulkler[newIndex]);
    setCurrentImageIndex(0);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (selectedItem) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedItem.resimler.length);
    }
  };

  const prevImage = (e) => {
    e.stopPropagation();
    if (selectedItem) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedItem.resimler.length) % selectedItem.resimler.length);
    }
  };

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      {/* Modern Modal with Image Gallery */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl" onClick={closeModal}>
          {/* Close Button */}
          <button onClick={closeModal} className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <X className="w-6 h-6" />
          </button>
          
          {/* Navigation Arrows for Items */}
          <button onClick={(e) => { e.stopPropagation(); prevItem(); }} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <ChevronLeft className="w-7 h-7" />
          </button>
          
          <button onClick={(e) => { e.stopPropagation(); nextItem(); }} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <ChevronRight className="w-7 h-7" />
          </button>

          {/* Modal Content */}
          <div className="max-w-6xl w-full max-h-[95vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-950/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            
            {/* Image Gallery Section */}
            <div className="relative">
              {/* Main Image */}
              <div className="relative h-[45vh] md:h-[55vh] overflow-hidden rounded-t-3xl">
                <img 
                  src={selectedItem.resimler[currentImageIndex]} 
                  alt={`${selectedItem.isim} - Resim ${currentImageIndex + 1}`} 
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                
                {/* Image Navigation */}
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Image Counter */}
                <div className="absolute top-4 left-4 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full flex items-center gap-2">
                  <Images className="w-4 h-4 text-white" />
                  <span className="text-white font-medium">{currentImageIndex + 1} / {selectedItem.resimler.length}</span>
                </div>

                {/* Tag Badge */}
                <div className={`absolute top-4 right-16 px-4 py-2 bg-gradient-to-r ${etiketRenkleri[selectedItem.etiket]} rounded-full`}>
                  <span className="text-white font-bold text-sm">{selectedItem.etiket}</span>
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl md:text-4xl font-black text-white">{selectedItem.isim}</h2>
                    <div className="flex items-center gap-1">
                      {[...Array(selectedItem.yildiz)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedItem.konum}</span>
                  </div>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-2 p-4 overflow-x-auto bg-black/40">
                {selectedItem.resimler.map((resim, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                    className={`flex-shrink-0 w-20 h-16 md:w-28 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      currentImageIndex === idx 
                        ? 'border-blue-500 scale-105 shadow-lg shadow-blue-500/30' 
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={resim} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div className="p-6 md:p-8">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{selectedItem.aciklama}</p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Building className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Fiyat</p>
                  <p className="text-white font-bold text-lg">{selectedItem.fiyat}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Maximize className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Alan</p>
                  <p className="text-white font-bold text-lg">{selectedItem.metrekare}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Bed className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Oda</p>
                  <p className="text-white font-bold text-lg">{selectedItem.oda}</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Bath className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Banyo</p>
                  <p className="text-white font-bold text-lg">{selectedItem.banyo}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Car className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Garaj</p>
                  <p className="text-white font-bold text-lg">{selectedItem.garaj}</p>
                </div>
                <div className="bg-gradient-to-br from-rose-500/20 to-rose-600/10 border border-rose-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <MapPin className="w-6 h-6 text-rose-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Konum</p>
                  <p className="text-white font-bold text-sm">{selectedItem.konum}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-3">Özellikler</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ozellikler.map((ozellik, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm flex items-center gap-2">
                      {ozellik === "Klima" && <Wifi className="w-4 h-4" />}
                      {ozellik === "Güvenlik" && <Shield className="w-4 h-4" />}
                      {ozellik === "7/24 Güvenlik" && <Shield className="w-4 h-4" />}
                      {ozellik}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://discord.gg/fedvsocial" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-blue-500/30"
                >
                  <span>Satın Al</span>
                </a>
                <button 
                  onClick={(e) => toggleFavorite(selectedItem.id, e)}
                  className={`px-6 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 ${
                    favorites.includes(selectedItem.id)
                      ? 'bg-red-500/20 border border-red-500/50 text-red-400'
                      : 'bg-white/5 border border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(selectedItem.id) ? 'fill-current' : ''}`} />
                  <span className="hidden sm:inline">Favorilere Ekle</span>
                </button>
              </div>
              
              <p className="text-center text-gray-500 text-sm mt-4">Satın almak için Discord sunucumuza yönlendirileceksiniz</p>
              
              {/* Item Counter */}
              <div className="text-center text-gray-600 text-sm mt-2">
                {currentIndex + 1} / {mulkler.length} Mülk
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 via-gray-900/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.2),transparent_60%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/evmalikane" className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-xl text-blue-400 font-medium transition-all duration-300 backdrop-blur-sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Ev & Malikane Kategorilerine Dön</span>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl shadow-2xl shadow-blue-500/40 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Building className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                EKONOMİK DAİRELER
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-6">
              Ekonomik daireler - Her ilana tıklayarak galeriyi görüntüleyin
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-5 py-2.5 bg-blue-500/10 border border-blue-500/30 rounded-full backdrop-blur-sm">
                <span className="text-blue-400 font-semibold">{mulkler.length} Mülk</span>
              </div>
              <div className="px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Images className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 font-semibold">Çoklu Resim</span>
              </div>
            </div>
          </div>

          {/* Property Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mulkler.map((mulk, index) => (
              <div 
                key={mulk.id} 
                onClick={() => openModal(index)}
                className="group cursor-pointer bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.03] hover:border-blue-500/30"
              >
                {/* Card Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={mulk.resimler[0]} 
                    alt={mulk.isim} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                  
                  {/* Tag Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r ${etiketRenkleri[mulk.etiket]} rounded-full shadow-lg`}>
                    <span className="text-white font-bold text-xs">{mulk.etiket}</span>
                  </div>

                  {/* Image Count Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full flex items-center gap-1.5">
                    <Images className="w-3.5 h-3.5 text-white" />
                    <span className="text-white font-medium text-xs">{mulk.resimler.length}</span>
                  </div>

                  {/* Favorite Button */}
                  <button 
                    onClick={(e) => toggleFavorite(mulk.id, e)}
                    className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      favorites.includes(mulk.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-black/50 text-white hover:bg-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${favorites.includes(mulk.id) ? 'fill-current' : ''}`} />
                  </button>

                  {/* Price Tag */}
                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-xl">
                      <Building className="w-4 h-4 text-blue-400" />
                      <span className="text-white font-bold">{mulk.fiyat}</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold text-lg group-hover:text-blue-400 transition-colors">{mulk.isim}</h3>
                    <div className="flex items-center gap-0.5">
                      {[...Array(mulk.yildiz)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{mulk.aciklama}</p>
                  
                  {/* Quick Stats */}
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Maximize className="w-4 h-4 text-blue-400" />
                      <span>{mulk.metrekare}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Bed className="w-4 h-4 text-blue-400" />
                      <span>{mulk.oda}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <MapPin className="w-4 h-4 text-blue-400" />
                      <span className="truncate">{mulk.konum}</span>
                    </div>
                  </div>

                  {/* View Gallery Button */}
                  <div className="mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl text-blue-400 font-medium group-hover:from-blue-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-300">
                    <Eye className="w-4 h-4" />
                    <span>Galeriyi Görüntüle</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipEvMalikaneDaire;
