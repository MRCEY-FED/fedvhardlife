import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, X, ChevronLeft, ChevronRight, Star, DollarSign, Gauge, Fuel, Settings } from 'lucide-react';

const VipAraclarSpor = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const araclar = [
    {
      id: 1,
      isim: "Mercedes-Benz AMG 6X6",
      resim: "/images/mclassarac/6x6.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "6x6",
      yildiz: 3
    },
    {
      id: 2,
      isim: "Dodge Charger SRT16",
      resim: "/images/mclassarac/16charger.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "305 km/h",
      motor: "16charger",
      yildiz: 4
    },    
    {
      id: 3,
      isim: "Mercedes-Benz GLE Coupe",
      resim: "/images/mclassarac/16topcargle.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "16topcargle",
      yildiz: 3
    },   
    {
      id: 4,
      isim: "Porsche Panamera (Mansory)",
      resim: "/images/mclassarac/17mansorypnmr.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "17mansorypnmr",
      yildiz: 3
    }, 
    {
      id: 5,
      isim: "Audi RS 7 Sportback",
      resim: "/images/mclassarac/18rs7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "18rs7",
      yildiz: 3
    },  
    {
      id: 6,
      isim: "Toyota Tundra",
      resim: "/images/mclassarac/19gv80.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "19gv80",
      yildiz: 3
    },  
    {
      id: 7,
      isim: "Audi RS Q8",
      resim: "/images/mclassarac/21rsq8.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "21rsq8",
      yildiz: 3
    },  
    {
      id: 8,
      isim: "GMC Sierra 1500 (Widebody Custom)",
      resim: "/images/mclassarac/21sierra.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "21sierra",
      yildiz: 3
    },  
    {
      id: 9,
      isim: "Nissan 350Z",
      resim: "/images/mclassarac/350z.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1800₺",
      hiz: "250 - 280 km/h",
      motor: "350z",
      yildiz: 3
    },
    {
      id: 10,
      isim: "Porsche 356 Speedster",
      resim: "/images/mclassarac/356a.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "356a",
      yildiz: 3
    },   
    {
      id: 11,
      isim: "Ferrari 488 Spider",
      resim: "/images/mclassarac/488.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "488",
      yildiz: 3
    },     
    {
      id: 12,
      isim: "Ferrari 488 Pista",
      resim: "/images/mclassarac/488sp.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "488sp",
      yildiz: 3
    }, 
    {
      id: 13,
      isim: "McLaren 600LT",
      resim: "/images/mclassarac/600ltwb.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1900₺",
      hiz: "250 - 280 km/h",
      motor: "600ltwb",
      yildiz: 3
    },  
    {
      id: 14,
      isim: "McLaren 675LT",
      resim: "/images/mclassarac/675lt.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "675lt",
      yildiz: 3
    },  
    {
      id: 15,
      isim: "Ferrari 812 Superfast",
      resim: "/images/mclassarac/812mnsry.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "812mnsry",
      yildiz: 3
    },   
    {
      id: 16,
      isim: "RAM 1500 TRX",
      resim: "/images/mclassarac/1500ghoul.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "1500ghoul",
      yildiz: 3
    },   
    {
      id: 17,
      isim: "BMW M5 (F90)",
      resim: "/images/mclassarac/2019m5.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "2019m5",
      yildiz: 3
    },   
    {
      id: 18,
      isim: "Toyota Tundra Custom",
      resim: "/images/mclassarac/2019tundrac.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "2019tundrac",
      yildiz: 3
    },   
    {
      id: 19,
      isim: "Audi A4",
      resim: "/images/mclassarac/aaq4.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2400₺",
      hiz: "250 - 280 km/h",
      motor: "aaq4",
      yildiz: 3
    }, 
    {
      id: 20,
      isim: "Alpina B7 Black Edition",
      resim: "/images/mclassarac/alpinab7blackedition.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1400₺",
      hiz: "250 - 280 km/h",
      motor: "alpinab7blackedition",
      yildiz: 3
    }, 
    {
      id: 21,
      isim: "Volkswagen Amarok",
      resim: "/images/mclassarac/amarok.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "amarok",
      yildiz: 3
    },
    {
      id: 22,
      isim: "Mercedes-AMG GT (2016)",
      resim: "/images/mclassarac/amggt16.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "amggt16",
      yildiz: 3
    },
    {
      id: 23,
      isim: "Mercedes-AMG GT Black Series",
      resim: "/images/mclassarac/amggtbs.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "amggtbs",
      yildiz: 3
    },
    {
      id: 24,
      isim: "Mercedes-AMG One",
      resim: "/images/mclassarac/amgone.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "amgone",
      yildiz: 3
    },
    {
      id: 25,
      isim: "Brabus B63S-700 Widestar",
      resim: "/images/mclassarac/b63s.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "b63s",
      yildiz: 3
    },
    {
      id: 26,
      isim: "Bentley Continental GT (2017)",
      resim: "/images/mclassarac/ben17.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "ben17",
      yildiz: 3
    },
    {
      id: 27,
      isim: "Bentley Bentayga",
      resim: "/images/mclassarac/bentaygam.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "bentaygam",
      yildiz: 3
    },
    {
      id: 28,
      isim: "Mercedes-Benz C 32 AMG",
      resim: "/images/mclassarac/benzc32.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "benzc32",
      yildiz: 3
    },
    {
      id: 29,
      isim: "Mercedes-Benz SL 63 AMG (R230 Facelift)",
      resim: "/images/mclassarac/benzsl63.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "700₺",
      hiz: "250 - 280 km/h",
      motor: "benzsl63",
      yildiz: 3
    },
    {
      id: 30,
      isim: "BMW M5 (E39)",
      resim: "/images/mclassarac/bmwe39.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "bmwe39",
      yildiz: 3
    },
    {
      id: 31,
      isim: "Ford Mustang Boss 429 (1969)",
      resim: "/images/mclassarac/boss429.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "700₺",
      hiz: "250 - 280 km/h",
      motor: "boss429",
      yildiz: 3
    },
    {
      id: 32,
      isim: "Subaru BRZ (2013)",
      resim: "/images/mclassarac/brz13varis.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "brz13varis",
      yildiz: 3
    },
    {
      id: 33,
      isim: "Porsche 911 Carrera (2019)",
      resim: "/images/mclassarac/carrera19.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "carrera19",
      yildiz: 3
    },                                            
    {
      id: 34,
      isim: "Dodge Charger Ice Charger",
      resim: "/images/mclassarac/chargerf8.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "chargerf8",
      yildiz: 3
    }, 
    {
      id: 35,
      isim: "Honda Civic Type R (2020)",
      resim: "/images/mclassarac/civic2020.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1800₺",
      hiz: "250 - 280 km/h",
      motor: "civic2020",
      yildiz: 3
    },  
    {
      id: 36,
      isim: "Mercedes-Benz CLS 500 W219",
      resim: "/images/mclassarac/cls500w219.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "cls500w219",
      yildiz: 3
    }, 
    {
      id: 37,
      isim: "Bentley Continental GT Widebody (2011)",
      resim: "/images/mclassarac/contgt2011.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "contgt2011",
      yildiz: 3
    }, 
    {
      id: 39,
      isim: "Jeep Grand Cherokee Trackhawk",
      resim: "/images/mclassarac/demonhawkk.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "demonhawkk",
      yildiz: 3
    }, 
    {
      id: 40,
      isim: "Mercedes-AMG A 45 S",
      resim: "/images/mclassarac/DL_a45.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "DL_a45",
      yildiz: 3
    }, 
    {
      id: 41,
      isim: "Audi RS 6 Avant",
      resim: "/images/mclassarac/DL_rs6.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "DL_rs6",
      yildiz: 3
    }, 
    {
      id: 42,
      isim: "Audi RS 7 Sportback",
      resim: "/images/mclassarac/DL_rs7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "DL_rs7",
      yildiz: 3
    }, 
    {
      id: 43,
      isim: "Porsche 911 (993) RWB",
      resim: "/images/mclassarac/dl993.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "dl993",
      yildiz: 3
    }, 
    {
      id: 44,
      isim: "Tesla Cybertruck",
      resim: "/images/mclassarac/dlcyber.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "dlcyber",
      yildiz: 3
    }, 
    {
      id: 45,
      isim: "BMW M5 (E39)",
      resim: "/images/mclassarac/dle39m5.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "dle39m5",
      yildiz: 3
    }, 
    {
      id: 46,
      isim: "Ford GT (2017)",
      resim: "/images/mclassarac/dlgt.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "dlgt",
      yildiz: 3
    }, 
    {
      id: 47,
      isim: "Audi RS 3 Sportback",
      resim: "/images/mclassarac/DLRS3.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "DLRS3",
      yildiz: 3
    }, 
    {
      id: 48,
      isim: "Ford Mustang Drag 1",
      resim: "/images/mclassarac/Drag1.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "600₺",
      hiz: "250 - 280 km/h",
      motor: "Drag1",
      yildiz: 3
    }, 
    {
      id: 49,
      isim: "Ford Mustang Drag 2",
      resim: "/images/mclassarac/Drag2.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "Drag2",
      yildiz: 3
    }, 
    {
      id: 50,
      isim: "Ford F-150 SVT Drag 6",
      resim: "/images/mclassarac/Drag6.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "600₺",
      hiz: "250 - 280 km/h",
      motor: "Drag6",
      yildiz: 3
    }, 
    {
      id: 51,
      isim: "Ford F-150 SVT Drag 7",
      resim: "/images/mclassarac/drag7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "drag7",
      yildiz: 3
    },
    {
      id: 52,
      isim: "BMW 5 Series Touring (E39)",
      resim: "/images/mclassarac/e39touring.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "e39touring",
      yildiz: 3
    }, 
    {
      id: 53,
      isim: "Mercedes-Benz E 55 AMG",
      resim: "/images/mclassarac/e55.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "e55",
      yildiz: 3
    },
    {
      id: 54,
      isim: "BMW M3 (E92) Twin Turbo",
      resim: "/images/mclassarac/e92bb.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2800₺",
      hiz: "250 - 280 km/h",
      motor: "e92bb",
      yildiz: 3
    },
    {
      id: 55,
      isim: "Ford Mustang Eleanor (1967)",
      resim: "/images/mclassarac/ELANOR.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "ELANOR",
      yildiz: 3
    },
    {
      id: 56,
      isim: "Mitsubishi Lancer Evolution 9",
      resim: "/images/mclassarac/evo9.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "evo9",
      yildiz: 3
    },
    {
      id: 57,
      isim: "Mitsubishi Lancer Evolution X",
      resim: "/images/mclassarac/evox.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "evox",
      yildiz: 3
    },
    {
      id: 58,
      isim: "Ferrari 812 Superfast",
      resim: "/images/mclassarac/f812.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "f812",
      yildiz: 3
    },
    {
      id: 59,
      isim: "Mercedes-Benz GLE 450 4MATIC",
      resim: "/images/mclassarac/fangle450.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "fangle450",
      yildiz: 3
    },
    {
      id: 60,
      isim: "Nissan 370Z (Z34)",
      resim: "/images/mclassarac/fd370z.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1400₺",
      hiz: "250 - 280 km/h",
      motor: "fd370z",
      yildiz: 3
    },
    {
      id: 61,
      isim: "Ferrari 812 Superfast",
      resim: "/images/mclassarac/ferrari812super.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1600₺",
      hiz: "250 - 280 km/h",
      motor: "ferrari812super",
      yildiz: 3
    },
    {
      id: 62,
      isim: "Ford GT2",
      resim: "/images/mclassarac/FGT.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1600₺",
      hiz: "250 - 280 km/h",
      motor: "FGT",
      yildiz: 3
    },
    {
      id: 63,
      isim: "Ram 1500",
      resim: "/images/mclassarac/gcram1500.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "gcram1500",
      yildiz: 3
    },
    {
      id: 64,
      isim: "Toyota Supra (A80)",
      resim: "/images/mclassarac/gfuckedsupra.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "gfuckedsupra",
      yildiz: 3
    },
    {
      id: 65,
      isim: "Mercedes-Benz GL 63 AMG",
      resim: "/images/mclassarac/gl63.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "gl63",
      yildiz: 3
    },
    {
      id: 66,
      isim: "Subaru Impreza WRX STI Hatchback (GR)",
      resim: "/images/mclassarac/godzrb26subı.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "godzrb26subı",
      yildiz: 3
    },
    {
      id: 67,
      isim: "Volkswagen Golf VII (Mk7)",
      resim: "/images/mclassarac/golf7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "golf7",
      yildiz: 3
    },
    {
      id: 68,
      isim: "Volkswagen Golf 8 GTI",
      resim: "/images/mclassarac/golf8gti.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "golf8gti",
      yildiz: 3
    },
    {
      id: 69,
      isim: "Volkswagen Golf 7.5 R",
      resim: "/images/mclassarac/golf75r.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "golf75r",
      yildiz: 3
    },
    {
      id: 70,
      isim: "Ford GT (2nd Generation)",
      resim: "/images/mclassarac/gt17.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "gt17",
      yildiz: 3
    },
    {
      id: 71,
      isim: "Mercedes-AMG GT 63 S 4-Door Coupé",
      resim: "/images/mclassarac/gt63mt.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "gt63mt",
      yildiz: 3
    },
    {
      id: 72,
      isim: "Toyota 86 (ZN6)",
      resim: "/images/mclassarac/gt86trust.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "gt86trust",
      yildiz: 3
    },
    {
      id: 73,
      isim: "Mercedes-AMG GLE 63 S Coupé",
      resim: "/images/mclassarac/gta5rp_veh_gle1.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "gta5rp_veh_gle1",
      yildiz: 3
    },
    {
      id: 74,
      isim: "1966 Pontiac GTO",
      resim: "/images/mclassarac/gto66c.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "gto66c",
      yildiz: 3
    },
    {
      id: 75,
      isim: "Nissan GT-R50 by Italdesign",
      resim: "/images/mclassarac/gtr50.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "gtr50",
      yildiz: 3
    }, 
    {
      id: 76,
      isim: "Mitsubishi Lancer Evolution X",
      resim: "/images/mclassarac/hycadeevo.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "hycadeevo",
      yildiz: 3
    },  
    {
      id: 77,
      isim: "Maserati MC20",
      resim: "/images/mclassarac/ikx3mc2021.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "ikx3mc2021",
      yildiz: 3
    },  
    {
      id: 78,
      isim: "Porsche Mission R (Concept)",
      resim: "/images/mclassarac/ikx3rebel22.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "ikx3rebel22",
      yildiz: 3
    },  
    {
      id: 79,
      isim: "Jaguar F-Pace",
      resim: "/images/mclassarac/jagoffroad.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "jagoffroad",
      yildiz: 3
    }, 
    {
      id: 80,
      isim: "Nissan Skyline HT 2000GT-R (KGC10)",
      resim: "/images/mclassarac/kgc10.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "900₺",
      hiz: "250 - 280 km/h",
      motor: "kgc10",
      yildiz: 3
    },  
    {
      id: 81,
      isim: "BMW M3 E36 (Live To Offend)",
      resim: "/images/mclassarac/kyza36.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "kyza36",
      yildiz: 3
    }, 
    {
      id: 82,
      isim: "BMW M3 (E36) Eski Model",
      resim: "/images/mclassarac/m3e36.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "m3e36",
      yildiz: 3
    }, 
    {
      id: 83,
      isim: "BMW M3 (E46)",
      resim: "/images/mclassarac/m3e46.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "m3e46",
      yildiz: 3
    }, 
    {
      id: 84,
      isim: "BMW M3 (E92)",
      resim: "/images/mclassarac/m3e92.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2800₺",
      hiz: "250 - 280 km/h",
      motor: "m3e92",
      yildiz: 3
    },   
    {
      id: 85,
      isim: "BMW M5 (E60)",
      resim: "/images/mclassarac/m5e60.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "m5e60",
      yildiz: 3
    },   
    {
      id: 86,
      isim: "BMW M6 (E24)",
      resim: "/images/mclassarac/m6e24.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "m6e24",
      yildiz: 3
    },   
    {
      id: 87,
      isim: "BMW M135i",
      resim: "/images/mclassarac/m135iwb.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "m135iwb",
      yildiz: 3
    },   
    {
      id: 88,
      isim: "Ford F-350 Super Duty",
      resim: "/images/mclassarac/madf350lift.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "madf350lift",
      yildiz: 3
    },   
    {
      id: 89,
      isim: "Mercedes-Benz E63 AMG (W212)",
      resim: "/images/mclassarac/merse63.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "merse63",
      yildiz: 3
    },   
    {
      id: 90,
      isim: "Mercedes-Benz ML Brabus",
      resim: "/images/mclassarac/mlbrabus.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "mlbrabus",
      yildiz: 3
    },
    {
      id: 91,
      isim: "Maserati Levante Novitec Esteso",
      resim: "/images/mclassarac/mlnovitec.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "mlnovitec",
      yildiz: 3
    },   
    {
      id: 92,
      isim: "Tesla Model 3",
      resim: "/images/mclassarac/model3.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "model3",
      yildiz: 3
    },   
    {
      id: 93,
      isim: "Tesla Model X",
      resim: "/images/mclassarac/modelx.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "modelx",
      yildiz: 3
    },   
    {
      id: 94,
      isim: "BMW 5 Serisi (E39) Eski Kasa",
      resim: "/images/mclassarac/mteche39.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1200₺",
      hiz: "250 - 280 km/h",
      motor: "mteche39",
      yildiz: 3
    },   
    {
      id: 95,
      isim: "Ford Mustang (1965)",
      resim: "/images/mclassarac/mustang65.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "mustang65",
      yildiz: 3
    },   
    {
      id: 96,
      isim: "Mazda MX-5 Miata",
      resim: "/images/mclassarac/mxpan.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "mxpan",
      yildiz: 3
    },   
    {
      id: 97,
      isim: "Nissan Skyline GT-R (R34)",
      resim: "/images/mclassarac/nissanr36.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "nissanr36",
      yildiz: 3
    },   
    {
      id: 98,
      isim: "Chevrolet Tahoe Z71",
      resim: "/images/mclassarac/nm_z71.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "nm_z71",
      yildiz: 3
    },   
    {
      id: 99,
      isim: "Volkswagen Passat",
      resim: "/images/mclassarac/passat.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "passat",
      yildiz: 3
    }, 
    {
      id: 100,
      isim: "Polestar 1",
      resim: "/images/mclassarac/polestar1.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "polestar1",
      yildiz: 3
    }, 
    {
      id: 101,
      isim: "Volkswagen Polo 2018",
      resim: "/images/mclassarac/polo2018.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1600₺",
      hiz: "250 - 280 km/h",
      motor: "polo2018",
      yildiz: 3
    },
    {
      id: 102,
      isim: "Porsche 911 GT3 (996)",
      resim: "/images/mclassarac/por911g3.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "por911g3",
      yildiz: 3
    },
    {
      id: 103,
      isim: "Audi Q8 (Prior Design Widebody)",
      resim: "/images/mclassarac/q8prior.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "q8prior",
      yildiz: 3
    },
    {
      id: 104,
      isim: "Audi R8 (Widebody Custom)",
      resim: "/images/mclassarac/r8beastedit.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "r8beastedit",
      yildiz: 3
    },
    {
      id: 105,
      isim: "Audi R8",
      resim: "/images/mclassarac/r820.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "r820",
      yildiz: 3
    },
    {
      id: 106,
      isim: "Ford Ranger Raptor",
      resim: "/images/mclassarac/rapger19.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rapger19",
      yildiz: 3
    },
    {
      id: 107,
      isim: "Nissan 240SX",
      resim: "/images/mclassarac/rmod240sx.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1600₺",
      hiz: "250 - 280 km/h",
      motor: "rmod240sx",
      yildiz: 3
    },
    {
      id: 108,
      isim: "Dodge Charger (1969)",
      resim: "/images/mclassarac/rmodcharger69.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1400₺",
      hiz: "250 - 280 km/h",
      motor: "rmodcharger69",
      yildiz: 3
    },
    {
      id: 109,
      isim: "Ferrari F40",
      resim: "/images/mclassarac/rmodf40.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodf40",
      yildiz: 3
    },
    {
      id: 110,
      isim: "Ford Mustang (2014)",
      resim: "/images/mclassarac/rmodfordgt.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1100₺",
      hiz: "250 - 280 km/h",
      motor: "rmodfordgt",
      yildiz: 3
    },
    {
      id: 111,
      isim: "BMW M3 (E36) / Custom Widebody",
      resim: "/images/mclassarac/rmodm3e36.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "rmodm3e36",
      yildiz: 3
    },
    {
      id: 112,
      isim: "BMW M4 (GTS Style / Widebody)",
      resim: "/images/mclassarac/rmodm4.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rmodm4",
      yildiz: 3
    },
     {
      id: 113,
      isim: "BMW M4 GTS",
      resim: "/images/mclassarac/rmodm4gts.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rmodm4gts",
      yildiz: 3
    },
    {
      id: 114,
      isim: "Volkswagen Golf GTI (MK7)",
      resim: "/images/mclassarac/rmodmk7.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "rmodmk7",
      yildiz: 3
    }, 
    {
      id: 115,
      isim: "BMW M5 (E39) / Custom Widebody",
      resim: "/images/mclassarac/RoyalCustome39m5_wb.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1600₺",
      hiz: "250 - 280 km/h",
      motor: "RoyalCustome39m5_wb",
      yildiz: 3
    }, 
    {
      id: 116,
      isim: "Ford F-150 Shelby Street (2021 Custom)",
      resim: "/images/mclassarac/rr21shelbystreet.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "rr21shelbystreet",
      yildiz: 3
    }, 
    {
      id: 117,
      isim: "Mitsubishi Lancer Evolution X",
      resim: "/images/mclassarac/rrhycadeevoxp.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1800₺",
      hiz: "250 - 280 km/h",
      motor: "rrhycadeevoxp",
      yildiz: 3
    }, 
    {
      id: 118,
      isim: "Rolls-Royce Phantom",
      resim: "/images/mclassarac/rrphantom.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "rrphantom",
      yildiz: 3
    }, 
    {
      id: 119,
      isim: "Rolls-Royce Wraith",
      resim: "/images/mclassarac/rrwraith.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "rrwraith",
      yildiz: 3
    }, 
    {
      id: 120,
      isim: "Audi RS6 Avant (C8) / ABT Sportsline Custom",
      resim: "/images/mclassarac/rs6abt20.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rs6abt20",
      yildiz: 3
    },   
    {
      id: 121,
      isim: "Audi RS7 Sportback (C8)",
      resim: "/images/mclassarac/rs6c8.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "rs6c8",
      yildiz: 3
    }, 
    {
      id: 122,
      isim: "Audi RS7 Sportback (C8) / Mansory Style",
      resim: "/images/mclassarac/rs7bratwa.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "rs7bratwa",
      yildiz: 3
    }, 
    {
      id: 123,
      isim: "Audi RS7 Sportback (C8)",
      resim: "/images/mclassarac/rs7c8beast.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "rs7c8beast",
      yildiz: 3
    }, 
    {
      id: 124,
      isim: "Audi RS3 Sedan (2022)",
      resim: "/images/mclassarac/rs322sedan.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "rs322sedan",
      yildiz: 3
    }, 
    {
      id: 125,
      isim: "Audi RS6 Avant (C8)",
      resim: "/images/mclassarac/rs666.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "rs666",
      yildiz: 3
    }, 
    {
      id: 126,
      isim: "Audi RS7 Sportback (C8) / 2021 Model",
      resim: "/images/mclassarac/rs721.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "rs721",
      yildiz: 3
    }, 
    {
      id: 127,
      isim: "Aston Martin Vanquish",
      resim: "/images/mclassarac/rufusvanquish.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1800₺",
      hiz: "250 - 280 km/h",
      motor: "rufusvanquish",
      yildiz: 3
    }, 
    {
      id: 128,
      isim: "Mazda RX-7 (FD)",
      resim: "/images/mclassarac/rx7veilside.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2100₺",
      hiz: "250 - 280 km/h",
      motor: "rx7veilside",
      yildiz: 3
    }, 
    {
      id: 129,
      isim: "Audi S8 (D4) / 2020 Model",
      resim: "/images/mclassarac/s8d4.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "s8d4",
      yildiz: 3
    }, 
    {
      id: 130,
      isim: "Mercedes-AMG S63 Coupe",
      resim: "/images/mclassarac/s63coupe.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2700₺",
      hiz: "250 - 280 km/h",
      motor: "s63coupe",
      yildiz: 3
    }, 
    {
      id: 131,
      isim: "Mercedes-Benz S-Serisi (W222) / S500",
      resim: "/images/mclassarac/s500w222.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2300₺",
      hiz: "250 - 280 km/h",
      motor: "s500w222",
      yildiz: 3
    }, 
    {
      id: 132,
      isim: "Ferrari SF90 Stradale",
      resim: "/images/mclassarac/sf90.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2400₺",
      hiz: "250 - 280 km/h",
      motor: "sf90",
      yildiz: 3
    }, 
    {
      id: 133,
      isim: "Nissan Silvia S15",
      resim: "/images/mclassarac/silviagd.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2400₺",
      hiz: "250 - 280 km/h",
      motor: "silviagd",
      yildiz: 3
    }, 
    {
      id: 134,
      isim: "Porsche 911 (964)",
      resim: "/images/mclassarac/singer.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2200₺",
      hiz: "250 - 280 km/h",
      motor: "singer",
      yildiz: 3
    }, 
    {
      id: 135,
      isim: "Tofaş Şahin / Doğan (Modifiyeli)",
      resim: "/images/mclassarac/specialtf.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "specialtf",
      yildiz: 3
    }, 
    {
      id: 136,
      isim: "Porsche Taycan Turbo S",
      resim: "/images/mclassarac/taycan.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "taycan",
      yildiz: 3
    }, 
    {
      id: 137,
      isim: "Mercedes-AMG GT 63 S 4-Door Coupe",
      resim: "/images/mclassarac/topcargt63.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "topcargt63",
      yildiz: 3
    }, 
    {
      id: 138,
      isim: "Jeep Grand Cherokee Trackhawk",
      resim: "/images/mclassarac/trhawk.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "trhawk",
      yildiz: 3
    }, 
    {
      id: 139,
      isim: "Dodge Charger SRT Hellcat",
      resim: "/images/mclassarac/unmarkedjl.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1700₺",
      hiz: "250 - 280 km/h",
      motor: "unmarkedjl",
      yildiz: 3
    }, 
    {
      id: 140,
      isim: "Volvo V60",
      resim: "/images/mclassarac/v60hr.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "v60hr",
      yildiz: 3
    }, 
    {
      id: 141,
      isim: "Chevrolet G-Series Van",
      resim: "/images/mclassarac/van_blacklions.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "700₺",
      hiz: "250 - 280 km/h",
      motor: "van_blacklions",
      yildiz: 3
    }, 
    {
      id: 142,
      isim: "Chevrolet G-Series Van Vagos",
      resim: "/images/mclassarac/van_vagos.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "700₺",
      hiz: "250 - 280 km/h",
      motor: "van_vagos",
      yildiz: 3
    }, 
    {
      id: 143,
      isim: "Dodge Challenger Modifiyeli",
      resim: "/images/mclassarac/vanzhycade.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "vanzhycade",
      yildiz: 3
    }, 
    {
      id: 144,
      isim: "Lamborghini Huracán",
      resim: "/images/mclassarac/vanztt.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "vanztt",
      yildiz: 3
    }, 
    {
      id: 145,
      isim: "Toyota Supra (A80)",
      resim: "/images/mclassarac/variszupra.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2000₺",
      hiz: "250 - 280 km/h",
      motor: "variszupra",
      yildiz: 3
    }, 
    {
      id: 146,
      isim: "Mercedes-Benz S-Serisi (W140)",
      resim: "/images/mclassarac/w140.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1500₺",
      hiz: "250 - 280 km/h",
      motor: "w140",
      yildiz: 3
    }, 
    {
      id: 147,
      isim: "Mercedes-Benz S-Serisi (W221)",
      resim: "/images/mclassarac/w222wald.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1300₺",
      hiz: "250 - 280 km/h",
      motor: "w222wald",
      yildiz: 3
    }, 
    {
      id: 148,
      isim: "Volvo XC90",
      resim: "/images/mclassarac/xc90.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "1000₺",
      hiz: "250 - 280 km/h",
      motor: "xc90",
      yildiz: 3
    }, 
    {
      id: 149,
      isim: "Chevrolet Camaro ZL1",
      resim: "/images/mclassarac/zl1.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "3000₺",
      hiz: "250 - 280 km/h",
      motor: "zl1",
      yildiz: 3
    }, 
    {
      id: 150,
      isim: "Mercedes-Benz S-Serisi (S500)",
      resim: "/images/mclassarac/zm_s500.png",
      aciklama: "Dikkat çekici tasarımı ve muhteşem performansıyla sizin olabilir.",
      fiyat: "2500₺",
      hiz: "250 - 280 km/h",
      motor: "zm_s500",
      yildiz: 3
    }                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
  ];

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedImage(araclar[index]);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % araclar.length;
    setCurrentIndex(newIndex);
    setSelectedImage(araclar[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + araclar.length) % araclar.length;
    setCurrentIndex(newIndex);
    setSelectedImage(araclar[newIndex]);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={closeModal}>
          <button onClick={closeModal} className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all">
            <X className="w-6 h-6" />
          </button>
          
          <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full bg-gradient-to-br from-gray-900 to-black border border-red-500/30 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[50vh]">
              <img src={selectedImage.resim} alt={selectedImage.isim} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold text-white">{selectedImage.isim}</h2>
                <div className="flex items-center gap-1">
                  {[...Array(selectedImage.yildiz)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-red-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedImage.aciklama}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                  <Gauge className="w-6 h-6 text-red-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Max Hız</p>
                  <p className="text-white font-bold text-lg">{selectedImage.hiz}</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                  <Settings className="w-6 h-6 text-red-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Motor Kodu</p>
                  <p className="text-white font-bold text-lg">{selectedImage.motor}</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                  <DollarSign className="w-6 h-6 text-red-400 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Fiyat</p>
                  <p className="text-white font-bold text-lg">{selectedImage.fiyat}</p>
                </div>
              </div>
              <div className="text-center text-gray-500 text-sm">
                {currentIndex + 1} / {araclar.length}
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="relative pt-24 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.15),transparent_50%)]" />
        
        <div className="relative max-w-7xl mx-auto">
          <Link to="/vip-store/araclar" className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 font-medium transition-all duration-300">
            <ArrowLeft className="w-4 h-4" />
            <span>Araç Kategorilerine Dön</span>
          </Link>

          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-2xl shadow-red-500/40">
              <Zap className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                M CLASS ARAÇLAR
              </span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              Yüksek performanslı araçlar - Fotoğraflara tıklayarak detayları görün
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {araclar.map((arac, index) => (
              <div 
                key={arac.id} 
                onClick={() => openModal(index)}
                className="group cursor-pointer bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/30 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-red-500/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={arac.resim} alt={arac.isim} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-lg truncate">{arac.isim}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-red-400 font-semibold">{arac.fiyat}</span>
                      <div className="flex items-center gap-1">
                        {[...Array(arac.yildiz)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-red-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-400 text-sm line-clamp-2">{arac.aciklama}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VipAraclarSpor;
