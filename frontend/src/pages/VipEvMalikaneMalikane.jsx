import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Castle, X, ChevronLeft, ChevronRight, Star, Building, DollarSign, Maximize, MapPin, Bed, Bath, Car, Shield, Eye, Heart, Images, Crown, Sparkles } from 'lucide-react';

const VipEvMalikaneMalikane = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const mulkler = [
    {
      id: 1,
      isim: "Banham Canyon Malikânesi",
      resimler: [
        "/images/evler/house5.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Geleneksel mimari ile inşa edilmiş muhteşem malikâne. Geniş bahçe, havuz ve tenis kortu. Klasik lüksün zirvesi.",
      fiyat: "5000₺",
      metrekare: "1200 m²",
      oda: "5+1",
      banyo: 1,
      garaj: 1,
      konum: "Rockford Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Havuz", "Tenis Kortu", "Geniş Bahçe", "Güvenlik", "Garaj"]
    },
    {
      id: 2,
      isim: "Chumas Malikânesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. Cam duvarlar, infinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "6000₺",
      metrekare: "1200 m²",
      oda: "6+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },
    {
      id: 3,
      isim: "Galileo Ober Malikânesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Saray görünümünde ihtişamlı malikâne. Balo salonu, kütüphane ve şarap mahzeni. Kraliyet konforu.",
      fiyat: "5000₺",
      metrekare: "1000 m²",
      oda: "6+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Balo Salonu", "Kütüphane", "Şarap Mahzeni", "Özel Personel", "Helikopter Pisti"]
    },
    {
      id: 4,
      isim: "GWT Society Malikânesi",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Ünlülerin tercih ettiği Hollywood malikânesi. Özel sinema, kayıt stüdyosu ve parti alanı.",
      fiyat: "4000₺",
      metrekare: "750 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Özel Sinema", "Kayıt Stüdyosu", "Parti Alanı", "Havuz", "VIP Güvenlik"]
    },
    {
      id: 5,
      isim: "Mount Chiland Malikânesi",
      resimler: [
        "/images/evler/house1.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Göl manzaralı huzurlu malikâne. Özel iskele, tekne evi ve balıkçılık alanı. Doğayla iç içe lüks.",
      fiyat: "6000₺",
      metrekare: "1300 m²",
      oda: "8+1",
      banyo: 1,
      garaj: 1,
      konum: "Lake Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Özel İskele", "Tekne Evi", "Göl Manzarası", "Balıkçılık", "Havuz"]
    },
    {
      id: 6,
      isim: "Murreita Height Malikânesi",
      resimler: [
        "/images/evler/house4.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "5000₺",
      metrekare: "900 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },
    {
      id: 7,
      isim: "Polomino Higlands Malikânesi",
      resimler: [
        "/images/evler/house1.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house2.jpg",                
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "5000₺",
      metrekare: "1200 m²",
      oda: "8+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    }, 
    {
      id: 8,
      isim: "Richman Gleen Malikânesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "7000₺",
      metrekare: "1600 m²",
      oda: "9+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    }, 
    {
      id: 9,
      isim: "Richman Troy Malikânesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house2.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "4000₺",
      metrekare: "1200 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },
    {
      id: 10,
      isim: "San Chianski Malikanesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "5000₺",
      metrekare: "900 m²",
      oda: "8+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },  
    {
      id: 11,
      isim: "Scarface Malikanesi",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "6000₺",
      metrekare: "1200 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },
    {
      id: 12,
      isim: "Senono Desert Malikanesi",
      resimler: [
        "/images/evler/house1.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "5000₺",
      metrekare: "900 m²",
      oda: "8+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    }, 
    {
      id: 13,
      isim: "Tongva Hills Malikanesi",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg",        
        "/images/evler/house5.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "5000₺",
      metrekare: "1000 m²",
      oda: "6+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    }, 
    {
      id: 14,
      isim: "Vinewood Hills Malikanesi I",
      resimler: [
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "4000₺",
      metrekare: "850 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    }, 
    {
      id: 15,
      isim: "Vinewood Hills Malikanesi II",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house2.jpg"
      ],
      aciklama: "Ultra modern tasarımlı mega malikâne. İnfinity havuz ve helikopter pisti. Geleceğin lüksü.",
      fiyat: "4000₺",
      metrekare: "900 m²",
      oda: "7+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood Hills",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Helikopter Pisti", "Infinity Havuz", "Cam Duvarlar", "Akıllı Ev", "7/24 Güvenlik"]
    },                                            
  ];

  const etiketRenkleri = {
    "Klasik": "from-amber-500 to-orange-600",
    "Sezonluk Ödeme": "from-purple-500 to-violet-600",
    "Saray": "from-yellow-500 to-amber-600",
    "Hollywood": "from-pink-500 to-rose-600",
    "Göl Manzaralı": "from-cyan-500 to-blue-600"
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
                        ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/30' 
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
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Building className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Fiyat</p>
                  <p className="text-white font-bold text-lg">{selectedItem.fiyat}</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Maximize className="w-6 h-6 text-amber-400 mx-auto mb-2" />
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
                <div className="bg-gradient-to-br from-rose-500/20 to-rose-600/10 border border-rose-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <MapPin className="w-6 h-6 text-rose-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-xs uppercase tracking-wide">Konum</p>
                  <p className="text-white font-bold text-sm">{selectedItem.konum}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-3">Özellikler</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ozellikler.map((ozellik, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm flex items-center gap-2">
                      {ozellik.includes("Güvenlik") && <Shield className="w-4 h-4" />}
                      {ozellik.includes("Havuz") && <Sparkles className="w-4 h-4" />}
                      {ozellik.includes("Saray") && <Crown className="w-4 h-4" />}
                      {ozellik}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://discord.gg/fedvsocial" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-purple-500/30">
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
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-gray-900/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.2),transparent_60%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/evmalikane" className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 rounded-xl text-purple-400 font-medium transition-all duration-300 backdrop-blur-sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Ev & Malikane Kategorilerine Dön</span>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-purple-500 to-violet-500 rounded-3xl shadow-2xl shadow-purple-500/40 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Castle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                MALİKÂNELER
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-6">
              Devasa lüks malikâneler - Her ilana tıklayarak galeriyi görüntüleyin
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-5 py-2.5 bg-purple-500/10 border border-purple-500/30 rounded-full backdrop-blur-sm">
                <span className="text-purple-400 font-semibold">{mulkler.length} Mülk</span>
              </div>
              <div className="px-5 py-2.5 bg-violet-500/10 border border-violet-500/30 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Images className="w-4 h-4 text-violet-400" />
                <span className="text-violet-400 font-semibold">Çoklu Resim</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mulkler.map((mulk, index) => (
              <div key={mulk.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.03] hover:border-purple-500/30">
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
                      <Building className="w-4 h-4 text-purple-400" />
                      <span className="text-white font-bold">{mulk.fiyat}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">{mulk.isim}</h3>
                    <div className="flex items-center gap-0.5">
                      {[...Array(mulk.yildiz)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{mulk.aciklama}</p>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Maximize className="w-4 h-4 text-purple-400" />
                      <span>{mulk.metrekare}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Bed className="w-4 h-4 text-purple-400" />
                      <span>{mulk.oda}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <MapPin className="w-4 h-4 text-purple-400" />
                      <span className="truncate">{mulk.konum}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500/10 to-violet-500/10 border border-purple-500/20 rounded-xl text-purple-400 font-medium group-hover:from-purple-500 group-hover:to-violet-500 group-hover:text-white transition-all duration-300">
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

export default VipEvMalikaneMalikane;