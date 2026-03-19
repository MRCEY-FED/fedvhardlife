import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Star, ArrowLeft, Building, Castle, Sparkles, ChevronRight } from 'lucide-react';

const VipEvMalikane = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const kategoriler = [
    { 
      id: 'daire', 
      isim: "Ekonomik Daireler", 
      aciklama: "Ekonomik ve stratejik konumlu daireler", 
      resim: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", 
      yildiz: 3,
      icon: Building,
      renk: 'blue',
      evSayisi: 8,
      path: '/vip-store/evmalikane/daire',
      ozellikler: ['Merkezi Konum', 'Ekonomik', 'Modern']
    },
    { 
      id: 'villa', 
      isim: "Villalar", 
      aciklama: "Lüks bahçeli villalar", 
      resim: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800", 
      yildiz: 4,
      icon: Home,
      renk: 'emerald',
      evSayisi: 20,
      path: '/vip-store/evmalikane/villa',
      ozellikler: ['Bahçe', 'Havuz', 'Lüks']
    },
    { 
      id: 'malikane', 
      isim: "Malikâneler", 
      aciklama: "Devasa lüks malikâneler", 
      resim: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800", 
      yildiz: 5,
      icon: Castle,
      renk: 'violet',
      evSayisi: 15,
      path: '/vip-store/evmalikane/malikane',
      ozellikler: ['Prestij', 'Devasa', 'Özel']
    }
  ];

  const getRenkClasses = (renk) => {
    const renkler = {
      blue: { 
        gradient: 'from-blue-500 to-cyan-600', 
        border: 'border-blue-500/30', 
        text: 'text-blue-400', 
        bg: 'bg-blue-500/10',
        glow: 'shadow-blue-500/25',
        ring: 'ring-blue-500/50'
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
    };
    return renkler[renk] || renkler.emerald;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
              <div className="relative w-24 h-24 bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/30 transform hover:rotate-6 transition-transform duration-300">
                <Home className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-white via-emerald-100 to-white bg-clip-text text-transparent">
                EV & MALİKANE
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Hayalinizdeki evi bulun. Lüks villalardan prestijli malikânelere kadar geniş seçenek.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span className="text-white font-semibold">3 Kategori</span>
              </div>
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Home className="w-5 h-5 text-teal-400" />
                <span className="text-white font-semibold">43+ Mülk</span>
              </div>
            </div>
          </div>

          {/* Category Cards - Modern Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {kategoriler.map((kategori, index) => {
              const Icon = kategori.icon;
              const renkClass = getRenkClasses(kategori.renk);
              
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

                      {/* Property Count Badge - Top Right */}
                      <div className="absolute top-4 right-4 px-4 py-2 bg-black/40 backdrop-blur-xl rounded-xl border border-white/10">
                        <span className="text-white font-bold text-sm">{kategori.evSayisi} Mülk</span>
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
                        <span>Mülkleri Keşfet</span>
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
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300">Tüm mülkler özenle seçilmiş ve onaylanmıştır</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipEvMalikane;
