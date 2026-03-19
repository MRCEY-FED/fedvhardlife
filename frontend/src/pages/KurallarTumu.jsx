import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Menu, X, Scale } from 'lucide-react';

const KurallarTumu = () => {
  const [activeSection, setActiveSection] = useState('genel');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categories = [
    {
      id: 'genel',
      name: 'Genel Kurallar',
      kurallar: [
        { baslik: "Karakter Oluşturma", detay: "Karakter isimleri gerçekçi olmalı, ünlü kişi isimleri yasak. Karakter en az 16 yaşında olmalı. Ped karakter için yönetim onayı gerekli." },
        { baslik: "II. Karakter Kuralları", detay: "Karakterler arası iletişim, para/mal transferi yasak. İllegal karakter varsa yeni karakterle birliğe katılım yasak." },
        { baslik: "Ses Programı", detay: "Ses değiştirme programı kullanımı yönetim izni ile mümkün. Başvuruda belirtilmeli." },
        { baslik: "NPC Tutumu", detay: "NPC'ler hakkında 'yerli' demek yasak. Şehirde 6.1 milyon kişi yaşıyor varsayılır. NPC eylemleri rol sorumluluğu gerektirir." },
        { baslik: "IC ve OOC Kanıtlar", detay: "Video/ekran görüntüsü IC kanıt olarak kullanılabilir. Güvenlik kameraları prop olarak varsa kayıt var sayılır." },
        { baslik: "Rol Esnasında Çıkış", detay: "Rol devam ederken oyundan çıkmak yasak. Bağlantı koparsa tekrar girip rol sürdürülmeli." },
        { baslik: "Emote Kuralları", detay: "Emote'lar açık ve anlaşılır yazılmalı. /do'da yalan bilgi yasak. Kalıcı emote kullanımı önemli." },
        { baslik: "Kalıcı Hasar", detay: "Kalıcı hasar için izin gerekli. 3 emote sistemi: Geçici yara / Kalıcı yara / CK izni." },
        { baslik: "Araç Kullanma", detay: "Kaza rollerine girmek zorunlu. Tüm lastikler patladığında sürüş yasak. Araç takla atarsa kaza rolü gerekli." },
        { baslik: "Envanter Kuralları", detay: "Üzerinde olmayan eşyayı varmış gibi göstermek yasak. Sistemsel eşyalar farklı gösterilemez." },
        { baslik: "Sorgu ve Kodes", detay: "Polise Fear RP zorunlu değil ama mantıksız roller yasak. Sabıkalı karakterler ağır ceza alır." },
        { baslik: "Yönetim ve Cezalar", detay: "Yöneticiler rolü iptal edebilir. Şikayetler Discord ticket ile yapılır. 5 uyarı = süreli ban." },
        { baslik: "Müzik Kuralları", detay: "Türkçe şarkılar Lesce cover/dilinde olmalı. Boombox'tan çalan Türkçe = Lesce kabul edilir." },
        { baslik: "Sosyal Alan", detay: "Sosyal alanlara saldırmak yasak. Çatışmadan kaçıp sosyal bölgeye sığınmak yasak." },
        { baslik: "Silah ve Brawl", detay: "Anlaşmalı Brawl'da sadece yumruk/mele kullanılır. Ateşli silah yasak." },
        { baslik: "South Side", detay: "SS'ye 3'ten az polis girerse CK hakkı var. Taco ortak alan. Sivil öldürmek için sebep gerekli." }
      ]
    },
    {
      id: 'kiyafet',
      name: 'Kıyafet Kurallar',
      kurallar: [
        { baslik: "Karakter Oluşturma", detay: "Karakter isimleri gerçekçi olmalı, ünlü kişi isimleri yasak. Karakter en az 16 yaşında olmalı. Ped karakter için yönetim onayı gerekli." },
        { baslik: "II. Karakter Kuralları", detay: "Karakterler arası iletişim, para/mal transferi yasak. İllegal karakter varsa yeni karakterle birliğe katılım yasak." },
        { baslik: "Ses Programı", detay: "Ses değiştirme programı kullanımı yönetim izni ile mümkün. Başvuruda belirtilmeli." },
        { baslik: "NPC Tutumu", detay: "NPC'ler hakkında 'yerli' demek yasak. Şehirde 6.1 milyon kişi yaşıyor varsayılır. NPC eylemleri rol sorumluluğu gerektirir." },
        { baslik: "IC ve OOC Kanıtlar", detay: "Video/ekran görüntüsü IC kanıt olarak kullanılabilir. Güvenlik kameraları prop olarak varsa kayıt var sayılır." },
        { baslik: "Rol Esnasında Çıkış", detay: "Rol devam ederken oyundan çıkmak yasak. Bağlantı koparsa tekrar girip rol sürdürülmeli." },
        { baslik: "Emote Kuralları", detay: "Emote'lar açık ve anlaşılır yazılmalı. /do'da yalan bilgi yasak. Kalıcı emote kullanımı önemli." },
        { baslik: "Kalıcı Hasar", detay: "Kalıcı hasar için izin gerekli. 3 emote sistemi: Geçici yara / Kalıcı yara / CK izni." },
        { baslik: "Araç Kullanma", detay: "Kaza rollerine girmek zorunlu. Tüm lastikler patladığında sürüş yasak. Araç takla atarsa kaza rolü gerekli." },
        { baslik: "Envanter Kuralları", detay: "Üzerinde olmayan eşyayı varmış gibi göstermek yasak. Sistemsel eşyalar farklı gösterilemez." },
        { baslik: "Sorgu ve Kodes", detay: "Polise Fear RP zorunlu değil ama mantıksız roller yasak. Sabıkalı karakterler ağır ceza alır." },
        { baslik: "Yönetim ve Cezalar", detay: "Yöneticiler rolü iptal edebilir. Şikayetler Discord ticket ile yapılır. 5 uyarı = süreli ban." },
        { baslik: "Müzik Kuralları", detay: "Türkçe şarkılar Lesce cover/dilinde olmalı. Boombox'tan çalan Türkçe = Lesce kabul edilir." },
        { baslik: "Sosyal Alan", detay: "Sosyal alanlara saldırmak yasak. Çatışmadan kaçıp sosyal bölgeye sığınmak yasak." },
        { baslik: "Silah ve Brawl", detay: "Anlaşmalı Brawl'da sadece yumruk/mele kullanılır. Ateşli silah yasak." },
        { baslik: "South Side", detay: "SS'ye 3'ten az polis girerse CK hakkı var. Taco ortak alan. Sivil öldürmek için sebep gerekli." }
      ]
    },    
    {
      id: 'roleplay',
      name: 'Roleplay Terimleri',
      kurallar: [
        { baslik: "RDM", detay: "Sebepsiz öldürme yasak. İllegal bölgelerde bile önce diyalog gerekli." },
        { baslik: "VDM", detay: "Araçla kasıtlı çarpma/ezme yasak." },
        { baslik: "Metagaming", detay: "Oyun dışı bilgiyi oyunda kullanmak yasak (Discord, stream vb.)." },
        { baslik: "Powergaming", detay: "İmkansız eylemler veya karşı tarafa tepki şansı vermemek yasak." },
        { baslik: "Fear RP", detay: "Zorunlu değil ama 'Öldür ne olacak' derseniz karşı tarafın 1x CK hakkı var." },
        { baslik: "Revenge Kill", detay: "Öldükten sonra intikam yasak. 2 saat yaralı rolü zorunlu." },
        { baslik: "NLR", detay: "Ölünce önceki olaylar unutulur. Öldüğünüz yere 30 dk dönemezsiniz." },
        { baslik: "NON-RP", detay: "Gerçeklikten uzak, düşük kaliteli roller yasak. Rol check yasak." },
        { baslik: "Drive-By", detay: "Çatışma/hood baskınlarında serbest. Korkutma amaçlı olmalı." }
      ]
    },
    {
      id: 'ckpk',
      name: 'CK - PK Sistemi',
      kurallar: [
        { baslik: "CK/PK Genel", detay: "CK için Discord'da yetkili onayı gerekli. OOC sebeplerle CK/PK yasak." },
        { baslik: "CK Point", detay: "Fear RP yapılmazsa CK point alınır. 3x CK Point = Force CK (zorunlu)." }
      ]
    },
    {
      id: 'yasaklar',
      name: 'Yasaklar',
      kurallar: [
        { baslik: "Hile/Mod Menu", detay: "Her türlü hile, aimbot, wallhack = KALICI BAN." },
        { baslik: "Bug Exploit", detay: "Bug kullanarak avantaj sağlamak yasak. Bug bulunca yönetime bildirin." },
        { baslik: "Hesap Paylaşımı", detay: "Hesap paylaşımı, satışı, takası yasak." },
        { baslik: "RMT", detay: "Gerçek para ile oyun içi alım satım = KALICI BAN." },
        { baslik: "Combat Logging", detay: "Çatışma/tutuklama sırasında kasıtlı çıkış yasak." },
        { baslik: "Sunucu Reklamı", detay: "Başka FiveM sunucu reklamı = KALICI BAN." }
      ]
    },
    {
      id: 'polis',
      name: 'Legal Yönetmelik',
      kurallar: [
        { baslik: "Genel", detay: "Miranda hakları okunmalı. Üniformasız ihbara gidilmez. Suspect ateş etmeden ateş açılmaz." },
        { baslik: "Soygun", detay: "Air birimine ateş açılırsa dahil olabilir. Shotfire olmadan ateş yasak. PIT: 5dk, RAM: 10dk." },
        { baslik: "Orantısız Güç", detay: "Silah/kesici görülürse orantısız güç serbest. Copbait'te PIT/RAM serbest." }
      ]
    },
    {
      id: 'gang',
      name: 'Gang & Çete',
      kurallar: [
        { baslik: "Üye Sayısı", detay: "Minimum 7 üye ile açılır. Resmi savaşlarda her taraf max 15 kişi. Tanınmış mafya rolleri yasak." },
        { baslik: "Hood Savaşları", detay: "Hood baskını izinsiz yapılamaz. Polis baskınında siren zorunlu." },
        { baslik: "Gang vs Gang", detay: "Savaş ilanı Discord'dan yapılır. Geçerli IC sebep gerekli." }
      ]
    },
    {
      id: 'suc',
      name: 'Suç & Soygun',
      kurallar: [
        { baslik: "Soygun", detay: "Kişi sayısı sınırı var. İllegal bölgelerde bile diyalog gerekli. Maske zorunlu." },
        { baslik: "Gasp", detay: "Legal iş yapan kişiyi geçmiş olmadan soymak yasak. Sosyal bölgede gasp yasak." },
        { baslik: "Kaçırma", detay: "Mantıklı sebep gerekli. Maksimum 1 saat alıkonulabilir." }
      ]
    },
    {
      id: 'ekonomi',
      name: 'Ekonomi',
      kurallar: [
        { baslik: "Yasaklı Roller", detay: "Terörist, dini lider, seri katil rolleri yasak (yönetim izni hariç)." },
        { baslik: "Bug Abuse", detay: "Açık/hata bulunca yönetime bildirilmeli. Kullanmak = ban + varlık silme." }
      ]
    },
    {
      id: 'saglik',
      name: 'Sağlık & EMS',
      kurallar: [
        { baslik: "Genel", detay: "LSFMD güvenli bölge. Doktorlar saygısız hastayı reddedebilir." },
        { baslik: "Ölüm/Yaralanma", detay: "Vurulunca gerçekçi tepki verin. Anında kalkıp koşmak fail RP." },
        { baslik: "Hastane", detay: "Hastanede silah/kavga yasak. Hastane önü kamp yasak." }
      ]
    },
    {
      id: 'diger',
      name: 'Diğer Kurallar',
      kurallar: [
        { baslik: "Etkinlik", detay: "Etkinlik bölgesinde illegal rol yasak. Yüksek sesle konuşmak yasak." },
        { baslik: "Gayrimenkul", detay: "Standart: max 2 ev, VIP: max 4 ev. Ev basma için RP senaryosu gerekli." },
        { baslik: "Ticaret", detay: "LSPD/LSFMD üyeleri başka meslekte çalışamaz." },
        { baslik: "Destek", detay: "Ticket açarken sorunu net açıklayın. Yalan rapor cezalı." },
        { baslik: "BadCop/BadDoc", detay: "Sadece yönetim izniyle oynanır. Kimlik açığa çıkarsa CK olabilir." },
        { baslik: "Şive & Azınlık", detay: "Yöresel şive yasak, aksan serbest. Azınlık rollerde kültürel saygı zorunlu." }
      ]
    }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setSidebarOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (let i = categories.length - 1; i >= 0; i--) {
        const section = document.getElementById(categories[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(categories[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/images/kurallar-bg.jpg" 
          alt="" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/50 via-[#0a0a0f]/70 to-[#0a0a0f]" />
      </div>

      {/* Background gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Mobile Menu */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 p-2.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <div className="flex relative z-[2]">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-16 left-0 h-[calc(100vh-64px)] w-60 bg-white/[0.02] backdrop-blur-xl border-r border-white/5 overflow-y-auto transition-transform duration-300 z-40 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="p-4">
            <Link to="/roster" className="flex items-center gap-2 text-white/50 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Geri
            </Link>

            <nav className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                    activeSection === cat.id 
                      ? 'bg-purple-500/20 text-white border border-purple-500/30' 
                      : 'bg-white/[0.03] text-white/60 border border-transparent hover:bg-purple-500/10 hover:text-white hover:border-purple-500/20'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-white/5">
              <Link 
                to="/doj-ceza-kanunu" 
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm bg-white/[0.03] text-white/60 border border-transparent hover:bg-purple-500/10 hover:text-white hover:border-purple-500/20 transition-all duration-200"
              >
                <Scale className="w-4 h-4" />
                DOJ Ceza Kanunu
              </Link>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-h-screen relative">
          <div className="max-w-3xl mx-auto px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-16 text-center">
              {/* Icon Box */}
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-[0_0_40px_rgba(168,85,247,0.4)] mb-8">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              
              {/* Title */}
              <h1 className="text-5xl md:text-6xl font-black italic mb-4 bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text text-transparent tracking-wide drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                SUNUCU KURALLARI
              </h1>
              
              {/* Subtitle */}
              <p className="text-purple-300/60 text-lg mb-8">
                FED:V sunucusunda keyifli bir deneyim için kuralları inceleyin
              </p>
              
              {/* Stats */}
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="text-purple-300 font-medium">10 Kategori</span>
                </div>
                <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="text-purple-300 font-medium">80+ Kural</span>
                </div>
              </div>
            </div>

            {/* Glass container */}
            <div className="bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-2xl p-8">
              {categories.map((cat, catIndex) => (
                <section key={cat.id} id={cat.id} className={`scroll-mt-24 ${catIndex !== categories.length - 1 ? 'mb-12 pb-12 border-b border-white/5' : ''}`}>
                  <h2 className="text-xl font-semibold mb-8 text-center text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)] hover:drop-shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all duration-300 cursor-default">
                    {cat.name}
                  </h2>

                  <div className="space-y-6">
                    {cat.kurallar.map((kural, index) => (
                      <div key={index} className="group">
                        <h3 className="text-white font-medium mb-1.5 hover:text-purple-400 transition-colors duration-200 cursor-default">
                          {kural.baslik}
                        </h3>
                        <p className="text-white/50 text-[15px] leading-relaxed">{kural.detay}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </main>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
};

export default KurallarTumu;
