import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Crown, X, ChevronLeft, ChevronRight, Star, DollarSign, Gauge, Settings } from 'lucide-react';

const VipAraclarLuks = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const araclar = [
    {
      id: 1,
      isim: "BMW X7",
      resim: "/images/aclassarac/2ncsx7.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "2ncsx7",
      yildiz: 4
    },
    {
      id: 2,
      isim: "BMW 760i",
      resim: "/images/aclassarac/17m760i.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "17m760i",
      yildiz: 4
    },
    {
      id: 3,
      isim: "Lamborghini Huracán Performante",
      resim: "/images/aclassarac/18performante.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "18performante",
      yildiz: 4
    },
    {
      id: 4,
      isim: "2020 BMW Alpina XB7 (G07)",
      resim: "/images/aclassarac/20xb7.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "20xb7",
      yildiz: 4
    },    
    {
      id: 5,
      isim: "2022 McLaren Artura",
      resim: "/images/aclassarac/22arturac.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4500₺",
      hiz: "250 - 280 km/h",
      motor: "22arturac",
      yildiz: 4
    },
    {
      id: 6,
      isim: "2022 Mercedes-AMG G63",
      resim: "/images/aclassarac/22g63.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "22g63",
      yildiz: 4
    },
    {
      id: 7,
      isim: "2022 BMW M5 CS (F90)",
      resim: "/images/aclassarac/22m5.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "22m5",
      yildiz: 4
    }, 
    {
      id: 8,
      isim: "2016 Porsche 911 GT3 RS (991.1)",
      resim: "/images/aclassarac/911gtrs.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "911gtrs",
      yildiz: 4
    },
    {
      id: 9,
      isim: "2021 Porsche 911 Turbo S (992)",
      resim: "/images/aclassarac/911turbos.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "911turbos",
      yildiz: 4
    },
    {
      id: 10,
      isim: "2020 Lamborghini Huracán EVO RWD",
      resim: "/images/aclassarac/1016rwdevo.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3800₺",
      hiz: "250 - 280 km/h",
      motor: "1016rwdevo",
      yildiz: 4
    },
    {
      id: 11,
      isim: "2019 Lamborghini Urus",
      resim: "/images/aclassarac/1016urus.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "1016urus",
      yildiz: 4
    },    
    {
      id: 12,
      isim: "2018 Mercedes-Maybach S650 Pullman",
      resim: "/images/aclassarac/2018s650p.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "2018s650p",
      yildiz: 4
    },
    {
      id: 13,
      isim: "Bugatti Chiron",
      resim: "/images/aclassarac/2019chiron.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3300₺",
      hiz: "250 - 280 km/h",
      motor: "2019chiron",
      yildiz: 4
    },
    {
      id: 14,
      isim: "Mercedes-AMG CLA 45 S",
      resim: "/images/aclassarac/2020cla45s.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "2020cla45s",
      yildiz: 4
    },   
    {
      id: 15,
      isim: "Jeep Wrangler",
      resim: "/images/aclassarac/2022jeep.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "2022jeep",
      yildiz: 4
    },
    {
      id: 16,
      isim: "Jeep Grand Cherokee Trackhawk",
      resim: "/images/aclassarac/abhawk.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "abhawk",
      yildiz: 4
    },
    {
      id: 17,
      isim: "Koenigsegg Agera RS",
      resim: "/images/aclassarac/agerars.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "agerars",
      yildiz: 4
    },
    {
      id: 18,
      isim: "BMW Alpina B7",
      resim: "/images/aclassarac/alpinab7.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "alpinab7",
      yildiz: 4
    },    
    {
      id: 19,
      isim: "Mercedes-AMG GT Black Series",
      resim: "/images/aclassarac/amggtrlight.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "amggtrlight",
      yildiz: 4
    },
    {
      id: 20,
      isim: "Audi RS 8 Avant",
      resim: "/images/aclassarac/audirs8.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "audirs8",
      yildiz: 4
    },
    {
      id: 21,
      isim: "BMW X7 (G07)",
      resim: "/images/aclassarac/bmwg07.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "bmwg07",
      yildiz: 4
    },   
    {
      id: 22,
      isim: "Chevrolet Corvette C8 (Stingray)",
      resim: "/images/aclassarac/c8.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "c8",
      yildiz: 4
    },
    {
      id: 23,
      isim: "Mercedes-Benz C63 AMG Coupe (W205)",
      resim: "/images/aclassarac/c63hr.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "c63hr",
      yildiz: 4
    },
    {
      id: 24,
      isim: "Mercedes-Benz C63 AMG S Cabriolet (A205)",
      resim: "/images/aclassarac/c63scpd.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "c63scpd",
      yildiz: 4
    },
    {
      id: 25,
      isim: "Porsche Cayenne",
      resim: "/images/aclassarac/cayen19.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "cayen19",
      yildiz: 4
    },    
    {
      id: 26,
      isim: "Porsche Cayenne Turbo (PO536)",
      resim: "/images/aclassarac/cayennemecqq.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "cayennemecqq",
      yildiz: 4
    },
    {
      id: 27,
      isim: "Mansory Centuria",
      resim: "/images/aclassarac/centuria.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "centuria",
      yildiz: 4
    },
    {
      id: 28,
      isim: "Bugatti Chiron",
      resim: "/images/aclassarac/chironspeedhunter.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "chironspeedhunter",
      yildiz: 4
    },   
    {
      id: 29,
      isim: "Bugatti Chiron Super Sport 300+",
      resim: "/images/aclassarac/chironsupersport22.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "chironsupersport22",
      yildiz: 4
    },
    {
      id: 30,
      isim: "BMW M4 Competition (G82)",
      resim: "/images/aclassarac/ckbmwm4offwhite.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "ckbmwm4offwhite",
      yildiz: 4
    },
    {
      id: 31,
      isim: "Alfa Romeo Stelvio Quadrifoglio",
      resim: "/images/aclassarac/ckdrivingschool.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "ckdrivingschool",
      yildiz: 4
    },
    {
      id: 32,
      isim: "Mercedes-Benz CLS (C257)",
      resim: "/images/aclassarac/cls19.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "cls19",
      yildiz: 4
    },    
    {
      id: 33,
      isim: "Rolls-Royce Dawn Onyx Concept",
      resim: "/images/aclassarac/dawnonyx.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3400₺",
      hiz: "250 - 280 km/h",
      motor: "dawnonyx",
      yildiz: 4
    },
    {
      id: 34,
      isim: "Dodge Challenger SRT Demon",
      resim: "/images/aclassarac/demon.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "demon",
      yildiz: 4
    },
    {
      id: 35,
      isim: "Bugatti Chiron Liberty",
      resim: "/images/aclassarac/DLI8.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "DLI8",
      yildiz: 4
    },   
    {
      id: 36,
      isim: "Ferrari LaFerrari",
      resim: "/images/aclassarac/DLLAF.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "DLLAF",
      yildiz: 4
    },
    {
      id: 37,
      isim: "Ubermacht Cypher",
      resim: "/images/aclassarac/DLM2.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "DLM2",
      yildiz: 4
    },
    {
      id: 38,
      isim: "Cypher Ubermacht Rebla GTS",
      resim: "/images/aclassarac/DLZ4.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "DLZ4",
      yildiz: 4
    },
    {
      id: 39,
      isim: "Benefactor Schlagen GT",
      resim: "/images/aclassarac/dvc63darwin.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "dvc63darwin",
      yildiz: 4
    },    
    {
      id: 40,
      isim: "Mercedes-AMG E63s",
      resim: "/images/aclassarac/e63s.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "e63s",
      yildiz: 4
    },
    {
      id: 41,
      isim: "Dewbauchee Vagner",
      resim: "/images/aclassarac/eve.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "eve",
      yildiz: 4
    },
    {
      id: 42,
      isim: "Grotti Itali GTO Stinger TT",
      resim: "/images/aclassarac/f12rp.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "f12rp",
      yildiz: 4
    },   
    {
      id: 43,
      isim: "Toyota Supra MK4",
      resim: "/images/aclassarac/fnfmk4.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3300₺",
      hiz: "250 - 280 km/h",
      motor: "fnfmk4",
      yildiz: 4
    },
    {
      id: 44,
      isim: "Jaguar F-Pace",
      resim: "/images/aclassarac/fpaceprior.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "fpaceprior",
      yildiz: 4
    },
    {
      id: 45,
      isim: "Ferrari FXX-K Evo",
      resim: "/images/aclassarac/fxxkevo.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "fxxkevo",
      yildiz: 4
    },
    {
      id: 46,
      isim: "Mercedes-AMG G63",
      resim: "/images/aclassarac/g63.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "g63",
      yildiz: 4
    },    
    {
      id: 47,
      isim: "Mercedes-AMG G63C",
      resim: "/images/aclassarac/g63c.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "5000₺",
      hiz: "250 - 280 km/h",
      motor: "g63c",
      yildiz: 4
    },
    {
      id: 48,
      isim: "Mercedes-AMG G63SAM",
      resim: "/images/aclassarac/g63sam.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "g63sam",
      yildiz: 4
    },
    {
      id: 49,
      isim: "Mercedes-AMG G65",
      resim: "/images/aclassarac/g65.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "g65",
      yildiz: 4
    },   
    {
      id: 50,
      isim: "BMW 1 Serisi (F40)",
      resim: "/images/aclassarac/g81hr.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "g81hr",
      yildiz: 4
    },
    {
      id: 51,
      isim: "Mercedes-Benz G-Class Brabus G700",
      resim: "/images/aclassarac/g700brabusretuned.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "g700brabusretuned",
      yildiz: 4
    },
    {
      id: 52,
      isim: "Mercedes-Benz G-Class Brabus G900 6x6",
      resim: "/images/aclassarac/g900przemo6x6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "g900przemo6x6",
      yildiz: 4
    },
    {
      id: 53,
      isim: "Koenigsegg Gemera",
      resim: "/images/aclassarac/gemera.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "gemera",
      yildiz: 4
    },    
    {
      id: 54,
      isim: "Alfa Romeo Giulia Quadrifoglio",
      resim: "/images/aclassarac/giulia_2021.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "giulia_2021",
      yildiz: 4
    },
    {
      id: 55,
      isim: "GMC Hummer EV",
      resim: "/images/aclassarac/gmcev2.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "gmcev2",
      yildiz: 4
    },
    {
      id: 56,
      isim: "Mitsubishi Eclipse GSX",
      resim: "/images/aclassarac/godz95gsx.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "godz95gsx",
      yildiz: 4
    },   
    {
      id: 57,
      isim: "Dodge Charger SRT Hellcat",
      resim: "/images/aclassarac/godzdriftcat.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "godzdriftcat",
      yildiz: 4
    },
    {
      id: 58,
      isim: "RAM TRX 6x6",
      resim: "/images/aclassarac/godzramtrx6x6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "godzramtrx6x6",
      yildiz: 4
    },
    {
      id: 59,
      isim: "Porsche GT2RS",
      resim: "/images/aclassarac/gt2rs.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "gt2rs",
      yildiz: 4
    },
    {
      id: 60,
      isim: "Porsche 911 GT3 RS",
      resim: "/images/aclassarac/gt3hycade.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "gt3hycade",
      yildiz: 4
    },    
    {
      id: 61,
      isim: "Porsche 911 GT3",
      resim: "/images/aclassarac/gt3demon.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "gt3demon",
      yildiz: 4
    },
    {
      id: 62,
      isim: "Porsche 911 GT3 Hycade",
      resim: "/images/aclassarac/gt3hycade.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "gt3hycade",
      yildiz: 4
    },
    {
      id: 63,
      isim: "Mercedes-AMG GT 63 S",
      resim: "/images/aclassarac/gt63.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "gt63",
      yildiz: 4
    },   
    {
      id: 64,
      isim: "Ferrari LaFerrari 2",
      resim: "/images/aclassarac/gta5rp_veh_ferrari19.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "gta5rp_veh_ferrari19",
      yildiz: 4
    },
    {
      id: 65,
      isim: "Nissan GT-R (R35)",
      resim: "/images/aclassarac/gtrh.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "gtrh",
      yildiz: 4
    },
    {
      id: 66,
      isim: "Hummer H2",
      resim: "/images/aclassarac/h2m.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "h2m",
      yildiz: 4
    },
    {
      id: 67,
      isim: "Dodge Charger Hellcat",
      resim: "/images/aclassarac/hellcatf9.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "hellcatf9",
      yildiz: 4
    },    
    {
      id: 68,
      isim: "Dodge Challenger Hellcat",
      resim: "/images/aclassarac/hellcatlb.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "hellcatlb",
      yildiz: 4
    },
    {
      id: 69,
      isim: "Audi RS6 Hycade",
      resim: "/images/aclassarac/hycaders6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "hycaders6",
      yildiz: 4
    },
    {
      id: 70,
      isim: "Lamborghini Urus Hycade",
      resim: "/images/aclassarac/hycadeurus.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "hycadeurus",
      yildiz: 4
    },   
    {
      id: 71,
      isim: "Lamborghini Impronta",
      resim: "/images/aclassarac/impronta4.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "impronta4",
      yildiz: 4
    },
    {
      id: 72,
      isim: "Koenigsegg Jesko",
      resim: "/images/aclassarac/jes21.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "jes21",
      yildiz: 4
    },
    {
      id: 73,
      isim: "Lamborghini Urus",
      resim: "/images/aclassarac/keyrus.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "keyrus",
      yildiz: 4
    },
    {
      id: 74,
      isim: "Dodge Charger",
      resim: "/images/aclassarac/kgjoker.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "kgjoker",
      yildiz: 4
    },    
    {
      id: 75,
      isim: "Rolls-Royce Cullinan",
      resim: "/images/aclassarac/kln.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "kln",
      yildiz: 4
    },
    {
      id: 76,
      isim: "Lamborghini Huracán Spyder",
      resim: "/images/aclassarac/lbperfs.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "lbperfs",
      yildiz: 4
    },
    {
      id: 77,
      isim: "Nissan GT-R (R35)",
      resim: "/images/aclassarac/lbwk35.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "lbwk35",
      yildiz: 4
    },
    {
      id: 78,
      isim: "BMW M3 (G80)",
      resim: "/images/aclassarac/m3g80.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m3g80",
      yildiz: 4
    },
    {
      id: 79,
      isim: "BMW 3 Serisi (F30)",
      resim: "/images/aclassarac/m3s.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m3s",
      yildiz: 4
    },
    {
      id: 80,
      isim: "BMW M4 (F82)",
      resim: "/images/aclassarac/m4c.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "m4c",
      yildiz: 4
    },   
    {
      id: 81,
      isim: "BMW M4 (G82)",
      resim: "/images/aclassarac/m4cc.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m4cc",
      yildiz: 4
    },
    {
      id: 82,
      isim: "BMW M4 (F82)",
      resim: "/images/aclassarac/m4f82.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m4f82",
      yildiz: 4
    },
    {
      id: 83,
      isim: "BMW M4 (G82)",
      resim: "/images/aclassarac/m4speedhunter.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m4speedhunter",
      yildiz: 4
    },
    {
      id: 84,
      isim: "BMW M4 Liberty Walk (F82)",
      resim: "/images/aclassarac/m4lb2.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "m4lb2",
      yildiz: 4
    },    
    {
      id: 85,
      isim: "BMW M5 CS",
      resim: "/images/aclassarac/m5cs22.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3800₺",
      hiz: "250 - 280 km/h",
      motor: "m5cs22",
      yildiz: 4
    },
    {
      id: 86,
      isim: "Ford Mustang Mach 1",
      resim: "/images/aclassarac/mach1.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "mach1",
      yildiz: 4
    },
    {
      id: 87,
      isim: "Ford Mustang Mach-E",
      resim: "/images/aclassarac/machewb.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3300₺",
      hiz: "250 - 280 km/h",
      motor: "machewb",
      yildiz: 4
    },   
    {
      id: 88,
      isim: "BMW X7 Manhart",
      resim: "/images/aclassarac/manhartx7.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "manhartx7",
      yildiz: 4
    },
    {
      id: 89,
      isim: "Lamborghini Countach Mansory",
      resim: "/images/aclassarac/manscountach.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "manscountach",
      yildiz: 4
    },
    {
      id: 90,
      isim: "McLaren GT Mansory",
      resim: "/images/aclassarac/mansgt.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "mansgt",
      yildiz: 4
    },
    {
      id: 91,
      isim: "Porsche Panamera",
      resim: "/images/aclassarac/manspana.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "manspana",
      yildiz: 4
    },    
    {
      id: 92,
      isim: "Audi RS6",
      resim: "/images/aclassarac/mansrs6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "mansrs6",
      yildiz: 4
    },
    {
      id: 93,
      isim: "Ford Mustang Shelby Super Snake",
      resim: "/images/aclassarac/manssupersnake.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "manssupersnake",
      yildiz: 4
    },
    {
      id: 94,
      isim: "Lamborghini Urus",
      resim: "/images/aclassarac/mansurus.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "mansurus",
      yildiz: 4
    },   
    {
      id: 95,
      isim: "Mercedes-Maybach S-Class",
      resim: "/images/aclassarac/maybach.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "maybach",
      yildiz: 4
    },
    {
      id: 96,
      isim: "Mercedes-Maybach G 600 Pullman",
      resim: "/images/aclassarac/mayg600p.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "mayg600p",
      yildiz: 4
    },
    {
      id: 97,
      isim: "Mercedes-AMG C63 S",
      resim: "/images/aclassarac/mercec63s.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "mercec63s",
      yildiz: 4
    },
    {
      id: 98,
      isim: "McLaren P1",
      resim: "/images/aclassarac/neonp1.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "neonp1",
      yildiz: 4
    },    
    {
      id: 99,
      isim: "Nissan Titan (2017)",
      resim: "/images/aclassarac/nissantitan17.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "nissantitan17",
      yildiz: 4
    },
    {
      id: 100,
      isim: "Dodge Nitro",
      resim: "/images/aclassarac/nitro9.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "nitro9",
      yildiz: 4
    },
    {
      id: 101,
      isim: "Cadillac CTS-V",
      resim: "/images/aclassarac/nm_cstv.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "nm_cstv",
      yildiz: 4
    },   
    {
      id: 102,
      isim: "Acura NSX (2017)",
      resim: "/images/aclassarac/nsx17.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "nsx17",
      yildiz: 4
    },
    {
      id: 103,
      isim: "Lamborghini Huracán STO",
      resim: "/images/aclassarac/ocnetrongt.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "ocnetrongt",
      yildiz: 4
    },
    {
      id: 104,
      isim: "McLaren P1 Liberty Walk",
      resim: "/images/aclassarac/p1wlbk.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "p1wlbk",
      yildiz: 4
    },
    {
      id: 105,
      isim: "Porsche 911 (992)",
      resim: "/images/aclassarac/porsche911speedhunter.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3400₺",
      hiz: "250 - 280 km/h",
      motor: "porsche911speedhunter",
      yildiz: 4
    },    
    {
      id: 106,
      isim: "Audi Q8 Hycade",
      resim: "/images/aclassarac/q8hycade.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "q8hycade",
      yildiz: 4
    },
    {
      id: 107,
      isim: "Nissan GT-R (R35)",
      resim: "/images/aclassarac/r35secret.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3600₺",
      hiz: "250 - 280 km/h",
      motor: "r35secret",
      yildiz: 4
    },
    {
      id: 108,
      isim: "Dodge Challenger Raid",
      resim: "/images/aclassarac/raid.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3700₺",
      hiz: "250 - 280 km/h",
      motor: "raid",
      yildiz: 4
    },   
    {
      id: 109,
      isim: "RAM TRX 6x6",
      resim: "/images/aclassarac/ramtrx6x6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "ramtrx6x6",
      yildiz: 4
    },
    {
      id: 110,
      isim: "Rolls-Royce Cullinan",
      resim: "/images/aclassarac/rculi.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rculi",
      yildiz: 4
    },
    {
      id: 111,
      isim: "Dodge Charger",
      resim: "/images/aclassarac/rmodcharger.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodcharger",
      yildiz: 4
    },
    {
      id: 112,
      isim: "Mercedes-AMG E63 S",
      resim: "/images/aclassarac/rmode63s.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmode63s",
      yildiz: 4
    },    
    {
      id: 113,
      isim: "Mercedes-AMG G65",
      resim: "/images/aclassarac/rmodg65.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodg65",
      yildiz: 4
    },
    {
      id: 114,
      isim: "Mercedes-AMG GT63",
      resim: "/images/aclassarac/rmodgt63.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodgt63",
      yildiz: 4
    },
    {
      id: 115,
      isim: "Nissan GT-R (R35)",
      resim: "/images/aclassarac/rmodgtr.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3800₺",
      hiz: "250 - 280 km/h",
      motor: "rmodgtr",
      yildiz: 4
    },   
    {
      id: 116,
      isim: "Jeep Wrangler",
      resim: "/images/aclassarac/rmodjeepg.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodjeepg",
      yildiz: 4
    },
    {
      id: 117,
      isim: "Ford Mustang",
      resim: "/images/aclassarac/rmodmustang.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodmustang",
      yildiz: 4
    },
    {
      id: 118,
      isim: "McLaren P1 GTR",
      resim: "/images/aclassarac/rmodp1gtr.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "rmodp1gtr",
      yildiz: 4
    },
    {
      id: 119,
      isim: "Pagani Huayra",
      resim: "/images/aclassarac/rmodpagani.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodpagani",
      yildiz: 4
    },    
    {
      id: 120,
      isim: "Audi R8",
      resim: "/images/aclassarac/rmodr8alpil.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodr8alpil",
      yildiz: 4
    },
    {
      id: 121,
      isim: "Audi R8 C",
      resim: "/images/aclassarac/rmodr8c.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodr8c",
      yildiz: 4
    },
    {
      id: 122,
      isim: "Nissan Skyline GT-R R34",
      resim: "/images/aclassarac/rmodskyline34.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodskyline34",
      yildiz: 4
    },   
    {
      id: 123,
      isim: "Lamborghini Aventador SVJ",
      resim: "/images/aclassarac/rmodsvj.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3800₺",
      hiz: "250 - 280 km/h",
      motor: "rmodsvj",
      yildiz: 4
    },
    {
      id: 124,
      isim: "BMW X6 M",
      resim: "/images/aclassarac/rmodx6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodx6",
      yildiz: 4
    },
    {
      id: 125,
      isim: "Chevrolet Camaro ZL1", 
      resim: "/images/aclassarac/rmodzl1.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodzl1",
      yildiz: 4
    },
    {
      id: 126,
      isim: "Rolls-Royce Cullinan 6x6",
      resim: "/images/aclassarac/rolls6x6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "rolls6x6",
      yildiz: 4
    },    
    {
      id: 127,
      isim: "Mercedes-AMG S63 Coupe",
      resim: "/images/aclassarac/s63msc.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "s63msc",
      yildiz: 4
    },
    {
      id: 128,
      isim: "Nissan Silvia S15",
      resim: "/images/aclassarac/s15lunar.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "s15lunar",
      yildiz: 4
    },
    {
      id: 129,
      isim: "Audi RS7 Widebody",
      resim: "/images/aclassarac/rs7c821.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rs7c821",
      yildiz: 4
    },   
    {
      id: 130,
      isim: "Audi RS7 Sportback",
      resim: "/images/aclassarac/rs7wide.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rs7wide",
      yildiz: 4
    },
    {
      id: 131,
      isim: "Audi RS6 Avant (C7)",
      resim: "/images/aclassarac/rs615.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "rs615",
      yildiz: 4
    },
    {
      id: 132,
      isim: "Audi RS6 Avant (C8)",
      resim: "/images/aclassarac/rs6rabt20.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "rs6rabt20",
      yildiz: 4
    },
    {
      id: 133,
      isim: "McLaren Senna",
      resim: "/images/aclassarac/senna.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "senna",
      yildiz: 4
    },    
    {
      id: 134,
      isim: "Dodge Ram TRX",
      resim: "/images/aclassarac/trx.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "trx",
      yildiz: 4
    },
    {
      id: 135,
      isim: "Tesla Model S",
      resim: "/images/aclassarac/teslapd.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "teslapd",
      yildiz: 4
    },
    {
      id: 136,
      isim: "Ford F-150 Raptor 10x10",
      resim: "/images/aclassarac/sema10x10.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "sema10x10",
      yildiz: 4
    },   
    {
      id: 137,
      isim: "Porsche Panamera (Techart)",
      resim: "/images/aclassarac/techart17.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "techart17",
      yildiz: 4
    },
    {
      id: 138,
      isim: "Lamborghini Sián FKP 37",
      resim: "/images/aclassarac/sinacp.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "sinacp",
      yildiz: 4
    },
    {
      id: 139,
      isim: "Lamborghini Urus Limo",
      resim: "/images/aclassarac/Urus_Stretch_6.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "Urus_Stretch_6",
      yildiz: 4
    },
    {
      id: 140,
      isim: "Lamborghini Huracán STO",
      resim: "/images/aclassarac/ttsto.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "5000₺",
      hiz: "250 - 280 km/h",
      motor: "ttsto",
      yildiz: 4
    },    
    {
      id: 141,
      isim: "Lamborghini Urus",
      resim: "/images/aclassarac/urusbeastedit.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "urusbeastedit",
      yildiz: 4
    },
    {
      id: 142,
      isim: "Mansory Venatus Urus",
      resim: "/images/aclassarac/venatus.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "venatus",
      yildiz: 4
    },
    {
      id: 143,
      isim: "Mercedes-Benz S-Class (W222)",
      resim: "/images/aclassarac/waldw222.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "waldw222",
      yildiz: 4
    },
    {
      id: 144,
      isim: "Rolls-Royce Wraith",
      resim: "/images/aclassarac/wraith.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3200₺",
      hiz: "250 - 280 km/h",
      motor: "wraith",
      yildiz: 4
    },
    {
      id: 145,
      isim: "BMW X6 M",
      resim: "/images/aclassarac/x6wz.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "4000₺",
      hiz: "250 - 280 km/h",
      motor: "x6wz",
      yildiz: 4
    }, 
    {
      id: 146,
      isim: "Nissan GT-R (R35) 2",
      resim: "/images/aclassarac/zlay_gtz35.png",
      aciklama: "Lüks ve dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3500₺",
      hiz: "250 - 280 km/h",
      motor: "zlay_gtz35",
      yildiz: 4
    }                                                                     
  ];

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedImage(araclar[index]);
  };

  const closeModal = () => setSelectedImage(null);
  const nextImage = () => { const i = (currentIndex + 1) % araclar.length; setCurrentIndex(i); setSelectedImage(araclar[i]); };
  const prevImage = () => { const i = (currentIndex - 1 + araclar.length) % araclar.length; setCurrentIndex(i); setSelectedImage(araclar[i]); };

  return (
    <div className="min-h-screen bg-black">
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={closeModal}>
          <button onClick={closeModal} className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><X className="w-6 h-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronRight className="w-6 h-6" /></button>
          <div className="max-w-5xl w-full bg-gradient-to-br from-gray-900 to-black border border-amber-500/30 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[50vh]"><img src={selectedImage.resim} alt={selectedImage.isim} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" /></div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4"><h2 className="text-3xl font-bold text-white">{selectedImage.isim}</h2><div className="flex items-center gap-1">{[...Array(selectedImage.yildiz)].map((_, i) => (<Star key={i} className="w-5 h-5 text-amber-400 fill-current" />))}</div></div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedImage.aciklama}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-center"><Gauge className="w-6 h-6 text-amber-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Max Hız</p><p className="text-white font-bold text-lg">{selectedImage.hiz}</p></div>
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-center"><Settings className="w-6 h-6 text-amber-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Motor Kodu</p><p className="text-white font-bold text-lg">{selectedImage.motor}</p></div>
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-center"><DollarSign className="w-6 h-6 text-amber-400 mx-auto mb-2" /><p className="text-gray-400 text-sm">Fiyat</p><p className="text-white font-bold text-lg">{selectedImage.fiyat}</p></div>
              </div>
              <div className="text-center text-gray-500 text-sm">{currentIndex + 1} / {araclar.length}</div>
            </div>
          </div>
        </div>
      )}

      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.15),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/araclar" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl text-amber-400 font-medium transition-all duration-300"><ArrowLeft className="w-4 h-4" /><span>Araç Kategorilerine Dön</span></Link>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl shadow-2xl shadow-amber-500/40"><Crown className="w-10 h-10 text-white" /></div>
            <h1 className="text-4xl md:text-6xl font-black mb-4"><span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent">A CLAS ARAÇLAR</span></h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">Premium lüks araç koleksiyonu - Fotoğraflara tıklayarak detayları görün</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {araclar.map((arac, index) => (
              <div key={arac.id} onClick={() => openModal(index)} className="group cursor-pointer bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02]">
                <div className="relative h-48 overflow-hidden"><img src={arac.resim} alt={arac.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" /><div className="absolute bottom-3 left-3 right-3"><h3 className="text-white font-bold text-lg truncate">{arac.isim}</h3><div className="flex items-center justify-between"><span className="text-amber-400 font-semibold">{arac.fiyat}</span><div className="flex items-center gap-1">{[...Array(arac.yildiz)].map((_, i) => (<Star key={i} className="w-3 h-3 text-amber-400 fill-current" />))}</div></div></div></div>
                <div className="p-4"><p className="text-gray-400 text-sm line-clamp-2">{arac.aciklama}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclarLuks;
