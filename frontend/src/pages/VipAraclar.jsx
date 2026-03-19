import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, Star, ArrowLeft, ArrowRight, Bike, Clock, Rocket, Sparkles, ChevronRight } from 'lucide-react';

const VipAraclar = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const kategoriler = [
    { 
      id: 'spor', 
      isim: "M Class Araçlar", 
      aciklama: "Yüksek performanslı spor araç koleksiyonu", 
      resim: "/images/aracmenu/mclass.png", 
      yildiz: 4,
      icon: Car,
      renk: 'red',
      aracSayisi: 150,
      path: '/vip-store/araclar/spor',
      ozellikler: ['Hız', 'Performans', 'Stil']
    },
    { 
      id: 'luks', 
      isim: "A Class Araçlar", 
      aciklama: "Premium lüks sedan koleksiyonu", 
      resim: "/images/aracmenu/aclass.png", 
      yildiz: 4,
      icon: Car,
      renk: 'amber',
      aracSayisi: 146,
      path: '/vip-store/araclar/luks',
      ozellikler: ['Konfor', 'Lüks', 'Prestij']
    },
    { 
      id: 'suv', 
      isim: "S Class Araçlar", 
      aciklama: "Arazi ve SUV araç koleksiyonu", 
      resim: "/images/aracmenu/sclass.png", 
      yildiz: 4,
      icon: Car,
      renk: 'emerald',
      aracSayisi: 37,
      path: '/vip-store/araclar/suv',
      ozellikler: ['Güç', 'Dayanıklılık', 'Kapasite']
    },
    { 
      id: 'motosiklet', 
      isim: "Motosikletler", 
      aciklama: "Özel motorsiklet koleksiyonu", 
      resim: "/images/aracmenu/motorclass.png", 
      yildiz: 4,
      icon: Bike,
      renk: 'orange',
      aracSayisi: 43,
      path: '/vip-store/araclar/motorsiklet',
      ozellikler: ['Çeviklik', 'Özgürlük', 'Adrenalin']
    },    
    { 
      id: 'klasik', 
      isim: "Helikopter - Özel Jet", 
      aciklama: "Nadir hava araçları koleksiyonu", 
      resim: "/images/aracmenu/airclass.png", 
      yildiz: 5,
      icon: Clock,
      renk: 'violet',
      aracSayisi: 16,
      path: '/vip-store/araclar/klasik',
      ozellikler: ['Hava', 'Hız', 'VIP']
    },
    { 
      id: 'super', 
      isim: "Yat - Tekne", 
      aciklama: "Deniz araçları koleksiyonu", 
      resim: "/images/aracmenu/tekneclass.png", 
      yildiz: 5,
      icon: Rocket,
      renk: 'cyan',
      aracSayisi: 16,
      path: '/vip-store/araclar/super',
      ozellikler: ['Deniz', 'Lüks', 'Macera']
    }
  ];

  const getRenkClasses = (renk) => {
    const renkler = {
      red: { 
        gradient: 'from-red-500 to-rose-600', 
        border: 'border-red-500/30', 
        text: 'text-red-400', 
        bg: 'bg-red-500/10',
        glow: 'shadow-red-500/25',
        ring: 'ring-red-500/50'
      },
      amber: { 
        gradient: 'from-amber-500 to-orange-600', 
        border: 'border-amber-500/30', 
        text: 'text-amber-400', 
        bg: 'bg-amber-500/10',
        glow: 'shadow-amber-500/25',
        ring: 'ring-amber-500/50'
      },
      orange: { 
        gradient: 'from-orange-500 to-red-600', 
        border: 'border-orange-500/30', 
        text: 'text-orange-400', 
        bg: 'bg-orange-500/10',
        glow: 'shadow-orange-500/25',
        ring: 'ring-orange-500/50'
      },
      emerald: { 
        gradient: 'from-emerald-500 to-teal-600', 
        border: 'border-emerald-500/30', 
        text: 'text-emerald-400', 
        bg: 'bg-emerald-500/10',
        glow: 'shadow-emerald-500/25',
        ring: 'ring-emerald-500/50'
      },
      violet: { 
        gradient: 'from-violet-500 to-purple-600', 
        border: 'border-violet-500/30', 
        text: 'text-violet-400', 
        bg: 'bg-violet-500/10',
        glow: 'shadow-violet-500/25',
        ring: 'ring-violet-500/50'
      },
      cyan: { 
        gradient: 'from-cyan-500 to-blue-600', 
        border: 'border-cyan-500/30', 
        text: 'text-cyan-400', 
        bg: 'bg-cyan-500/10',
        glow: 'shadow-cyan-500/25',
        ring: 'ring-cyan-500/50'
      },
    };
    return renkler[renk] || renkler.cyan;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl" />
      </div>

      <section className="relative pt-24 pb-16 px-4">
        <div className="relative max-w-7xl mx-auto">
          {/* Back Button */}
          <Link 
            to="/vip-store" 
            className="inline-flex items-center gap-2 px-5 py-2.5 mb-10 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl text-gray-300 hover:text-white font-medium transition-all duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>VIP Mağaza'ya Dön</span>
          </Link>

          {/* Header */}
          <div className="text-center mb-16">
            {/* Floating Icon */}
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
              <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/30 transform hover:rotate-6 transition-transform duration-300">
                <Car className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                VIP ARAÇLAR
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Eşsiz araç koleksiyonumuzu keşfedin. Spor, lüks ve özel araçlar sizi bekliyor.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <span className="text-white font-semibold">6 Kategori</span>
              </div>
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Car className="w-5 h-5 text-cyan-400" />
                <span className="text-white font-semibold">400+ Araç</span>
              </div>
            </div>
          </div>

          {/* Category Cards - Modern Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kategoriler.map((kategori, index) => {
              const Icon = kategori.icon;
              const renkClass = getRenkClasses(kategori.renk);
              const isHovered = hoveredCard === kategori.id;
              
              return (
                <Link 
                  key={kategori.id} 
                  to={kategori.path}
                  className="group relative"
                  onMouseEnter={() => setHoveredCard(kategori.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Card Glow Effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${renkClass.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  
                  {/* Card */}
                  <div className={`relative bg-white/[0.03] backdrop-blur-xl border ${renkClass.border} rounded-3xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:bg-white/[0.06]`}>
                    {/* Image Container */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={kategori.resim} 
                        alt={kategori.isim} 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110" 
                      />
                      
                      {/* Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${renkClass.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                      {/* Icon Badge - Top Left */}
                      <div className={`absolute top-4 left-4 w-14 h-14 bg-gradient-to-br ${renkClass.gradient} rounded-2xl flex items-center justify-center shadow-xl ${renkClass.glow} transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Vehicle Count Badge - Top Right */}
                      <div className="absolute top-4 right-4 px-4 py-2 bg-black/40 backdrop-blur-xl rounded-xl border border-white/10">
                        <span className="text-white font-bold text-sm">{kategori.aracSayisi} Araç</span>
                      </div>

                      {/* Category Name on Image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-2xl mb-1 group-hover:translate-x-2 transition-transform duration-300">
                          {kategori.isim}
                        </h3>
                        <div className="flex items-center gap-1">
                          {[...Array(kategori.yildiz)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${renkClass.text} fill-current`} />
                          ))}
                          {[...Array(5 - kategori.yildiz)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-gray-600" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                        {kategori.aciklama}
                      </p>

                      {/* Feature Tags */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {kategori.ozellikler.map((ozellik, i) => (
                          <span 
                            key={i} 
                            className={`px-3 py-1.5 ${renkClass.bg} ${renkClass.text} text-xs font-medium rounded-lg border ${renkClass.border}`}
                          >
                            {ozellik}
                          </span>
                        ))}
                      </div>
                      
                      {/* CTA Button */}
                      <div className={`w-full flex items-center justify-between px-5 py-4 bg-gradient-to-r ${renkClass.gradient} text-white font-semibold rounded-2xl transition-all duration-300 group-hover:shadow-xl ${renkClass.glow}`}>
                        <span>Koleksiyonu Keşfet</span>
                        <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Info */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-gray-300">Tüm araçlar özel olarak seçilmiş ve test edilmiştir</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclar;
