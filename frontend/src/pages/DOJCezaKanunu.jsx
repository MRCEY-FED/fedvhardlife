import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, ChevronDown, ChevronUp } from 'lucide-react';

const DOJCezaKanunu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedKategori, setExpandedKategori] = useState(null);

  const cezaKanunu = [
    {
      id: 'organize',
      baslik: 'Organize Suçlar',
      cezalar: [
        { madde: 'CK-101', baslik: 'Suç Örgütü Üyeliği', sure: '25-35 Ay', para: '125.000$' },
        { madde: 'CK-102', baslik: 'Suç Örgütü Liderliği', sure: '45-60 Ay', para: '350.000$' },
        { madde: 'CK-103', baslik: 'Haraç Kesme', sure: '25-40 Ay', para: '50.000$' },
        { madde: 'CK-104', baslik: 'Suça Azmettirme', sure: '20-35 Ay', para: '100.000$' },
        { madde: 'CK-105', baslik: 'Çeteleşme', sure: '50-60 Ay', para: '150.000$' },
        { madde: 'CK-106', baslik: 'Yasadışı İşletme', sure: '35-45 Ay', para: '350.000$' },
        { madde: 'CK-107', baslik: 'Rehine Alma', sure: '30-60 Ay', para: '25.000$' },
        { madde: 'CK-108', baslik: 'Şantaj ve Tehdit', sure: '30-60 Ay', para: '25.000$' },
        { madde: 'CK-109', baslik: 'Çeteler Arası Çatışma', sure: '50-80 Ay', para: '55.000$' },
        { madde: 'CK-110', baslik: 'Devlete Karşı Komplo', sure: '80-200 Ay', para: '55.000$' },
        { madde: 'CK-111', baslik: 'Organize Hırsızlık', sure: '30-65 Ay', para: '100.000$' },
        { madde: 'CK-112', baslik: 'Karapara Aklama', sure: '50-100 Ay', para: '350.000$' }
      ]
    },
    {
      id: 'saldiri',
      baslik: 'Cinayet ve Yaralama',
      cezalar: [
        { madde: 'CK-201', baslik: 'Küçük Yaralama', sure: '20-30 Ay', para: '10.000$' },
        { madde: 'CK-202', baslik: 'Tehdit ve Hakaret', sure: '5-10 Ay', para: '6.000$' },
        { madde: 'CK-203', baslik: 'Kamu Alanında Kavga', sure: '15-20 Ay', para: '25.000$' },
        { madde: 'CK-204', baslik: 'Kamu Görevlisine Saldırı', sure: '30-45 Ay', para: '80.000$' },
        { madde: 'CK-205', baslik: 'Ağır Yaralama', sure: '35-50 Ay', para: '17.000$' },
        { madde: 'CK-206', baslik: 'Cinayet Girişimi', sure: '35-50 Ay', para: '47.000$' },
        { madde: 'CK-207', baslik: 'Cinayet', sure: '35-50 Ay', para: '77.000$' },
        { madde: 'CK-208', baslik: 'Silahla Yaralama', sure: '40-55 Ay', para: '40.000$' }
      ]
    },
    {
      id: 'silah',
      baslik: 'Silah Suçları',
      cezalar: [
        { madde: 'CK-301', baslik: 'Ruhsatsız Silah Bulundurma', sure: '20-35 Ay', para: '10.000$' },
        { madde: 'CK-302', baslik: 'Ruhsatsız Silah Taşıma', sure: '30-45 Ay', para: '20.000$' },
        { madde: 'CK-303', baslik: 'Yasadışı Silah Ticareti', sure: '55-70 Ay', para: '75.000$' },
        { madde: 'CK-304', baslik: 'Ateşli Silahla Tehdit', sure: '20-30 Ay', para: '60.000$' },
        { madde: 'CK-305', baslik: 'Ağır Silah Bulundurma', sure: '45-60 Ay', para: '100.000$' },
        { madde: 'CK-306', baslik: 'Meskûn Mahalde Ateş', sure: '25-45 Ay', para: '60.000$' },
        { madde: 'CK-307', baslik: 'Polis Teçhizatı', sure: '35-55 Ay', para: '80.000$' },
        { madde: 'CK-308', baslik: 'Yasak Bölgede Silah', sure: '10-20 Ay', para: '50.000$' }
      ]
    },
    {
      id: 'uyusturucu',
      baslik: 'Uyuşturucu Suçları',
      cezalar: [
        { madde: 'CK-401', baslik: 'Sınır Üzeri Bulundurma', sure: '10-30 Ay', para: '10.000$' },
        { madde: 'CK-402', baslik: 'Uyuşturucu Kullanımı', sure: '10-20 Ay', para: '10.000$' },
        { madde: 'CK-403', baslik: 'Uyuşturucu Ticareti', sure: '40-55 Ay', para: '30.000$' },
        { madde: 'CK-404', baslik: 'İmalathane İşletmek', sure: '50-60 Ay', para: '100.000$' },
        { madde: 'CK-405', baslik: 'Etkisinde Araç Kullanma', sure: '10-20 Ay', para: '25.000$' }
      ]
    },
    {
      id: 'hirsizlik',
      baslik: 'Hırsızlık ve Soygun',
      cezalar: [
        { madde: 'CK-501', baslik: 'Küçük Hırsızlık', sure: '5-10 Ay', para: '15.000$' },
        { madde: 'CK-502', baslik: 'Ağır Hırsızlık', sure: '15-25 Ay', para: '35.000$' },
        { madde: 'CK-503', baslik: 'Cepçilik', sure: '15-25 Ay', para: '5.000$' },
        { madde: 'CK-504', baslik: 'Silahlı Soygun', sure: '30-45 Ay', para: '50.000$' },
        { madde: 'CK-505', baslik: 'Kamu Malını Çalma', sure: '30-45 Ay', para: '85.000$' },
        { madde: 'CK-506', baslik: 'Bobcat Soygunu', sure: '70-100 Ay', para: '105.000$' },
        { madde: 'CK-507', baslik: 'Banka Soygunu', sure: '45-60 Ay', para: '300.000$' },
        { madde: 'CK-508', baslik: 'ATM Soygunu', sure: '35-60 Ay', para: '25.000$' },
        { madde: 'CK-509', baslik: 'Mücevher Soygunu', sure: '35-50 Ay', para: '50.000$' },
        { madde: 'CK-510', baslik: 'Market Soygunu', sure: '20-30 Ay', para: '15.000$' },
        { madde: 'CK-511', baslik: 'Araç Hırsızlığı', sure: '20-30 Ay', para: '8.000$' },
        { madde: 'CK-512', baslik: 'Ev/İşyeri Hırsızlığı', sure: '15-35 Ay', para: '10.000$' }
      ]
    },
    {
      id: 'trafik',
      baslik: 'Trafik Suçları',
      cezalar: [
        { madde: 'CK-601', baslik: 'Hız Sınırı Aşmak', sure: '10-15 Kamu', para: '3.000$' },
        { madde: 'CK-602', baslik: 'Işık İhlali', sure: '10-15 Kamu', para: '1.000$' },
        { madde: 'CK-603', baslik: 'Ehliyetsiz Araç', sure: '5-15 Kamu', para: '5.500$' },
        { madde: 'CK-604', baslik: 'Kontrolsüz Sürüş', sure: '5-10 Kamu', para: '7.000$' },
        { madde: 'CK-605', baslik: 'Çalıntı Araç', sure: '10-15 Kamu', para: '8.500$' },
        { madde: 'CK-606', baslik: 'Tehlikeli Sürüş', sure: '15-25 Kamu', para: '7.000$' },
        { madde: 'CK-607', baslik: 'Alkollü Araç', sure: '15-25 Kamu', para: '7.000$' },
        { madde: 'CK-608', baslik: 'Plaka Gizleme', sure: '15-20 Kamu', para: '7.000$' },
        { madde: 'CK-609', baslik: 'Yetkisiz Park', sure: '5-10 Kamu', para: '2.000$' },
        { madde: 'CK-610', baslik: 'Kazaya Sebebiyet', sure: '25-30 Ay', para: '10.000$' },
        { madde: 'CK-611', baslik: 'Dur İhtarına Uymama', sure: '15-20 Kamu', para: '5.000$' },
        { madde: 'CK-612', baslik: 'Illegal Modifiye', sure: '15-20 Kamu', para: '5.000$' },
        { madde: 'CK-613', baslik: 'Şerit İhlali', sure: '10-15 Kamu', para: '2.000$' },
        { madde: 'CK-614', baslik: 'Yasadışı Yarış', sure: '25-30 Ay', para: '20.000$' }
      ]
    },
    {
      id: 'kamu',
      baslik: 'Kamu Düzeni Suçları',
      cezalar: [
        { madde: 'CK-701', baslik: 'Yasadışı Protesto', sure: '10-20 Ay', para: '7.000$' },
        { madde: 'CK-702', baslik: 'Kamu Malına Zarar', sure: '10-20 Ay', para: '4.000$' },
        { madde: 'CK-703', baslik: 'Toplu Kargaşa', sure: '15-25 Ay', para: '9.500$' },
        { madde: 'CK-704', baslik: 'Yalan İhbar', sure: '15-25 Ay', para: '6.500$' },
        { madde: 'CK-705', baslik: 'Kamu Düzeni Bozma', sure: '15-25 Ay', para: '7.500$' },
        { madde: 'CK-706', baslik: 'Gürültü Kirliliği', sure: '15-25 Ay', para: '1.000$' },
        { madde: 'CK-707', baslik: 'Yasadışı Barikat', sure: '15-25 Ay', para: '1.000$' },
        { madde: 'CK-708', baslik: 'Memura Mukavemet', sure: '10-20 Ay', para: '5.000$' },
        { madde: 'CK-709', baslik: 'Taktiksel Ekipman', sure: '10-20 Ay', para: '5.000$' },
        { madde: 'CK-710', baslik: 'Kamusal Alanda Maske', sure: '10-20 Ay', para: '3.000$' },
        { madde: 'CK-711', baslik: 'Konvoy Halinde Dolaşma', sure: '10-20 Ay', para: '10.000$' },
        { madde: 'CK-712', baslik: 'Grafiti', sure: '10-20 Ay', para: '10.000$' },
        { madde: 'CK-713', baslik: 'Rüşvet Vermek', sure: '15-25 Ay', para: '20.000$' },
        { madde: 'CK-714', baslik: 'Rüşvet Almak', sure: '30-45 Ay', para: '20.000$' },
        { madde: 'CK-715', baslik: 'Yalan Beyan', sure: '5-10 Ay', para: '25.000$' },
        { madde: 'CK-716', baslik: 'Sahte Kimlik', sure: '10-15 Ay', para: '15.000$' },
        { madde: 'CK-717', baslik: 'Cezaevinden Kaçma', sure: '20-30 Ay', para: '35.000$' },
        { madde: 'CK-718', baslik: 'Kaçağa Yardım', sure: '15-25 Ay', para: '20.000$' }
      ]
    },
    {
      id: 'siber',
      baslik: 'Siber Suçlar',
      cezalar: [
        { madde: 'CK-801', baslik: 'Hack İşlemleri', sure: '25-35 Ay', para: '35.000$' },
        { madde: 'CK-802', baslik: 'Sosyal Medya Tehdit', sure: '15-20 Ay', para: '5.000$' },
        { madde: 'CK-803', baslik: 'Sosyal Medya Çeteleşme', sure: '35-50 Ay', para: '50.000$' },
        { madde: 'CK-804', baslik: 'Illegal Paylaşım', sure: '15-30 Ay', para: '10.000$' },
        { madde: 'CK-805', baslik: 'Devlete Hakaret', sure: '15-30 Ay', para: '25.000$' },
        { madde: 'CK-806', baslik: 'Sosyal Medya Taciz', sure: '20-35 Ay', para: '25.000$' }
      ]
    },
    {
      id: 'diger',
      baslik: 'Diğer Suçlar',
      cezalar: [
        { madde: 'CK-901', baslik: 'Kundaklama', sure: '25-40 Ay', para: '70.000$' },
        { madde: 'CK-902', baslik: 'Mülke Zarar Verme', sure: '20-45 Ay', para: '40.000$' },
        { madde: 'CK-903', baslik: 'İzinsiz Giriş', sure: '5-15 Ay', para: '15.000$' },
        { madde: 'CK-904', baslik: 'Kamu Barışını Bozma', sure: '5-10 Ay', para: '20.000$' },
        { madde: 'CK-905', baslik: 'Tehdit', sure: '8-15 Ay', para: '35.000$' },
        { madde: 'CK-906', baslik: 'Takip (Stalking)', sure: '10-20 Ay', para: '20.000$' },
        { madde: 'CK-907', baslik: 'Dolandırıcılık', sure: '15-30 Ay', para: '30.000$' }
      ]
    }
  ];

  const filteredKanun = cezaKanunu.filter(kategori => {
    if (!searchTerm) return true;
    const s = searchTerm.toLowerCase();
    return kategori.baslik.toLowerCase().includes(s) ||
      kategori.cezalar.some(c => c.baslik.toLowerCase().includes(s) || c.madde.toLowerCase().includes(s));
  });

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/images/doj-bg.jpg" 
          alt="" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/50 via-[#0a0a0f]/70 to-[#0a0a0f]" />
      </div>

      {/* Background gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 relative z-[2]">
        <Link to="/kurallar" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Kurallara Dön
        </Link>

        {/* Header */}
        <div className="mb-16 text-center">
          {/* Icon Box */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500 to-yellow-700 shadow-[0_0_40px_rgba(234,179,8,0.4)] mb-8">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-black italic mb-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent tracking-wide drop-shadow-[0_0_30px_rgba(234,179,8,0.5)]">
            DOJ CEZA KANUNU
          </h1>
          
          {/* Subtitle */}
          <p className="text-yellow-300/60 text-lg mb-8">
            San Andreas Adalet Bakanlığı Resmi Ceza Yönetmeliği
          </p>
          
          {/* Stats */}
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span className="text-yellow-300 font-medium">9 Kategori</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
              <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-yellow-300 font-medium">90+ Madde</span>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Madde veya suç ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500/50 focus:outline-none text-sm transition-colors"
          />
        </div>

        {/* Glass container */}
        <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden">
          {filteredKanun.map((kategori, idx) => {
            const isExpanded = expandedKategori === kategori.id;
            return (
              <div key={kategori.id} className={idx !== filteredKanun.length - 1 ? 'border-b border-white/5' : ''}>
                <button
                  onClick={() => setExpandedKategori(isExpanded ? null : kategori.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-purple-500/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white font-medium hover:text-purple-400 transition-colors">{kategori.baslik}</span>
                    <span className="text-white/30 text-sm">{kategori.cezalar.length} madde</span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-white/40" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40" />
                  )}
                </button>

                {isExpanded && (
                  <div className="bg-white/[0.01] border-t border-white/5">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-white/30 text-xs">
                          <th className="px-6 py-3 text-left font-medium">MADDE</th>
                          <th className="px-6 py-3 text-left font-medium">SUÇ</th>
                          <th className="px-6 py-3 text-right font-medium">SÜRE</th>
                          <th className="px-6 py-3 text-right font-medium">PARA</th>
                        </tr>
                      </thead>
                      <tbody>
                        {kategori.cezalar
                          .filter(c => !searchTerm || c.baslik.toLowerCase().includes(searchTerm.toLowerCase()) || c.madde.toLowerCase().includes(searchTerm.toLowerCase()))
                          .map((ceza) => (
                          <tr key={ceza.madde} className="border-t border-white/5 hover:bg-purple-500/5 transition-colors">
                            <td className="px-6 py-3 text-purple-400/70 font-mono text-xs">{ceza.madde}</td>
                            <td className="px-6 py-3 text-white/80">{ceza.baslik}</td>
                            <td className="px-6 py-3 text-right text-white/50">{ceza.sure}</td>
                            <td className="px-6 py-3 text-right text-white/50">{ceza.para}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredKanun.length === 0 && (
          <div className="text-center py-12 text-white/40">
            Sonuç bulunamadı.
          </div>
        )}
      </div>
    </div>
  );
};

export default DOJCezaKanunu;
