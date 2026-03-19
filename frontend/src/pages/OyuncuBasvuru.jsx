import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, MessageSquare, Calendar, Clock, FileText, Send, CheckCircle, 
  AlertCircle, ChevronLeft, Gamepad2, Users, Shield, ChevronRight, 
  HelpCircle, Target, Car, Brain, Zap, Heart, AlertTriangle, BookOpen,
  Sparkles, Award, Star
} from 'lucide-react';

// Discord Webhook URL - Doğrudan frontend'den gönderim
const DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/1451884553429057599/JSPG1rPEfqOdxOoEv30EVMIFN3PCWVHyITei8AfliuOTWzyo0YmEzC8NZyqi_cI4yKT1';

const OyuncuBasvuru = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  
  const [formData, setFormData] = useState({
    isim: '',
    discordId: '',
    email: '',
    yas: '',
    rpDeneyim: '',
    oncekiSunucular: '',
    karakterHikayesi: '',
    neden: '',
    uygunluk: '',
    kurallarKabul: false,
    // Rol Soruları
    rdmCevap: '',
    vdmCevap: '',
    metagamingCevap: '',
    powergamingCevap: '',
    nlrCevap: '',
    fearRpCevap: '',
    failRpCevap: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // RP Deneyim ve Uygunluk mapping
  const rpDeneyimMap = {
    "yeni": "🌱 Yeni (0-6 ay)",
    "orta": "📈 Orta Seviye (6 ay - 2 yıl)",
    "deneyimli": "⭐ Deneyimli (2+ yıl)",
    "profesyonel": "👑 Profesyonel (5+ yıl)"
  };

  const uygunlukMap = {
    "az": "⏰ 1-5 saat/hafta",
    "orta": "⏰ 5-15 saat/hafta",
    "cok": "⏰ 15-30 saat/hafta",
    "fulltime": "⏰ 30+ saat/hafta"
  };

  const truncateText = (text, maxLength = 400) => {
    if (!text) return "Belirtilmedi";
    if (text.length > maxLength) return text.substring(0, maxLength - 3) + "...";
    return text;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Kişisel bilgileri birleştir
      const kisiselBilgiler = `**👤 İsim:** ${formData.isim}\n**💬 Discord:** ${formData.discordId}\n**📧 E-posta:** ${formData.email}\n**🎂 Yaş:** ${formData.yas}\n**🎮 RP Deneyimi:** ${rpDeneyimMap[formData.rpDeneyim] || formData.rpDeneyim}\n**⏰ Uygunluk:** ${uygunlukMap[formData.uygunluk] || formData.uygunluk}`;

      // RP Bilgilerini birleştir
      const rpBilgileri = `**📍 Önceki Sunucular:**\n${truncateText(formData.oncekiSunucular, 300)}\n\n**📖 Karakter Hikayesi:**\n${truncateText(formData.karakterHikayesi, 400)}\n\n**❓ Neden FED:V?**\n${truncateText(formData.neden, 300)}`;

      const embed = {
        embeds: [{
          title: '🎮 YENİ OYUNCU BAŞVURUSU',
          description: 'Yeni bir oyuncu başvurusu alındı! Detaylar aşağıda:',
          color: 0x00FF00,
          fields: [
            { name: '━━━━━━━━━━━━━━━━━━━━━━', value: '**KİŞİSEL BİLGİLER**', inline: false },
            { name: '\u200b', value: kisiselBilgiler, inline: false },
            { name: '━━━━━━━━━━━━━━━━━━━━━━', value: '**RP BİLGİLERİ**', inline: false },
            { name: '\u200b', value: rpBilgileri.substring(0, 1024), inline: false },
            { name: '━━━━━━━━━━━━━━━━━━━━━━', value: '**ROL SORULARI**', inline: false },
            { name: '📝 Soru 1: ME/DO Emote Örneği', value: truncateText(formData.rdmCevap, 400), inline: false },
            { name: '📝 Soru 2: Paket Teslim Senaryosu', value: truncateText(formData.vdmCevap, 400), inline: false },
            { name: '📝 Soru 3: Polis Çevirmesi', value: truncateText(formData.metagamingCevap, 400), inline: false },
            { name: '📝 Soru 4: Darp Eden Kişi', value: truncateText(formData.powergamingCevap, 400), inline: false },
            { name: '📝 Soru 5: Mezarlık Senaryosu', value: truncateText(formData.nlrCevap, 400), inline: false },
            { name: '📝 Soru 6: Karakter Irkı/Aksanı', value: truncateText(formData.fearRpCevap, 400), inline: false },
            { name: '📝 Soru 7: RolePlay Nedir?', value: truncateText(formData.failRpCevap, 400), inline: false },
          ],
          timestamp: new Date().toISOString(),
          footer: { text: 'FED:V Oyuncu Başvuru Sistemi' }
        }]
      };

      const response = await fetch(DISCORD_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(embed)
      });

      if (response.ok || response.status === 204) {
        setSubmitStatus('success');
        setFormData({
          isim: '',
          discordId: '',
          email: '',
          yas: '',
          rpDeneyim: '',
          oncekiSunucular: '',
          karakterHikayesi: '',
          neden: '',
          uygunluk: '',
          kurallarKabul: false,
          rdmCevap: '',
          vdmCevap: '',
          metagamingCevap: '',
          powergamingCevap: '',
          nlrCevap: '',
          fearRpCevap: '',
          failRpCevap: ''
        });
        setCurrentStep(1);
      } else {
        throw new Error('Gönderilemedi');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const canProceedStep1 = formData.isim && formData.discordId && formData.email && formData.yas;
  const canProceedStep2 = formData.rpDeneyim && formData.karakterHikayesi;
  const canProceedStep3 = formData.rdmCevap && formData.vdmCevap && formData.metagamingCevap && 
                          formData.powergamingCevap && formData.nlrCevap && formData.fearRpCevap && formData.failRpCevap;
  const canSubmit = formData.neden && formData.uygunluk && formData.kurallarKabul;

  const steps = [
    { number: 1, title: 'Kişisel Bilgiler', icon: User },
    { number: 2, title: 'RP Deneyimi', icon: Gamepad2 },
    { number: 3, title: 'Rol Soruları', icon: HelpCircle },
    { number: 4, title: 'Motivasyon', icon: Target }
  ];

  const rolSorulari = [
    {
      key: 'rdmCevap',
      icon: Target,
      color: 'red',
      title: 'Emote Örneği Veriniz.',
      question: 'Birbiriyle bağlantılı 2 Adet ME / 2 Adet DO Emote Örneği Yazınız.',
      hint: '/me ve /do komutları, karakterin sözle ifade edemeyeceği animasyonların yetersiz kaldığı durumları anlatmak için kullanılır.'
    },
    {
      key: 'vdmCevap',
      icon: Car,
      color: 'orange',
      title: 'Bu senrayoda ki gidişatı kısaca açıkla.',
      question: 'Daha Önce Görmediğiniz Birisi Sizlere Bir Paket Verdi Ve Sizlerden Farklı Bir Yere Bu Paketi Götürüp Bırakmanızı İstedi. Ancak Bu Paketi Teslim Ederken İçine Bakmamanızı Tembihledi. Nasıl Tepki Verirsiniz Ve Rol Gidişatı Nasıl Olur?',
      hint: ''
    },
    {
      key: 'metagamingCevap',
      icon: Brain,
      color: 'purple',
      title: 'Bu senrayoda ki gidişatı kısaca açıkla.',
      question: 'Aracınızla şehir içerisinde seyahat ediyorsunuz. Üzeriniz de bir silah var, o silahı kaybederseniz başka silah alabilecek paranız da bulunmuyor. Keskin bir yerden döner dönmez bir an karşınıza bir polis çevirmesi çıkıyor. Polis, aracınızı sağa çekmeniz anlamında işaretler yapıyor. Buradan itibaren neler yaparsınız açıklayın?',
      hint: ''
    },
    {
      key: 'powergamingCevap',
      icon: Zap,
      color: 'yellow',
      title: 'Bu senrayoda ki gidişatı kısaca açıkla.',
      question: 'Daha Önce Sizi Darp Eden Birini Polisten Kaçarken Görüyorsunuz. Olaya Müdahale Etme İmkanınız Var. Nasıl Tepki Verirsiniz?',
      hint: ''
    },
    {
      key: 'nlrCevap',
      icon: Heart,
      color: 'pink',
      title: 'Bu senrayoda ki gidişatı kısaca açıkla.',
      question: 'Bir yakınınızı kaybediyorsunuz ve mezarlığa onu ziyaret etmeye gidiyorsunuz mezarlıkta hüzünlü bir şekilde oturmuş düşünürken arkanızdan eli bıçaklı bir adam size doğru yaklaşıyor. Nasıl Tepki Verirsiniz?',
      hint: ''
    },
    {
      key: 'fearRpCevap',
      icon: AlertTriangle,
      color: 'amber',
      title: 'Karakterin Özellikleri',
      question: 'Karakterinizin hangi ırka mensuptur ve herhangi bir aksanı varmı.',
      hint: ''
    },
    {
      key: 'failRpCevap',
      icon: AlertCircle,
      color: 'rose',
      title: 'Roleplay Sorusunu Cevaplayınız.',
      question: 'Sizce RolePlay nedir?',
      hint: ''
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      red: 'from-red-500/20 to-red-600/10 border-red-500/30 text-red-400',
      orange: 'from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-400',
      purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-400',
      yellow: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-400',
      pink: 'from-pink-500/20 to-pink-600/10 border-pink-500/30 text-pink-400',
      amber: 'from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400',
      rose: 'from-rose-500/20 to-rose-600/10 border-rose-500/30 text-rose-400'
    };
    return colors[color] || colors.purple;
  };

  // Başarılı gönderim sonrası tam sayfa gösterimi
  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-2xl shadow-green-500/40">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">🎉 Başvurunuz Alındı!</h1>
          <p className="text-gray-400 mb-6">Başvurunuz başarıyla gönderildi. En kısa sürede Discord üzerinden size dönüş yapılacaktır.</p>
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
            <p className="text-green-400 text-sm">Tahmini değerlendirme süresi: <span className="font-bold">24-48 saat</span></p>
          </div>
          <Link
            to="/roster"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-xl hover:scale-105 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            Geri Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-600/8 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[180px]" />
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-green-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.8; }
        }
        .animate-float { animation: float 8s ease-in-out infinite; }
      `}</style>

      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/roster" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-green-400 transition-all duration-300 mb-8 group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform duration-300" />
          <span className="group-hover:underline">Geri Dön</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl blur-xl opacity-50 animate-pulse" />
            <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl mb-6 shadow-2xl shadow-green-500/40">
              <Gamepad2 className="w-12 h-12 text-white" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
              FED:V Oyuncu Başvurusu
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            FED:V ailesine katılmak için başvuru formunu eksiksiz doldurun. 
            <span className="text-green-400 font-medium"> Başvurunuz özenle değerlendirilecektir.</span>
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto px-4">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex flex-col items-center">
                  <div 
                    className={`relative w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      currentStep >= step.number 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/40' 
                        : 'bg-gray-800/50 border-2 border-gray-700'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle className="w-7 h-7 text-white" />
                    ) : (
                      <step.icon className={`w-6 h-6 ${currentStep >= step.number ? 'text-white' : 'text-gray-500'}`} />
                    )}
                    {currentStep === step.number && (
                      <div className="absolute inset-0 rounded-2xl bg-green-400/20 animate-ping" />
                    )}
                  </div>
                  <span className={`mt-2 text-xs md:text-sm font-medium transition-colors ${
                    currentStep >= step.number ? 'text-green-400' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-1 mx-2 md:mx-4 rounded-full overflow-hidden bg-gray-800">
                    <div 
                      className={`h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500 ${
                        currentStep > step.number ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Success Message */}
        {submitStatus === 'success' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl flex items-start gap-4 animate-fadeIn">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-green-400 font-bold text-xl mb-2">🎉 Başvurunuz Alındı!</h3>
              <p className="text-gray-300">
                Başvurunuz başarıyla gönderildi. En kısa sürede Discord üzerinden sizinle iletişime geçeceğiz.
                <span className="block text-gray-500 text-sm mt-1">Ortalama değerlendirme süresi: 24-48 saat</span>
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {submitStatus === 'error' && (
          <div className="mb-8 p-6 bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-500/30 rounded-3xl flex items-start gap-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h3 className="text-red-400 font-bold text-xl mb-2">Bir Hata Oluştu!</h3>
              <p className="text-gray-300">
                Başvurunuz gönderilirken bir hata oluştu. Lütfen tekrar deneyin.
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="animate-fadeIn">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-xl border border-green-500/20 rounded-3xl p-6 md:p-10 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Kişisel Bilgiler</h2>
                    <p className="text-gray-400 text-sm">Temel iletişim bilgilerinizi girin</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* İsim */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3 group-focus-within:text-green-400 transition-colors">
                      <User className="w-4 h-4 inline mr-2" />
                      OOC / IC Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      name="isim"
                      value={formData.isim}
                      onChange={handleChange}
                      required
                      placeholder="örn: Eric Federico / Berat"
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-green-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300"
                    />
                  </div>

                  {/* Discord ID */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3 group-focus-within:text-green-400 transition-colors">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Discord ID *
                    </label>
                    <input
                      type="text"
                      name="discordId"
                      value={formData.discordId}
                      onChange={handleChange}
                      required
                      placeholder="örn: 1372292741370875998"
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-green-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300"
                    />
                  </div>

                  {/* Email */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3 group-focus-within:text-green-400 transition-colors">
                      <Mail className="w-4 h-4 inline mr-2" />
                      E-posta Adresi *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="ornek@email.com"
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-green-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300"
                    />
                  </div>

                  {/* Yaş */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3 group-focus-within:text-green-400 transition-colors">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Yaşınız *
                    </label>
                    <input
                      type="number"
                      name="yas"
                      value={formData.yas}
                      onChange={handleChange}
                      required
                      min="13"
                      max="99"
                      placeholder="Yaşınızı girin"
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-green-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: RP Experience */}
          {currentStep === 2 && (
            <div className="animate-fadeIn">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-6 md:p-10 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <Gamepad2 className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Roleplay Deneyimi</h2>
                    <p className="text-gray-400 text-sm">RP geçmişiniz ve karakteriniz hakkında bilgi verin</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* RP Deneyim */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3">
                      <Award className="w-4 h-4 inline mr-2" />
                      Roleplay Deneyiminiz *
                    </label>
                    <select
                      name="rpDeneyim"
                      value={formData.rpDeneyim}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-emerald-500/50 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-gray-900">Seçiniz</option>
                      <option value="yeni" className="bg-gray-900">🌱 Yeniyim (0-6 ay)</option>
                      <option value="orta" className="bg-gray-900">📈 Orta Seviye (6 ay - 2 yıl)</option>
                      <option value="deneyimli" className="bg-gray-900">⭐ Deneyimli (2+ yıl)</option>
                      <option value="profesyonel" className="bg-gray-900">👑 Profesyonel (5+ yıl)</option>
                    </select>
                  </div>

                  {/* Önceki Sunucular */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3">
                      <Users className="w-4 h-4 inline mr-2" />
                      Daha Önce Oynadığınız RP Sunucuları
                    </label>
                    <textarea
                      name="oncekiSunucular"
                      value={formData.oncekiSunucular}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Daha önce oynadığınız sunucuları yazın (varsa)"
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-emerald-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Karakter Hikayesi */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3">
                      <BookOpen className="w-4 h-4 inline mr-2" />
                      Karakter Hikayeniz *
                    </label>
                    <textarea
                      name="karakterHikayesi"
                      value={formData.karakterHikayesi}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Sunucuda oynayacağınız karakterinizin hikayesini anlatın. Geçmişi, kişiliği, hedefleri nedir? Detaylı bir şekilde açıklayın..."
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-emerald-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300 resize-none"
                    />
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-gray-500 text-xs">En az 100 karakter yazmanız önerilir.</p>
                      <p className={`text-xs ${formData.karakterHikayesi.length >= 100 ? 'text-green-400' : 'text-gray-500'}`}>
                        {formData.karakterHikayesi.length} karakter
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: RP Questions */}
          {currentStep === 3 && (
            <div className="animate-fadeIn space-y-6">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-6 md:p-10 shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <HelpCircle className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Roleplay Bilgi Testi</h2>
                    <p className="text-gray-400 text-sm">RP kuralları hakkındaki bilginizi ölçüyoruz</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-2xl p-4 mb-8">
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <p className="text-amber-200 text-sm">
                      <span className="font-semibold">Önemli:</span> Bu sorular başvurunuzun değerlendirilmesinde kritik rol oynar. 
                      Lütfen kendi bilginizle ve detaylı şekilde cevaplayın.
                    </p>
                  </div>
                </div>
              </div>

              {/* RP Questions Grid */}
              <div className="grid grid-cols-1 gap-6">
                {rolSorulari.map((soru, index) => (
                  <div 
                    key={soru.key}
                    className={`bg-gradient-to-br ${getColorClasses(soru.color).split(' ')[0]} ${getColorClasses(soru.color).split(' ')[1]} backdrop-blur-xl border ${getColorClasses(soru.color).split(' ')[2]} rounded-3xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300`}
                  >
                    <div className="flex items-start gap-4 mb-5">
                      <div className={`w-12 h-12 bg-gradient-to-br ${getColorClasses(soru.color).split(' ')[0].replace('/20', '')} ${getColorClasses(soru.color).split(' ')[1].replace('/10', '')} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <soru.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-gray-500 text-xs font-medium">Soru {index + 1}/7</span>
                        </div>
                        <h3 className={`text-lg font-bold ${getColorClasses(soru.color).split(' ')[3]}`}>
                          {soru.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-gray-200 mb-4 font-medium">{soru.question}</p>
                    
                    <textarea
                      name={soru.key}
                      value={formData[soru.key]}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Cevabınızı buraya yazın..."
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-gray-600 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/20 transition-all duration-300 resize-none"
                    />
                    
                    <div className="flex items-center gap-2 mt-3 text-gray-500 text-xs">
                      <HelpCircle className="w-3 h-3" />
                      <span>{soru.hint}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Motivation */}
          {currentStep === 4 && (
            <div className="animate-fadeIn">
              <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-xl border border-teal-500/20 rounded-3xl p-6 md:p-10 shadow-2xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/30">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Motivasyon & Uygunluk</h2>
                    <p className="text-gray-400 text-sm">Son adım! Neden FED:V'yi tercih ettiğinizi anlatın</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Neden FED:V */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3">
                      <Heart className="w-4 h-4 inline mr-2" />
                      Neden FED:V'ye Katılmak İstiyorsunuz? *
                    </label>
                    <textarea
                      name="neden"
                      value={formData.neden}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="FED:V'yi tercih etme nedeninizi ve sunucuya nasıl katkıda bulunabileceğinizi detaylı bir şekilde yazın..."
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-teal-500/50 rounded-xl py-4 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Uygunluk */}
                  <div className="group">
                    <label className="block text-gray-300 text-sm font-semibold mb-3">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Haftalık Oyun Uygunluğunuz *
                    </label>
                    <select
                      name="uygunluk"
                      value={formData.uygunluk}
                      onChange={handleChange}
                      required
                      className="w-full bg-black/40 border-2 border-gray-700 hover:border-teal-500/50 rounded-xl py-4 px-5 text-white focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-gray-900">Seçiniz</option>
                      <option value="az" className="bg-gray-900">⏰ Haftada 1-5 saat</option>
                      <option value="orta" className="bg-gray-900">🕐 Haftada 5-15 saat</option>
                      <option value="cok" className="bg-gray-900">🕑 Haftada 15-30 saat</option>
                      <option value="fulltime" className="bg-gray-900">🎮 Haftada 30+ saat</option>
                    </select>
                  </div>

                  {/* Kurallar Kabul */}
                  <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-2 border-green-500/30 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300">
                    <label className="flex items-start gap-4 cursor-pointer group">
                      <div className="relative mt-1">
                        <input
                          type="checkbox"
                          name="kurallarKabul"
                          checked={formData.kurallarKabul}
                          onChange={handleChange}
                          required
                          className="w-6 h-6 rounded-lg border-2 border-green-500/50 bg-black/40 text-green-500 focus:ring-green-500/30 focus:ring-offset-0 cursor-pointer appearance-none checked:bg-green-500 checked:border-green-500 transition-all duration-300"
                        />
                        {formData.kurallarKabul && (
                          <CheckCircle className="absolute inset-0 w-6 h-6 text-white pointer-events-none" />
                        )}
                      </div>
                      <div>
                        <span className="text-gray-200 font-medium group-hover:text-white transition-colors block mb-1">
                          Kuralları Okudum ve Kabul Ediyorum
                        </span>
                        <span className="text-gray-400 text-sm">
                          <Link to="/social-kurallar" className="text-green-400 hover:text-green-300 underline underline-offset-2">
                            FED:V Sunucu Kuralları
                          </Link>
                          'nı okudum ve kabul ediyorum. Kurallara uymadığım takdirde uygulanacak yaptırımları kabul ediyorum.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between pt-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all duration-300 border border-gray-700 hover:border-gray-600"
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Önceki Adım</span>
              </button>
            ) : (
              <div />
            )}
            
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !canProceedStep1) ||
                  (currentStep === 2 && !canProceedStep2) ||
                  (currentStep === 3 && !canProceedStep3)
                }
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 disabled:shadow-none"
              >
                <span>Sonraki Adım</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !canSubmit}
                className="group flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 disabled:shadow-none"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <span>Başvuruyu Gönder</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Info Note */}
          <div className="text-center pt-4">
            <p className="text-gray-500 text-sm">
              Başvurunuz 24-48 saat içinde değerlendirilecektir. Sonuç Discord üzerinden bildirilecektir.
            </p>
          </div>
        </form>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500/5 to-emerald-500/5 border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-500/40 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7 text-green-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Hızlı Değerlendirme</h3>
            <p className="text-gray-400 text-sm">24-48 saat içinde yanıt alırsınız</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20 rounded-2xl p-6 text-center hover:border-emerald-500/40 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Shield className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Güvenli Topluluk</h3>
            <p className="text-gray-400 text-sm">Toksik olmayan, saygılı ortam</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border border-teal-500/20 rounded-2xl p-6 text-center hover:border-teal-500/40 transition-all duration-300 group">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7 text-teal-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Aktif Topluluk</h3>
            <p className="text-gray-400 text-sm">7/24 aktif oyuncular ve etkinlikler</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OyuncuBasvuru;
