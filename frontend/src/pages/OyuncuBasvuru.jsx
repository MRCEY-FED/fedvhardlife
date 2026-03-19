import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, MessageSquare, Calendar, Send, CheckCircle, 
  AlertCircle, ArrowLeft, Gamepad2, Users, Shield, 
  HelpCircle, Target, Brain, Heart, AlertTriangle, BookOpen,
  Award, Star, Clock, FileText
} from 'lucide-react';

// Discord Webhook URL
const DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/1451884553429057599/JSPG1rPEfqOdxOoEv30EVMIFN3PCWVHyITei8AfliuOTWzyo0YmEzC8NZyqi_cI4yKT1';

const OyuncuBasvuru = () => {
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
      const kisiselBilgiler = `**👤 İsim:** ${formData.isim}\n**💬 Discord:** ${formData.discordId}\n**📧 E-posta:** ${formData.email}\n**🎂 Yaş:** ${formData.yas}\n**🎮 RP Deneyimi:** ${rpDeneyimMap[formData.rpDeneyim] || formData.rpDeneyim}\n**⏰ Uygunluk:** ${uygunlukMap[formData.uygunluk] || formData.uygunluk}`;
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
          isim: '', discordId: '', email: '', yas: '', rpDeneyim: '',
          oncekiSunucular: '', karakterHikayesi: '', neden: '', uygunluk: '',
          kurallarKabul: false, rdmCevap: '', vdmCevap: '', metagamingCevap: '',
          powergamingCevap: '', nlrCevap: '', fearRpCevap: '', failRpCevap: ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const rolSorulari = [
    { key: 'rdmCevap', title: 'ME/DO Emote Örneği', question: 'Karakter üzerinden bir /me ve /do emote örneği verin.' },
    { key: 'vdmCevap', title: 'Paket Teslim Senaryosu', question: 'Paket teslimatı yaparken birisi sizi soyuyor. Ne yaparsınız?' },
    { key: 'metagamingCevap', title: 'Polis Çevirmesi', question: 'Polisler sizi çeviriyor. Nasıl roleplay yaparsınız?' },
    { key: 'powergamingCevap', title: 'Darp Eden Kişi', question: 'Birisi sizi darp ediyor. Nasıl tepki verirsiniz?' },
    { key: 'nlrCevap', title: 'Mezarlık Senaryosu', question: 'Öldükten sonra mezarlıktan çıktınız. Olay yerini hatırlıyor musunuz?' },
    { key: 'fearRpCevap', title: 'Karakter Irkı/Aksanı', question: 'Karakterinizin ırkı ve aksanı nasıl? Örnek verin.' },
    { key: 'failRpCevap', title: 'RolePlay Nedir?', question: 'Sizce roleplay nedir? Kısaca açıklayın.' }
  ];

  return (
    <div className="min-h-screen bg-black">
      <section className="relative pt-20 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/10 via-black to-black" />
        
        <div className="relative max-w-5xl mx-auto">
          {/* Header - Minimal */}
          <Link to="/roster" className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-xl text-green-400 font-medium transition-all">
            <ArrowLeft className="w-4 h-4" />
            <span>Geri Dön</span>
          </Link>

          {/* Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Oyuncu Başvuru Formu
              </span>
            </h1>
            <p className="text-gray-400 text-sm">Tüm alanları doldurarak başvurunuzu tamamlayın</p>
          </div>

          {/* Success/Error Messages */}
          {submitStatus === 'success' && (
            <div className="mb-8 bg-green-500/10 border border-green-500/30 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <div>
                  <h3 className="text-green-400 font-bold">Başarılı!</h3>
                  <p className="text-gray-300 text-sm">Başvurunuz alındı. En kısa sürede değerlendirilecek.</p>
                </div>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-8 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-red-400" />
                <div>
                  <h3 className="text-red-400 font-bold">Hata!</h3>
                  <p className="text-gray-300 text-sm">Başvuru gönderilemedi. Lütfen tekrar deneyin.</p>
                </div>
              </div>
            </div>
          )}

          {/* Single Page Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Kişisel Bilgiler */}
            <div className="bg-gray-900/50 border border-green-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Kişisel Bilgiler</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">OOC / IC Adınız *</label>
                  <input type="text" name="isim" value={formData.isim} onChange={handleChange} required placeholder="Eric Federico / Berat" className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Discord ID *</label>
                  <input type="text" name="discordId" value={formData.discordId} onChange={handleChange} required placeholder="1372292741370875998" className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">E-posta *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="ornek@email.com" className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Yaşınız *</label>
                  <input type="number" name="yas" value={formData.yas} onChange={handleChange} required min="13" max="99" className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all" />
                </div>
              </div>
            </div>

            {/* RP Deneyimi */}
            <div className="bg-gray-900/50 border border-emerald-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Roleplay Deneyimi</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">RP Deneyiminiz *</label>
                  <select name="rpDeneyim" value={formData.rpDeneyim} onChange={handleChange} required className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all">
                    <option value="">Seçiniz</option>
                    <option value="yeni">🌱 Yeniyim (0-6 ay)</option>
                    <option value="orta">📈 Orta Seviye (6 ay - 2 yıl)</option>
                    <option value="deneyimli">⭐ Deneyimli (2+ yıl)</option>
                    <option value="profesyonel">👑 Profesyonel (5+ yıl)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Önceki RP Sunucuları</label>
                  <textarea name="oncekiSunucular" value={formData.oncekiSunucular} onChange={handleChange} rows={2} placeholder="Daha önce oynadığınız sunucular..." className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Karakter Hikayeniz *</label>
                  <textarea name="karakterHikayesi" value={formData.karakterHikayesi} onChange={handleChange} required rows={4} placeholder="Karakterinizin geçmişi, kişiliği, hedefleri..." className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none" />
                  <p className="text-gray-500 text-xs mt-1">{formData.karakterHikayesi.length} karakter</p>
                </div>
              </div>
            </div>

            {/* RP Soruları */}
            <div className="bg-gray-900/50 border border-purple-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Roleplay Soruları</h2>
              </div>
              <div className="space-y-4">
                {rolSorulari.map((soru, index) => (
                  <div key={soru.key}>
                    <label className="block text-gray-300 text-sm mb-2">
                      {index + 1}. {soru.title} *
                    </label>
                    <p className="text-gray-400 text-xs mb-2">{soru.question}</p>
                    <textarea name={soru.key} value={formData[soru.key]} onChange={handleChange} required rows={3} placeholder="Cevabınızı buraya yazın..." className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none" />
                  </div>
                ))}
              </div>
            </div>

            {/* Motivasyon */}
            <div className="bg-gray-900/50 border border-teal-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Motivasyon & Uygunluk</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Neden FED:V? *</label>
                  <textarea name="neden" value={formData.neden} onChange={handleChange} required rows={3} placeholder="FED:V'yi neden tercih ediyorsunuz?" className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all resize-none" />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm mb-2">Oyun Uygunluğunuz *</label>
                  <select name="uygunluk" value={formData.uygunluk} onChange={handleChange} required className="w-full bg-black/40 border border-gray-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all">
                    <option value="">Seçiniz</option>
                    <option value="az">⏰ 1-5 saat/hafta</option>
                    <option value="orta">⏰ 5-15 saat/hafta</option>
                    <option value="cok">⏰ 15-30 saat/hafta</option>
                    <option value="fulltime">⏰ 30+ saat/hafta</option>
                  </select>
                </div>
                <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl">
                  <input type="checkbox" name="kurallarKabul" checked={formData.kurallarKabul} onChange={handleChange} required className="mt-1 w-4 h-4 rounded border-gray-700 text-green-500 focus:ring-2 focus:ring-green-500/20" />
                  <label className="text-gray-300 text-sm">
                    Sunucu kurallarını okudum ve kabul ediyorum. *
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button type="submit" disabled={isSubmitting} className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:from-gray-600 disabled:to-gray-700 rounded-xl text-white font-bold shadow-xl transition-all duration-300 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Başvuruyu Gönder</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default OyuncuBasvuru;
