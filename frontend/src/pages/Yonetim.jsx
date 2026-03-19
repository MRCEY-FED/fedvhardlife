import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, UserPlus, AlertCircle, MessageSquare, ChevronRight, Eye, Users, Sparkles, Crown } from 'lucide-react';

const Yonetim = () => {
  // Yönetim Ekibi Verileri - Buradan düzenleyebilirsiniz
  const yonetimEkibi = [    
    {
      id: 1,
      isim: 'Yetkili 1',
      rol: 'General Manager',
      aciklama: 'Üst Yönetici',
      avatar: '/images/evler/house6.jpg',
      renk: 'blue'
    },
    {
      id: 2,
      isim: 'Yetkili 2',
      rol: 'General Manager',
      aciklama: 'Üst Yönetici',
      avatar: '/images/evler/house5.jpg',
      renk: 'blue'
    },
    {
      id: 3,
      isim: 'Yetkili 3',
      rol: 'Manager',
      aciklama: 'Yönetici',
      avatar: '/images/araclar/car1.jpg',
      renk: 'red'
    },
    {
      id: 4,
      isim: 'Yetkili 4',
      rol: 'Manager',
      aciklama: 'Yönetici',
      avatar: '/images/araclar/car2.jpg',
      renk: 'red'
    },
    {
      id: 5,
      isim: 'Yetkili 5',
      rol: 'Director',
      aciklama: 'Sunucu Kordinatörü',
      avatar: '/images/evler/house2.jpg',
      renk: 'amber'
    },
    {
      id: 6,
      isim: 'Yetkili 6',
      rol: 'Director',
      aciklama: 'Sunucu Kordinatörü',
      avatar: '/images/evler/house2.jpg',
      renk: 'amber'
    },
    {
      id: 7,
      isim: 'Yetkili 7',
      rol: 'Admin',
      aciklama: '-----',
      avatar: '/images/araclar/car6.jpg',
      renk: 'emerald'
    },
    {
      id: 8,
      isim: 'Yetkili 8',
      rol: 'Admin',
      aciklama: '-----',
      avatar: '/images/evler/house1.jpg',
      renk: 'emerald'
    },
    {
      id: 9,
      isim: 'Yetkili 9',
      rol: 'Admin',
      aciklama: '-----',
      avatar: '/images/araclar/car2.jpg',
      renk: 'emerald'
    },
    {
      id: 10,
      isim: 'Yetkili 10',
      rol: 'Admin',
      aciklama: '-----',
      avatar: '/images/araclar/car4.jpg',
      renk: 'emerald'
    },    
  ];

  const getRenkClasses = (renk) => {
    const renkler = {
      amber: { border: 'border-amber-500/50', bg: 'from-amber-500/20 to-amber-600/10', text: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
      red: { border: 'border-red-500/50', bg: 'from-red-500/20 to-red-600/10', text: 'text-red-400', badge: 'bg-red-500/20 text-red-300 border-red-500/40' },
      purple: { border: 'border-purple-500/50', bg: 'from-purple-500/20 to-purple-600/10', text: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
      blue: { border: 'border-blue-500/50', bg: 'from-blue-500/20 to-blue-600/10', text: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
      emerald: { border: 'border-emerald-500/50', bg: 'from-emerald-500/20 to-emerald-600/10', text: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    };
    return renkler[renk] || renkler.purple;
  };

  const categories = [
    { 
      id: 'basvuru', 
      name: 'YETKİLİ BAŞVURU', 
      icon: UserPlus, 
      color: 'emerald',
      path: '/yonetim/basvuru',
      resim: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600',
      aciklama: 'Yetkili olmak için başvur',
      detay: 'FED:V ailesine katılmak ve yetkili olmak için başvuru formunu doldur.',
      durum: 'Açık',
      sure: '~3-5 gün'
    },
    { 
      id: 'sikayet', 
      name: 'YETKİLİ ŞİKAYET', 
      icon: AlertCircle, 
      color: 'red',
      path: '/yonetim/sikayet',
      resim: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600',
      aciklama: 'Yetkili hakkında şikayet',
      detay: 'Bir yetkili hakkında şikayetinizi iletin, incelemeye alınacaktır.',
      durum: 'Açık',
      sure: '~1-3 gün'
    },
    { 
      id: 'feedback', 
      name: 'YETKİLİ FEEDBACK', 
      icon: MessageSquare, 
      color: 'violet',
      path: '/yonetim/feedback',
      resim: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
      aciklama: 'Geri bildirim ve öneriler',
      detay: 'Sunucu veya yetkililer hakkında geri bildirimlerinizi paylaşın.',
      durum: 'Açık',
      sure: '~1-2 gün'
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      emerald: { bg: 'from-emerald-500/20 to-emerald-600/10', border: 'border-emerald-500/40', text: 'text-emerald-400', button: 'from-emerald-500 to-emerald-600', glow: 'shadow-emerald-500/25' },
      red: { bg: 'from-red-500/20 to-red-600/10', border: 'border-red-500/40', text: 'text-red-400', button: 'from-red-500 to-red-600', glow: 'shadow-red-500/25' },
      violet: { bg: 'from-violet-500/20 to-violet-600/10', border: 'border-violet-500/40', text: 'text-violet-400', button: 'from-violet-500 to-violet-600', glow: 'shadow-violet-500/25' },
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div className="min-h-screen bg-black">
      <section className="relative pt-20 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 via-black to-black" />
        
        <div className="relative max-w-7xl mx-auto">
          {/* Back Button - Minimal */}
          <Link
            to="/roster"
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl text-emerald-400 hover:text-emerald-300 font-medium transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Geri Dön</span>
          </Link>

          {/* Header - Compact & Modern */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                YÖNETİM
              </span>
            </h1>
            
            <p className="text-gray-400 text-sm max-w-lg mx-auto">
              Başvuru formları ve yetkili ekibimiz
            </p>
          </div>

          {/* ==================== FORM KARTLARI - MODERN & EFEKTLI ==================== */}
          <div className="mb-16">
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">Başvuru Formları</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
            </div>

            {/* Info Banner - Minimal */}
            <div className="mb-8 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <p className="text-gray-400 text-sm">
                  Tüm başvurular <span className="text-emerald-400 font-semibold">gizlilik içinde</span> değerlendirilir.
                </p>
              </div>
            </div>

            {/* Category Cards - Modern Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const colorClasses = getColorClasses(cat.color);
                
                return (
                  <Link
                    key={cat.id}
                    to={cat.path}
                    className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] border border-white/10 hover:border-white/20"
                  >
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0">
                      <img 
                        src={cat.resim} 
                        alt={cat.name} 
                        className="w-full h-full object-cover brightness-50 group-hover:brightness-[0.6] group-hover:scale-105 transition-all duration-700" 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses.bg.replace('/20', '/60').replace('/10', '/40')}`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative p-6 h-64 flex flex-col">
                      {/* Top - Icon & Status */}
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses.button} rounded-xl flex items-center justify-center shadow-xl backdrop-blur-sm`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="px-3 py-1 bg-emerald-500/80 backdrop-blur-sm rounded-lg border border-emerald-400/50">
                          <span className="text-white text-xs font-bold">✓ {cat.durum}</span>
                        </div>
                      </div>

                      {/* Middle - Content */}
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">{cat.name}</h2>
                        <p className={`${colorClasses.text} text-sm font-semibold mb-1 drop-shadow`}>{cat.aciklama}</p>
                        <p className="text-gray-300 text-xs drop-shadow">{cat.detay}</p>
                      </div>

                      {/* Bottom - CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-gray-400 text-xs flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {cat.sure}
                        </span>
                        <div className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${colorClasses.button} rounded-xl text-white text-sm font-bold group-hover:gap-3 transition-all shadow-lg`}>
                          <span>Başvur</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                      <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${colorClasses.button.includes('emerald') ? 'from-emerald-500/20' : colorClasses.button.includes('red') ? 'from-red-500/20' : 'from-violet-500/20'} to-transparent`} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ==================== YÖNETİM EKİBİ - MODERN ==================== */}
          <div className="mb-8">
            {/* Section Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">Ayın En İyi Yetkilileri</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-amber-500/30 to-transparent" />
            </div>

            {/* Admin Cards - Clean Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {yonetimEkibi.map((admin) => {
                const renkClass = getRenkClasses(admin.renk);
                return (
                  <div
                    key={admin.id}
                    className="group relative overflow-hidden rounded-xl transition-all duration-500 hover:scale-105 border border-white/10 hover:border-white/20"
                  >
                    {/* Avatar with Overlay */}
                    <div className="relative aspect-square overflow-hidden">
                      <img 
                        src={admin.avatar} 
                        alt={admin.isim}
                        className="w-full h-full object-cover brightness-75 group-hover:brightness-90 group-hover:scale-110 transition-all duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${renkClass.bg.replace('/20', '/40').replace('/10', '/20')}`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                      
                      {/* Rol Badge - Floating */}
                      <div className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold backdrop-blur-sm ${renkClass.badge}`}>
                        {admin.rol}
                      </div>

                      {/* Glow Effect on Hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${renkClass.text.replace('text-', 'from-')}/20 to-transparent`} />
                      </div>
                    </div>

                    {/* Info - Compact */}
                    <div className="p-3 bg-black/40 backdrop-blur-sm">
                      <h3 className="text-white font-bold text-sm truncate drop-shadow">{admin.isim}</h3>
                      <p className="text-gray-400 text-xs truncate mt-0.5">{admin.aciklama}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer - Minimal */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl backdrop-blur-sm">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-400 text-sm">Sorularınız için Discord</span>
              <a 
                href="https://discord.gg/fedvsocial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xs rounded-lg hover:scale-105 transition-all shadow-lg"
              >
                Katıl
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Yonetim;
