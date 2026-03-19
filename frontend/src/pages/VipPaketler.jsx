import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Star, X, CheckCircle, ArrowLeft, Eye, Sparkles, ChevronRight, Gift } from 'lucide-react';

const VipPaketler = () => {
  const [selectedUrun, setSelectedUrun] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const urunler = [
    { 
      id: 1, 
      isim: "Başlangıç Paketi", 
      aciklama: "Yeni oyuncular için başlangıç paketi. (400TL)", 
      resim: "/images/paketler/bpaket.png", 
      yildiz: 2, 
      renk: 'blue',
      ozellikler: ["Galeriden seçili bir araç", "1 Adet Glock Tabanca", "1 Adet Switchblade Bıçak", "100.000$ Bonus"] 
    },
    { 
      id: 2, 
      isim: "Oluşum Paketi", 
      aciklama: "Tüm oluşumların tek seferlik talep edebileceği bir pakettir. (Ücretsiz.)", 
      resim: "/images/paketler/opaket.png", 
      yildiz: 1, 
      renk: 'emerald',
      ozellikler: ["Tüm Ekip üyelerine Pistol Tabanca", "Tüm Ekip üyelerine 20.000$ Para", "1 Adet Oluşum Evi", "4 Adet Sedan Araç"] 
    },
    { 
      id: 3, 
      isim: "Discord Boost Paketi", 
      aciklama: "Discord sunucumuza 2 adet boost atan kullanıcılara özel olarak verilen pakettir. (Ücretsiz.)", 
      resim: "/images/paketler/dcpaket.png", 
      yildiz: 1, 
      renk: 'violet',
      ozellikler: ["1 Adet Sedan Araç", "1 Adet Glock Tabanca", "50.000$ Bonus"] 
    },
    { 
      id: 4, 
      isim: "Gangster Paketi", 
      aciklama: "Yeraltı dünyasında hızlı yükselmek isteyen oyunculara özel avantajlar sunar. (4000TL)", 
      resim: "/images/paketler/gangpaket.png", 
      yildiz: 3, 
      renk: 'orange',
      ozellikler: ["X5 Tabanca", "250.000$ Para", "1 Adet M Class Araç", "X3 Draco AK"]  
    },
    { 
      id: 5, 
      isim: "Sezon Paketi", 
      aciklama: "Bu paket Sezon boyunca geçerli olan bir pakettir. (3000TL)", 
      resim: "/images/paketler/sezonpaket.png", 
      yildiz: 4, 
      renk: 'amber',
      ozellikler: ["Sezon boyunca 1 Adet MK2 Araç", "Sezon boyunca 1 Adet Villa", "Sezon boyunca 1 Adet M Class Araç", "Sezon boyunca 1 Adet Sosyal İşletme"] 
    },
    { 
      id: 6, 
      isim: "Sultan Bin Sultan Paketi", 
      aciklama: "Yeraltı dünyasında hızlı yükselmek isteyen oyunculara özel bir pakettir. (5000TL)", 
      resim: "/images/paketler/sultanpaket.png", 
      yildiz: 5, 
      renk: 'rose',
      ozellikler: ["1 Adet Villa", "1 Adet A Class Araç", "1 Adet Helikopter", "1 Adet Endüstriyel İşletme"]
    }    
  ];

  const getRenkClasses = (renk) => {
    const renkler = {
      blue: { 
        gradient: 'from-blue-500 to-cyan-600', 
        border: 'border-blue-500/30', 
        text: 'text-blue-400', 
        bg: 'bg-blue-500/10',
        glow: 'shadow-blue-500/25'
      },
      emerald: { 
        gradient: 'from-emerald-500 to-teal-600', 
        border: 'border-emerald-500/30', 
        text: 'text-emerald-400', 
        bg: 'bg-emerald-500/10',
        glow: 'shadow-emerald-500/25'
      },
      violet: { 
        gradient: 'from-violet-500 to-purple-600', 
        border: 'border-violet-500/30', 
        text: 'text-violet-400', 
        bg: 'bg-violet-500/10',
        glow: 'shadow-violet-500/25'
      },
      orange: { 
        gradient: 'from-orange-500 to-red-600', 
        border: 'border-orange-500/30', 
        text: 'text-orange-400', 
        bg: 'bg-orange-500/10',
        glow: 'shadow-orange-500/25'
      },
      amber: { 
        gradient: 'from-amber-500 to-yellow-600', 
        border: 'border-amber-500/30', 
        text: 'text-amber-400', 
        bg: 'bg-amber-500/10',
        glow: 'shadow-amber-500/25'
      },
      rose: { 
        gradient: 'from-rose-500 to-pink-600', 
        border: 'border-rose-500/30', 
        text: 'text-rose-400', 
        bg: 'bg-rose-500/10',
        glow: 'shadow-rose-500/25'
      },
    };
    return renkler[renk] || renkler.amber;
  };

  const UrunModal = ({ urun, onClose }) => {
    if (!urun) return null;
    const renkClass = getRenkClasses(urun.renk);
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
        <div className={`relative w-full max-w-2xl max-h-[90vh] bg-[#0a0a0f]/95 backdrop-blur-xl border ${renkClass.border} rounded-3xl overflow-hidden shadow-2xl`} onClick={(e) => e.stopPropagation()}>
          <button onClick={onClose} className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          
          <div className="overflow-y-auto max-h-[90vh]">
            <div className="relative h-56 md:h-72">
              <img src={urun.resim} alt={urun.isim} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
              <div className={`absolute inset-0 bg-gradient-to-br ${renkClass.gradient} opacity-20`} />
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-white">{urun.isim}</h2>
                <div className="flex items-center gap-1">
                  {[...Array(urun.yildiz)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${renkClass.text} fill-current`} />
                  ))}
                  {[...Array(5 - urun.yildiz)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gray-600" />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-6">{urun.aciklama}</p>
              
              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-4">Paket İçeriği</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {urun.ozellikler.map((ozellik, idx) => (
                    <div key={idx} className={`flex items-center gap-3 p-3 ${renkClass.bg} border ${renkClass.border} rounded-xl`}>
                      <CheckCircle className={`w-5 h-5 ${renkClass.text} flex-shrink-0`} />
                      <span className="text-gray-300 text-sm">{ozellik}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <a 
                href="https://discord.gg/fedvsocial" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r ${renkClass.gradient} text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-xl ${renkClass.glow}`}
              >
                <Gift className="w-6 h-6" />
                <span>Paketi Al</span>
              </a>
              <p className="text-center text-gray-500 text-sm mt-3">Satın almak için Discord sunucumuza yönlendirileceksiniz</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {selectedUrun && <UrunModal urun={selectedUrun} onClose={() => setSelectedUrun(null)} />}
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-amber-500/5 to-yellow-500/5 rounded-full blur-3xl" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
              <div className="relative w-24 h-24 bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-500/30 transform hover:rotate-6 transition-transform duration-300">
                <Package className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-white via-amber-100 to-white bg-clip-text text-transparent">
                PAKETLER
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Özel kombo paketleri ile avantajlı başlangıç yapın. Her seviye için uygun seçenekler.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span className="text-white font-semibold">6 Paket</span>
              </div>
              <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center gap-2">
                <Gift className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold">Özel Fırsatlar</span>
              </div>
            </div>
          </div>

          {/* Package Cards - Modern Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {urunler.map((urun, index) => {
              const renkClass = getRenkClasses(urun.renk);
              
              return (
                <div 
                  key={urun.id} 
                  onClick={() => setSelectedUrun(urun)} 
                  className="group relative cursor-pointer"
                  onMouseEnter={() => setHoveredCard(urun.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Card Glow Effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${renkClass.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                  
                  {/* Card */}
                  <div className={`relative bg-white/[0.03] backdrop-blur-xl border ${renkClass.border} rounded-3xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:bg-white/[0.06]`}>
                    {/* Image Container */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={urun.resim} 
                        alt={urun.isim} 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110" 
                      />
                      
                      {/* Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${renkClass.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                      {/* Package Icon Badge - Top Left */}
                      <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${renkClass.gradient} rounded-xl flex items-center justify-center shadow-xl ${renkClass.glow} transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <Package className="w-6 h-6 text-white" />
                      </div>

                      {/* Item Count Badge - Top Right */}
                      <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/40 backdrop-blur-xl rounded-xl border border-white/10">
                        <span className="text-white font-bold text-sm">{urun.ozellikler.length} İçerik</span>
                      </div>

                      {/* Package Name on Image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-xl mb-1 group-hover:translate-x-2 transition-transform duration-300">
                          {urun.isim}
                        </h3>
                        <div className="flex items-center gap-1">
                          {[...Array(urun.yildiz)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${renkClass.text} fill-current`} />
                          ))}
                          {[...Array(5 - urun.yildiz)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-gray-600" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {urun.aciklama}
                      </p>
                      
                      {/* CTA Button */}
                      <div className={`w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r ${renkClass.gradient} text-white font-semibold rounded-xl transition-all duration-300 group-hover:shadow-xl ${renkClass.glow}`}>
                        <span className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          Detayları Gör
                        </span>
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Info */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-gray-300">Tüm paketler anında teslim edilir</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipPaketler;
