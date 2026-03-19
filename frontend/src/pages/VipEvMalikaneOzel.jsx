import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Warehouse, X, ChevronLeft, ChevronRight, Star, DollarSign, Maximize, MapPin, Bed, Bath, Car, Shield, Eye, Heart, Images, Mountain, Gem, Anchor } from 'lucide-react';

const VipEvMalikaneOzel = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const mulkler = [
    {
      id: 1,
      isim: "Özel Ada",
      resimler: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"
      ],
      aciklama: "Tam donanımlı özel ada. Lüks villa, özel iskele, helikopter pisti ve tropik bahçeler. Mutlak gizlilik.",
      fiyat: "25.000.000$",
      metrekare: "2000 m²",
      oda: "10+3",
      banyo: 8,
      garaj: 0,
      konum: "Cayo Perico",
      yildiz: 5,
      etiket: "Ada",
      ozellikler: ["Özel Ada", "Helikopter Pisti", "Özel İskele", "Tropik Bahçe", "Tam Gizlilik", "Personel"]
    },
    {
      id: 2,
      isim: "Tarihi Kale",
      resimler: [
        "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
      ],
      aciklama: "Restore edilmiş tarihi kale. Taş duvarlar, gözetleme kuleleri, hendek ve gizli geçitler.",
      fiyat: "18.000.000$",
      metrekare: "3000 m²",
      oda: "20+5",
      banyo: 12,
      garaj: 5,
      konum: "Paleto Bay",
      yildiz: 5,
      etiket: "Kale",
      ozellikler: ["Tarihi Yapı", "Gözetleme Kuleleri", "Gizli Geçitler", "Hendek", "Şarap Mahzeni"]
    },
    {
      id: 3,
      isim: "Dağ Evi Lodge",
      resimler: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
      ],
      aciklama: "Dağ zirvesinde izole lüks lodge. Doğal taş, ahşap detaylar, şömine ve kayak erişimi.",
      fiyat: "8.000.000$",
      metrekare: "500 m²",
      oda: "6+2",
      banyo: 5,
      garaj: 3,
      konum: "Mount Chiliad",
      yildiz: 5,
      etiket: "Dağ",
      ozellikler: ["Dağ Manzarası", "Kayak Erişimi", "Şömine", "Doğal Taş", "Ahşap Detaylar"]
    },
    {
      id: 4,
      isim: "Yer Altı Sığınağı",
      resimler: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
        "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200"
      ],
      aciklama: "Lüks yer altı sığınağı. Nükleer koruma, bağımsız enerji sistemi ve 1 yıllık gıda stoklama.",
      fiyat: "15.000.000$",
      metrekare: "800 m²",
      oda: "8+2",
      banyo: 6,
      garaj: 2,
      konum: "Sandy Shores",
      yildiz: 5,
      etiket: "Sığınak",
      ozellikler: ["Nükleer Koruma", "Bağımsız Enerji", "Gıda Stoklama", "Hava Filtresi", "Güvenli Oda"]
    }
  ];

  const etiketRenkleri = {
    "Ada": "from-cyan-500 to-blue-600",
    "Kale": "from-amber-500 to-orange-600",
    "Dağ": "from-emerald-500 to-green-600",
    "Sığınak": "from-red-500 to-rose-600"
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
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black">
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl" onClick={closeModal}>
          <button onClick={closeModal} className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <X className="w-6 h-6" />
          </button>
          
          <button onClick={(e) => { e.stopPropagation(); prevItem(); }} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <ChevronLeft className="w-7 h-7" />
          </button>
          
          <button onClick={(e) => { e.stopPropagation(); nextItem(); }} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20">
            <ChevronRight className="w-7 h-7" />
          </button>

          <div className="max-w-6xl w-full max-h-[95vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-950/95 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <div className="relative h-[45vh] md:h-[55vh] overflow-hidden rounded-t-3xl">
                <img src={selectedItem.resimler[currentImageIndex]} alt={`${selectedItem.isim} - Resim ${currentImageIndex + 1}`} className="w-full h-full object-cover transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute top-4 left-4 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full flex items-center gap-2">
                  <Images className="w-4 h-4 text-white" />
                  <span className="text-white font-medium">{currentImageIndex + 1} / {selectedItem.resimler.length}</span>
                </div>

                <div className={`absolute top-4 right-16 px-4 py-2 bg-gradient-to-r ${etiketRenkleri[selectedItem.etiket]} rounded-full`}>
                  <span className="text-white font-bold text-sm">{selectedItem.etiket}</span>
                </div>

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

              <div className="flex gap-2 p-4 overflow-x-auto bg-black/40">
                {selectedItem.resimler.map((resim, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                    className={`flex-shrink-0 w-20 h-16 md:w-28 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      currentImageIndex === idx 
                        ? 'border-rose-500 scale-105 shadow-lg shadow-rose-500/30' 
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={resim} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">{selectedItem.aciklama}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
                <div className="bg-gradient-to-br from-rose-500/20 to-rose-600/10 border border-rose-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <DollarSign className="w-6 h-6 text-rose-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Fiyat</p>
                  <p className="text-white font-bold text-lg">{selectedItem.fiyat}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Maximize className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Alan</p>
                  <p className="text-white font-bold text-lg">{selectedItem.metrekare}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Bed className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Oda</p>
                  <p className="text-white font-bold text-lg">{selectedItem.oda}</p>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Bath className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Banyo</p>
                  <p className="text-white font-bold text-lg">{selectedItem.banyo}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Car className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Garaj</p>
                  <p className="text-white font-bold text-lg">{selectedItem.garaj}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <MapPin className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Konum</p>
                  <p className="text-white font-bold text-sm">{selectedItem.konum}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-3">Özellikler</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ozellikler.map((ozellik, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm flex items-center gap-2">
                      {ozellik.includes("Ada") && <Anchor className="w-4 h-4" />}
                      {ozellik.includes("Dağ") && <Mountain className="w-4 h-4" />}
                      {ozellik.includes("Lüks") && <Gem className="w-4 h-4" />}
                      {ozellik.includes("Güvenlik") && <Shield className="w-4 h-4" />}
                      {ozellik}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://discord.gg/fedvsocial" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-rose-500/30">
                  <span>Satın Al</span>
                </a>
                <button onClick={(e) => toggleFavorite(selectedItem.id, e)} className={`px-6 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 ${favorites.includes(selectedItem.id) ? 'bg-red-500/20 border border-red-500/50 text-red-400' : 'bg-white/5 border border-white/20 text-white hover:bg-white/10'}`}>
                  <Heart className={`w-5 h-5 ${favorites.includes(selectedItem.id) ? 'fill-current' : ''}`} />
                  <span className="hidden sm:inline">Favorilere Ekle</span>
                </button>
              </div>
              
              <p className="text-center text-gray-500 text-sm mt-4">Satın almak için Discord sunucumuza yönlendirileceksiniz</p>
              <div className="text-center text-gray-600 text-sm mt-2">{currentIndex + 1} / {mulkler.length} Mülk</div>
            </div>
          </div>
        </div>
      )}

      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-900/30 via-gray-900/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.2),transparent_60%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/evmalikane" className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-xl text-rose-400 font-medium transition-all duration-300 backdrop-blur-sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Ev & Malikane Kategorilerine Dön</span>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-rose-500 to-red-500 rounded-3xl shadow-2xl shadow-rose-500/40 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Warehouse className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-rose-400 via-red-400 to-rose-400 bg-clip-text text-transparent">
                ÖZEL MÜLKLER
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-6">
              Ada, kale ve özel mülkler - Her ilana tıklayarak galeriyi görüntüleyin
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-5 py-2.5 bg-rose-500/10 border border-rose-500/30 rounded-full backdrop-blur-sm">
                <span className="text-rose-400 font-semibold">{mulkler.length} Mülk</span>
              </div>
              <div className="px-5 py-2.5 bg-red-500/10 border border-red-500/30 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Images className="w-4 h-4 text-red-400" />
                <span className="text-red-400 font-semibold">Çoklu Resim</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mulkler.map((mulk, index) => (
              <div key={mulk.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-rose-500/20 transition-all duration-500 hover:scale-[1.02] hover:border-rose-500/30">
                <div className="relative h-64 overflow-hidden">
                  <img src={mulk.resimler[0]} alt={mulk.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                  
                  <div className={`absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r ${etiketRenkleri[mulk.etiket]} rounded-full shadow-lg`}>
                    <span className="text-white font-bold text-xs">{mulk.etiket}</span>
                  </div>

                  <div className="absolute top-3 right-3 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full flex items-center gap-1.5">
                    <Images className="w-3.5 h-3.5 text-white" />
                    <span className="text-white font-medium text-xs">{mulk.resimler.length}</span>
                  </div>

                  <button onClick={(e) => toggleFavorite(mulk.id, e)} className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${favorites.includes(mulk.id) ? 'bg-red-500 text-white' : 'bg-black/50 text-white hover:bg-red-500'}`}>
                    <Heart className={`w-5 h-5 ${favorites.includes(mulk.id) ? 'fill-current' : ''}`} />
                  </button>

                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-xl">
                      <DollarSign className="w-4 h-4 text-rose-400" />
                      <span className="text-white font-bold">{mulk.fiyat}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold text-xl group-hover:text-rose-400 transition-colors">{mulk.isim}</h3>
                    <div className="flex items-center gap-0.5">
                      {[...Array(mulk.yildiz)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{mulk.aciklama}</p>
                  
                  <div className="flex items-center gap-4 text-sm mb-4">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Maximize className="w-4 h-4 text-rose-400" />
                      <span>{mulk.metrekare}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Bed className="w-4 h-4 text-rose-400" />
                      <span>{mulk.oda}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <MapPin className="w-4 h-4 text-rose-400" />
                      <span className="truncate">{mulk.konum}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-rose-500/10 to-red-500/10 border border-rose-500/20 rounded-xl text-rose-400 font-medium group-hover:from-rose-500 group-hover:to-red-500 group-hover:text-white transition-all duration-300">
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

export default VipEvMalikaneOzel;