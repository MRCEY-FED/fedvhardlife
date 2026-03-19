import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, X, ChevronLeft, ChevronRight, Star, Building, DollarSign, Maximize, MapPin, Bed, Bath, Car, Wifi, Shield, Eye, Heart, Images, Trees, Sparkles } from 'lucide-react';

const VipEvMalikaneVilla = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const mulkler = [
    {
      id: 1,
      isim: "824 Richman Dublex Lüks Villa",
      resimler: [
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },
    {
      id: 2,
      isim: "AB45 Vinewood Dublex Villa",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house5.jpg"
      ],
      aciklama: "Geniş bahçeli aile villası. Çocuk oyun alanı, barbekü köşesi ve 3 araçlık garaj. Aileler için mükemmel yaşam alanı.",
      fiyat: "4000₺",
      metrekare: "280 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Geniş Bahçe", "Barbekü", "Oyun Alanı", "Güvenlik", "Garaj"]
    },
    {
      id: 3,
      isim: "Grand Senono Dublex Villa",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg"
      ],
      aciklama: "Şehir manzaralı tepe villa. 360 derece panoramik manzara ve özel yürüyüş yolları. Doğayla iç içe lüks yaşam.",
      fiyat: "3500₺",
      metrekare: "400 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Senono",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["360° Manzara", "Yürüyüş Yolları", "Havuz", "Güvenlik", "Doğa"]
    },
    {
      id: 4,
      isim: "Lago Zancudo Dublex Villa",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Büyük havuzlu lüks villa. Jakuzi, sauna ve açık hava mutfağı ile mükemmel yaşam deneyimi.",
      fiyat: "3000₺",
      metrekare: "320 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Zancudo",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Büyük Havuz", "Jakuzi", "Sauna", "Açık Mutfak", "Güvenlik"]
    },
    {
      id: 5,
      isim: "Mount Chiliand Dublex Villa",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Geleneksel Amerikan mimarisi. Geniş veranda, şömine ve klasik iç tasarım. Nostaljik ve sıcak atmosfer.",
      fiyat: "4000₺",
      metrekare: "250 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Chiliand",
      yildiz: 4,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Geniş Veranda", "Şömine", "Klasik Tasarım", "Bahçe", "Garaj"]
    },
    {
      id: 6,
      isim: "North Chumash Dublex Villa",
      resimler: [
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Tam otomasyon akıllı ev sistemi. Ses kontrolü, güvenlik ve enerji yönetimi. Geleceğin evi bugün.",
      fiyat: "3000₺",
      metrekare: "380 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Chumash",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Tam Otomasyon", "Ses Kontrolü", "Akıllı Güvenlik", "Enerji Yönetimi", "Garaj"]
    },
    {
      id: 7,
      isim: "Pacific Blusse Dublex Villa",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "4000₺",
      metrekare: "300 m²",
      oda: "4+2",
      banyo: 1,
      garaj: 1,
      konum: "Pacific",
      yildiz: 4,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Bağımsız Giriş", "Geniş Arazi", "Misafir Evi", "Bahçe", "Garaj"]
    },
    {
      id: 8,
      isim: "Pacific Blufs Penthouse",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern penthouse. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Pacific",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 9,
      isim: "Pacific Blufs Dublex Villa",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Pacific",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 10,
      isim: "Pillbox Couriers Penthouse",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house4.jpg",        
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern penthouse. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Pillbox",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },  
    {
      id: 11,
      isim: "Rackford Hills Dublex Villa",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Rackford",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },  
    {
      id: 12,
      isim: "Raton Canyon Mustakil Villa",
      resimler: [
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Raton Canyon",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },  
    {
      id: 13,
      isim: "Richman Americano Dublex Villa",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house2.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 14,
      isim: "Richman Müstakil Villa",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Richman",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 15,
      isim: "Sandy Shores Dublex Villa",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house1.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house2.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Sandy S",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 16,
      isim: "Vest Vinewood Penthouse",
      resimler: [
        "/images/evler/house5.jpg",
        "/images/evler/house2.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },
    {
      id: 17,
      isim: "Vinewood Hills Dublex Villa",
      resimler: [
        "/images/evler/house2.jpg",
        "/images/evler/house3.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "4+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }, 
    {
      id: 18,
      isim: "Vinewood Mustakil Villa I",
      resimler: [
        "/images/evler/house6.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "2+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },
    {
      id: 19,
      isim: "Vinewood Mustakil Villa II",
      resimler: [
        "/images/evler/house3.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "Vinewood",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    },
    {
      id: 20,
      isim: "Zancuda River Müstakil Villa",
      resimler: [
        "/images/evler/house4.jpg",
        "/images/evler/house4.jpg",
        "/images/evler/house5.jpg",
        "/images/evler/house3.jpg"
      ],
      aciklama: "Minimalist tasarımlı modern villa. Geniş cam cepheler, infinity havuz ve akıllı ev sistemleri. Lüks yaşamın tüm konforları.",
      fiyat: "3000₺",
      metrekare: "350 m²",
      oda: "3+1",
      banyo: 1,
      garaj: 1,
      konum: "River",
      yildiz: 5,
      etiket: "Sezonluk Ödeme",
      ozellikler: ["Akıllı Ev", "Infinity Havuz", "Güvenlik", "Bahçe", "Manzara", "Garaj"]
    }                                          
  ];

  const etiketRenkleri = {
    "Sezonluk Ödeme": "from-purple-500 to-violet-600",
    "Aile İçin": "from-pink-500 to-rose-600",
    "Manzaralı": "from-indigo-500 to-blue-600",
    "Havuzlu": "from-cyan-500 to-blue-600",
    "Klasik": "from-amber-500 to-orange-600",
    "Teknolojik": "from-emerald-500 to-teal-600",
    "Müstakil": "from-green-500 to-emerald-600"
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
                <img 
                  src={selectedItem.resimler[currentImageIndex]} 
                  alt={`${selectedItem.isim} - Resim ${currentImageIndex + 1}`} 
                  className="w-full h-full object-cover transition-all duration-500"
                />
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
                        ? 'border-emerald-500 scale-105 shadow-lg shadow-emerald-500/30' 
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
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-2xl p-4 text-center hover:scale-105 transition-transform">
                  <Building className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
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

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-3">Özellikler</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.ozellikler.map((ozellik, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm flex items-center gap-2">
                      {ozellik.includes("Havuz") && <Sparkles className="w-4 h-4" />}
                      {ozellik.includes("Bahçe") && <Trees className="w-4 h-4" />}
                      {ozellik.includes("Güvenlik") && <Shield className="w-4 h-4" />}
                      {ozellik}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://discord.gg/fedvsocial" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-emerald-500/30"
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
              <div className="text-center text-gray-600 text-sm mt-2">{currentIndex + 1} / {mulkler.length} Mülk</div>
            </div>
          </div>
        </div>
      )}

      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/30 via-gray-900/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.2),transparent_60%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/evmalikane" className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-400 font-medium transition-all duration-300 backdrop-blur-sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Ev & Malikane Kategorilerine Dön</span>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl shadow-2xl shadow-emerald-500/40 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Home className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                VİLLALAR
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-6">
              Lüks bahçeli villalar - Her ilana tıklayarak galeriyi görüntüleyin
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full backdrop-blur-sm">
                <span className="text-emerald-400 font-semibold">{mulkler.length} Mülk</span>
              </div>
              <div className="px-5 py-2.5 bg-teal-500/10 border border-teal-500/30 rounded-full backdrop-blur-sm flex items-center gap-2">
                <Images className="w-4 h-4 text-teal-400" />
                <span className="text-teal-400 font-semibold">Çoklu Resim</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mulkler.map((mulk, index) => (
              <div 
                key={mulk.id} 
                onClick={() => openModal(index)}
                className="group cursor-pointer bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-[1.03] hover:border-emerald-500/30"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={mulk.resimler[0]} alt={mulk.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                  
                  <div className={`absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r ${etiketRenkleri[mulk.etiket]} rounded-full shadow-lg`}>
                    <span className="text-white font-bold text-xs">{mulk.etiket}</span>
                  </div>

                  <div className="absolute top-3 right-3 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full flex items-center gap-1.5">
                    <Images className="w-3.5 h-3.5 text-white" />
                    <span className="text-white font-medium text-xs">{mulk.resimler.length}</span>
                  </div>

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

                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-2 rounded-xl">
                      <Building className="w-4 h-4 text-emerald-400" />
                      <span className="text-white font-bold">{mulk.fiyat}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold text-lg group-hover:text-emerald-400 transition-colors">{mulk.isim}</h3>
                    <div className="flex items-center gap-0.5">
                      {[...Array(mulk.yildiz)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">{mulk.aciklama}</p>
                  
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Maximize className="w-4 h-4 text-emerald-400" />
                      <span>{mulk.metrekare}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Bed className="w-4 h-4 text-emerald-400" />
                      <span>{mulk.oda}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      <span className="truncate">{mulk.konum}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-medium group-hover:from-emerald-500 group-hover:to-teal-500 group-hover:text-white transition-all duration-300">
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

export default VipEvMalikaneVilla;
