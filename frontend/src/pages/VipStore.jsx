import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, User, Car, Home, Package, Building2, Gift, ArrowLeft, ChevronRight, Sparkles, Star } from 'lucide-react';

const VipStore = () => {
  const categories = [
    { 
      id: 'kisisel', 
      name: 'VIP KİŞİSEL', 
      icon: User, 
      path: '/vip-store/kisisel',
      resim: '/images/evler/kisisel.png', 
      aciklama: 'Kişisel VIP özellikleri ve ayrıcalıklar',
      urunSayisi: 12,
      popular: true
    },
    { 
      id: 'araclar', 
      name: 'ARAÇLAR', 
      icon: Car, 
      path: '/vip-store/araclar',
      resim: '/images/aracmenu/arac.png', 
      aciklama: 'Spor, lüks ve klasik araç koleksiyonları',
      urunSayisi: 45,
      popular: true
    },
    { 
      id: 'evmalikane', 
      name: 'EV & MALİKANE', 
      icon: Home, 
      path: '/vip-store/evmalikane',
      resim: '/images/evler/ev.png', 
      aciklama: 'Villa, daire ve malikane seçenekleri',
      urunSayisi: 28,
      popular: false
    },
    { 
      id: 'paketler', 
      name: 'PAKETLER', 
      icon: Package, 
      path: '/vip-store/paketler',
      resim: '/images/paketler/paket.png', 
      aciklama: 'Başlangıç ve oluşum paketleri',
      urunSayisi: 6,
      popular: false
    },
    { 
      id: 'isletmeler', 
      name: 'İŞLETMELER', 
      icon: Building2, 
      path: '/vip-store/isletmeler',
      resim: '/images/isletmeler/isletme.png', 
      aciklama: 'Gelir getiren iş fırsatları',
      urunSayisi: 35,
      popular: true
    },
    { 
      id: 'avantajli', 
      name: 'FED COIN', 
      icon: Gift, 
      path: '/vip-store/avantajli',
      resim: '/images/isletmeler/coin.png', 
      aciklama: 'Oyun içi özel para birimi',
      urunSayisi: 6,
      popular: false
    },
  ];

  return (
    <div className="min-h-screen bg-[#08080c] pt-16">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/images/araclar/car3.png" 
          alt="" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08080c]/70 via-[#08080c]/80 to-[#08080c]" />
      </div>

      {/* Animated Blur Effects */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-violet-500/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-[2] max-w-7xl mx-auto px-4 py-12">
        {/* Back Button */}
        <Link
          to="/roster"
          className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Geri
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          {/* Crown Icon with Glow */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-purple-500/50 rounded-3xl blur-xl scale-150" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500 flex items-center justify-center shadow-2xl">
              <Crown className="w-12 h-12 text-white drop-shadow-lg" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
              <Star className="w-3 h-3 text-yellow-900 fill-yellow-900" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black italic mb-4 bg-gradient-to-r from-purple-400 via-violet-300 to-fuchsia-400 bg-clip-text text-transparent tracking-wider drop-shadow-[0_0_40px_rgba(139,92,246,0.6)]">
            VIP MAĞAZA
          </h1>
          
          <p className="text-purple-200/60 text-xl mb-8">
            Özel ürünler ve ayrıcalıklı fırsatlar
          </p>

          {/* Stats Row */}
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-lg shadow-purple-500/10">
              <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-purple-300" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">6</p>
                <p className="text-purple-300/60 text-xs">Kategori</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-lg shadow-purple-500/10">
              <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center">
                <Crown className="w-5 h-5 text-purple-300" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">130+</p>
                <p className="text-purple-300/60 text-xs">Ürün</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-purple-500/30 shadow-lg shadow-purple-500/10">
              <div className="w-10 h-10 rounded-xl bg-purple-500/30 flex items-center justify-center">
                <Star className="w-5 h-5 text-purple-300" />
              </div>
              <div className="text-left">
                <p className="text-white font-bold text-lg">%50</p>
                <p className="text-purple-300/60 text-xs">İndirim</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            
            return (
              <Link
                key={cat.id}
                to={cat.path}
                className="group relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2"
              >
                {/* Card Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/50 via-violet-600/50 to-fuchsia-600/50 rounded-3xl blur-lg opacity-0 group-hover:opacity-70 transition-all duration-500" />
                
                {/* Card Container */}
                <div className="relative bg-gradient-to-b from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group-hover:border-purple-400/50 transition-all duration-500">
                  
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={cat.resim} 
                      alt={cat.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#08080c]/50 to-transparent" />
                    
                    {/* Popular Badge */}
                    {cat.popular && (
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full shadow-lg">
                        <Star className="w-3.5 h-3.5 text-white fill-white" />
                        <span className="text-white text-xs font-bold">Popüler</span>
                      </div>
                    )}
                    
                    {/* Product Count */}
                    <div className="absolute top-4 right-4 px-4 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                      <span className="text-white font-bold">{cat.urunSayisi}</span>
                      <span className="text-white/60 text-sm ml-1">ürün</span>
                    </div>

                    {/* Floating Icon */}
                    <div className="absolute bottom-4 right-4 w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/30 group-hover:shadow-purple-500/50 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300 text-center">
                      {cat.name}
                    </h2>
                    
                    <p className="text-white/50 text-sm mb-6 text-center">
                      {cat.aciklama}
                    </p>

                    {/* İncele Button */}
                    <div className="flex justify-center">
                      <div className="relative overflow-hidden px-10 py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl group-hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative flex items-center gap-2 text-white font-bold">
                          <span className="text-lg">İncele</span>
                          <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Glow Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-20 text-center">
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 via-violet-600/30 to-fuchsia-600/30 rounded-3xl blur-2xl" />
            <div className="relative p-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-purple-500/30 rounded-3xl">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-bold text-2xl">Özel İndirimler!</h3>
              </div>
              <p className="text-white/50 text-base mb-6 max-w-md">
                Discord sunucumuzda %50'ye varan indirimler ve özel kampanyalar seni bekliyor
              </p>
              <a 
                href="https://discord.gg/fedvsocial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold text-lg rounded-2xl hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] hover:scale-105 transition-all duration-300"
              >
                <Crown className="w-6 h-6" />
                Discord'a Katıl
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VipStore;
