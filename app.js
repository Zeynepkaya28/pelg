"use strict";


/* =========================================================
   1. VERİ — bakım rehberi
   ========================================================= */
const FLOWERS = [
 {id:"zambak",name:"Zambak",latin:"Lilium spp.",aliases:["lilyum","lily","lilium","lilyum çiçeği"],kind:"Soğanlı çiçek",
  blurb:"Uzun, kıvrık taç yaprakları ve güçlü kokusuyla buketlerin ve bahçelerin gösterişli soğanlısı. Saksıda da bahçede de yetişir.",
  colors:[{n:"Beyaz",hex:"#F7F4EC",m:"asalet, saflık ve zarafet"},{n:"Pembe",hex:"#EE9DB5",m:"şefkat ve bolluk"},{n:"Turuncu",hex:"#F08A3C",m:"tutku ve özgüven"},{n:"Sarı",hex:"#F4D04E",m:"neşe ve minnettarlık"},{n:"Kırmızı",hex:"#C8314B",m:"derin sevgi"}],
  care:{light:[3,"Bol ama dolaylı ışık; günde en az 6 saat aydınlık"],water:[2,"Toprak üstten 2–3 cm kuruyunca, kökü çürütmeden"],soil:"İyi drene olan, hafif asidik toprak",temp:"15–24 °C",humidity:"Orta",feed:"Büyüme döneminde 2 haftada bir potasyumlu gübre"},
  good:["Saksı dibinde drenaj deliği ve çakıl","Sabah güneşi, öğleden sonra yarı gölge","Kök bölgesinin serin kalması (üstüne malç)","Buket hâlinde: suyu iki günde bir değiştirmek, sapı çapraz kesmek"],
  bad:["Su biriktiren saksı tabağı","Öğle güneşinin doğrudan yakması","Polenlerin taç yaprağa dökülmesi (lekeler) — başçıkları alınabilir","Taze gübreli, ağır killi toprak"],
  toxic:"Kediler için çok zehirlidir; polen ve vazo suyu bile böbrek yetmezliğine yol açabilir. Kedili evlerde bulundurmayın.",
  shape:{t:"lily",center:"#C9B85A"}},
 {id:"gul",name:"Gül",latin:"Rosa spp.",aliases:["rose","rosa","gül fidanı","güller"],kind:"Çalı / kesme çiçek",
  blurb:"Kat kat açan taç yapraklarıyla bahçenin klasiği. Güneşi ve düzenli budamayı sever, karşılığında bütün yaz çiçek verir.",
  colors:[{n:"Kırmızı",hex:"#B3203A",m:"aşk ve tutku"},{n:"Beyaz",hex:"#F6F3EA",m:"saflık ve yeni başlangıç"},{n:"Pembe",hex:"#F2A3B8",m:"hayranlık ve minnet"},{n:"Sarı",hex:"#F5CF4A",m:"dostluk ve neşe"},{n:"Turuncu",hex:"#EE7F3B",m:"coşku ve heyecan"},{n:"Lila",hex:"#B9A2D6",m:"ilk görüşte aşk"}],
  care:{light:[3,"Günde 6+ saat doğrudan güneş"],water:[2,"Haftada 1–2 kez, derin ve kök dibine; yaprağı ıslatmadan"],soil:"Organik maddesi bol, tınlı toprak",temp:"15–27 °C",humidity:"Orta, iyi hava akışı",feed:"İlkbahar–yaz ayda bir gül gübresi"},
  good:["Sabah sulamak (yapraklar gün içinde kurur)","Solan çiçekleri kesmek — yenisi çabuk gelir","Kış sonunda budama","Dibine kompost ve malç"],
  bad:["Akşam yaprak ıslatmak (külleme, kara leke)","Sık dikilip havasız kalmak","Gölge","Yaprak bitine geç müdahale"],
  toxic:"Evcil hayvanlar için zehirsizdir; dikenlere dikkat.",
  shape:{t:"rose",center:"#E7C15A"}},
 {id:"lale",name:"Lale",latin:"Tulipa spp.",aliases:["tulip","tulipa","lâle"],kind:"Soğanlı çiçek",
  blurb:"Kadeh biçimli zarif çiçeğiyle baharın habercisi. Soğanlar sonbaharda dikilir, kışın soğuğuyla uyanır.",
  colors:[{n:"Kırmızı",hex:"#C42A36",m:"gerçek aşk"},{n:"Sarı",hex:"#F3CB3D",m:"neşe ve güneşli düşünceler"},{n:"Beyaz",hex:"#F5F2EA",m:"af ve saygı"},{n:"Mor",hex:"#6D3E8E",m:"asalet"},{n:"Pembe",hex:"#EE8DAA",m:"şefkat ve iyi dilekler"}],
  care:{light:[3,"Tam güneş ya da parlak yarı gölge"],water:[1,"Dikimden sonra bir kez; sonra yalnızca kuraklıkta"],soil:"Kumlu, süzek toprak",temp:"Kışın soğuk (≤ 10 °C) dönem şart",humidity:"Düşük–orta",feed:"Dikimde kemik unu ya da soğanlı bitki gübresi"},
  good:["Ekim–kasımda, soğanın 2–3 katı derinliğe dikmek","Çiçek bittikten sonra yaprakları sararana kadar bırakmak","Vazoda soğuk su ve az su"],
  bad:["Islak, ağır toprak (soğan çürür)","Sıcak bir kış — çiçek açmayabilir","Vazoda nergisle aynı suda bekletmek"],
  toxic:"Soğanı kedi ve köpekler için zehirlidir.",
  shape:{t:"tulip",center:"#3A3A2A"}},
 {id:"orkide",name:"Orkide",latin:"Phalaenopsis spp.",aliases:["phalaenopsis","kelebek orkidesi","orchid","orkide çiçeği"],kind:"Epifit saksı bitkisi",
  blurb:"Kelebeği andıran çiçekleri aylarca açık kalan, evin en zarif misafiri. Toprağı değil, kabuk karışımını sever.",
  colors:[{n:"Beyaz",hex:"#F8F6F2",m:"zarafet ve saygı"},{n:"Pembe",hex:"#E58BB2",m:"incelik ve sevgi"},{n:"Mor",hex:"#9C4D9E",m:"hayranlık ve saygınlık"},{n:"Sarı",hex:"#F1D365",m:"dostluk ve yeni başlangıç"}],
  care:{light:[2,"Parlak, dolaylı ışık; doğu penceresi ideal"],water:[1,"Haftada bir, kökler gümüşi grileşince; daldırıp süzdürerek"],soil:"Çam kabuğu karışımı, şeffaf saksı",temp:"18–28 °C, gece birkaç derece serin",humidity:"Yüksek (%50–70)",feed:"Ayda bir, yarı dozda orkide gübresi"},
  good:["Şeffaf saksı (kökler ışık alır)","Gece–gündüz sıcaklık farkı — yeni çiçek dalını tetikler","Çiçek bitince dalı ikinci boğumun üstünden kesmek"],
  bad:["Yaprak koltuğunda su kalması (çürüme)","Doğrudan öğle güneşi","Normal saksı toprağı","Kalorifer üstü ve soğuk cereyan"],
  toxic:"Kedi ve köpekler için zehirsiz kabul edilir.",
  shape:{t:"orchid",center:"#E7C85A",lip:"#8E2F5A"}},
 {id:"papatya",name:"Papatya",latin:"Leucanthemum / Matricaria",aliases:["daisy","margarit","bahçe papatyası"],kind:"Çok yıllık çiçek",
  blurb:"Beyaz taç yaprakları ve güneş sarısı göbeğiyle en sade, en neşeli kır çiçeği.",
  colors:[{n:"Beyaz",hex:"#FAF8F1",m:"masumiyet ve saflık"},{n:"Sarı",hex:"#F4D14E",m:"neşe"},{n:"Pembe",hex:"#F0A7C0",m:"sevecenlik"}],
  care:{light:[3,"Tam güneş"],water:[2,"Toprak kurudukça; aşırı sudan hoşlanmaz"],soil:"Süzek, orta verimli",temp:"10–25 °C",humidity:"Düşük–orta",feed:"İlkbaharda bir kez dengeli gübre yeter"},
  good:["Solan çiçekleri koparmak","Yoğun güneş","2–3 yılda bir kökünü bölüp yenilemek"],
  bad:["Gölge — boylanır, az çiçek açar","Islak kış toprağı"],
  toxic:"Kedi ve köpeklerde hafif mide rahatsızlığı yapabilir.",
  shape:{t:"daisy",center:"#F1C232"}},
 {id:"aycicegi",name:"Ayçiçeği",latin:"Helianthus annuus",aliases:["gün çiçeği","sunflower","helianthus","günebakan"],kind:"Tek yıllık çiçek",
  blurb:"Gençken güneşi takip eden kocaman başıyla yazın simgesi. Tohumdan hızla büyür.",
  colors:[{n:"Sarı",hex:"#F5C21B",m:"sadakat, hayranlık ve uzun ömür"},{n:"Bordo",hex:"#8E2B22",m:"sıcaklık ve içtenlik"},{n:"Krem",hex:"#F3E6B6",m:"huzur"}],
  care:{light:[3,"Günde 6–8 saat doğrudan güneş"],water:[2,"Köke derin sulama, haftada 1–2 kez"],soil:"Derin, gevşek toprak",temp:"20–30 °C",humidity:"Düşük–orta",feed:"Az gübre; fazla azot sapı zayıflatır"},
  good:["Rüzgârlı yerde destek çubuğu","Tohumu doğrudan yerine ekmek (şaşırtmayı sevmez)"],
  bad:["Gölge","Sık ekim"],
  toxic:"Evcil hayvanlar için zehirsizdir.",
  shape:{t:"sunflower",center:"#4A2E16"}},
 {id:"lavanta",name:"Lavanta",latin:"Lavandula angustifolia",aliases:["lavender","lavandula","lavander"],kind:"Aromatik çalı",
  blurb:"Kokusu güveleri uzak tutan, arıları çağıran gümüşi yapraklı Akdeniz çalısı.",
  colors:[{n:"Mor",hex:"#7D63B5",m:"sükûnet ve bağlılık"},{n:"Beyaz",hex:"#EEEAF3",m:"saflık"},{n:"Pembe",hex:"#D9A6C9",m:"zarafet"}],
  care:{light:[3,"Tam güneş, sıcak ve kuru köşe"],water:[1,"Az; toprak tamamen kuruyunca"],soil:"Kumlu, kireçli, çok süzek",temp:"Soğuğa dayanıklı, sıcağı sever",humidity:"Düşük",feed:"Neredeyse hiç; fakir toprağı sever"},
  good:["Çiçeklenmeden sonra üçte bir oranında budamak","Taşlı, kireçli toprak","Hava alan, seyrek dikim"],
  bad:["Fazla su ve nem","Zengin, gübreli toprak","Odunlaşmış kısımlardan sert budama"],
  toxic:"Kedi ve köpeklerde yüksek miktarda hafif zehirlenme yapabilir.",
  shape:{t:"lavender",center:"#5E4C8C"}},
 {id:"karanfil",name:"Karanfil",latin:"Dianthus caryophyllus",aliases:["carnation","dianthus","karanfil çiçeği"],kind:"Kesme çiçek / bahçe",
  blurb:"Tırtıklı, fırfırlı yapraklarıyla vazoda iki hafta dayanan, baharatlı kokulu çiçek.",
  colors:[{n:"Kırmızı",hex:"#B8263C",m:"derin sevgi ve hayranlık"},{n:"Beyaz",hex:"#F7F5EF",m:"saf sevgi ve iyi şans"},{n:"Pembe",hex:"#F2A0B6",m:"anne sevgisi"},{n:"Mor",hex:"#8F4C9C",m:"kaprislilik (geleneksel)"},{n:"Sarı",hex:"#F2D35A",m:"hayal kırıklığı (geleneksel)"}],
  care:{light:[3,"Günde 4–6 saat güneş"],water:[2,"Toprak kurudukça, dibinden"],soil:"Hafif alkali, süzek",temp:"10–24 °C",humidity:"Orta",feed:"Ayda bir dengeli gübre"},
  good:["Vazoda sapı boğumun hemen üstünden kesmek","Solanları koparmak"],
  bad:["Gövdenin dibini malçla boğmak","Durgun, nemli hava"],
  toxic:"Kedi ve köpeklerde hafif mide rahatsızlığı ve cilt tahrişi yapabilir.",
  shape:{t:"carnation",center:"#E6E0B0"}},
 {id:"sumbul",name:"Sümbül",latin:"Hyacinthus orientalis",aliases:["hyacinth","hyacinthus"],kind:"Soğanlı çiçek",
  blurb:"Tek bir sapta onlarca küçük yıldız çiçek; kokusu bütün odayı doldurur.",
  colors:[{n:"Mavi",hex:"#5B78C9",m:"samimiyet"},{n:"Mor",hex:"#7B4FA6",m:"pişmanlık ve af dileme"},{n:"Beyaz",hex:"#F6F4EE",m:"güzellik ve dua"},{n:"Pembe",hex:"#EE9DBA",m:"oyunbazlık"},{n:"Sarı",hex:"#F1D56A",m:"kıskançlık (geleneksel)"}],
  care:{light:[2,"Parlak ışık; çiçek açınca serin yer daha uzun dayanır"],water:[2,"Toprak nemli ama ıslak değil"],soil:"Süzek, kumlu",temp:"Kışın soğuk dönem gerekir",humidity:"Orta",feed:"Dikimde soğanlı bitki gübresi"},
  good:["Soğanı eldivenle tutmak (cilde dokunursa kaşındırır)","Saksıda serin ve aydınlık oda"],
  bad:["Sıcak oda — çiçek hızla geçer","Soğanın suya oturması"],
  toxic:"Soğanı kedi ve köpekler için zehirlidir.",
  shape:{t:"hyacinth",center:"#E9E2A8"}},
 {id:"nergis",name:"Nergis",latin:"Narcissus spp.",aliases:["narcissus","fulya","zerrin","daffodil"],kind:"Soğanlı çiçek",
  blurb:"Ortasında küçük bir taç (korona) taşıyan, kışın sonunda ilk açan kokulu çiçek.",
  colors:[{n:"Sarı",hex:"#F4CF2E",m:"yeniden doğuş ve yeni başlangıç"},{n:"Beyaz",hex:"#F8F6EE",m:"umut ve saflık"}],
  care:{light:[3,"Tam güneş ya da yarı gölge"],water:[2,"Büyürken düzenli, yaz uykusunda kuru"],soil:"Süzek, orta verimli",temp:"Soğuğa dayanıklı",humidity:"Orta",feed:"Çiçekten sonra bir kez potasyumlu gübre"},
  good:["Yaprakları kendiliğinden sararana kadar kesmemek","Grup hâlinde dikmek"],
  bad:["Vazoda başka çiçeklerle aynı suda bekletmek (salgısı onları soldurur)"],
  toxic:"Tüm bitki, özellikle soğanı, kedi ve köpekler için zehirlidir.",
  shape:{t:"narcissus",center:"#F08A1C"}},
 {id:"kasimpati",name:"Kasımpatı",latin:"Chrysanthemum morifolium",aliases:["krizantem","chrysanthemum","mum çiçeği"],kind:"Çok yıllık çiçek",
  blurb:"Günler kısalınca açan, sonbaharın renkli ponponları.",
  colors:[{n:"Beyaz",hex:"#F6F3EA",m:"dürüstlük ve sadakat"},{n:"Sarı",hex:"#F2C230",m:"dostluk"},{n:"Kırmızı",hex:"#A92A2E",m:"sevgi"},{n:"Mor",hex:"#8A4B91",m:"iyileşme dileği"},{n:"Turuncu",hex:"#E77C2C",m:"sıcaklık ve coşku"}],
  care:{light:[3,"Bol güneş"],water:[2,"Düzenli; toprak hiç tamamen kurumasın"],soil:"Verimli, süzek",temp:"10–22 °C",humidity:"Orta",feed:"Yaz başına kadar 2 haftada bir"},
  good:["Haziran sonuna dek uç almak — daha gür olur","Sonbaharda serin ve aydınlık yer"],
  bad:["Gece suni ışık (çiçek açmayı geciktirir)","Yaprakları ıslatmak"],
  toxic:"Kedi ve köpeklerde kusma ve salya yapabilir.",
  shape:{t:"mum",center:"#E2C94A"}},
 {id:"ortanca",name:"Ortanca",latin:"Hydrangea macrophylla",aliases:["hortensia","hydrangea","hortenzya"],kind:"Çalı",
  blurb:"Top top açan çiçekleri toprağın asitliğine göre maviden pembeye döner.",
  colors:[{n:"Mavi",hex:"#6E8FD6",m:"anlayış ve af"},{n:"Pembe",hex:"#EE9BBE",m:"içtenlik"},{n:"Beyaz",hex:"#F3F1EA",m:"zarafet ve bolluk"},{n:"Mor",hex:"#8E6CC1",m:"derin anlayış"}],
  care:{light:[2,"Sabah güneşi, öğleden sonra gölge"],water:[3,"Bol; toprağı hep nemli tutun"],soil:"Asidik toprak mavi, alkali toprak pembe yapar",temp:"15–25 °C",humidity:"Orta–yüksek",feed:"İlkbahar–yaz ayda bir; mavi için alüminyum sülfat"},
  good:["Yağmur suyu","Malç ile nemi korumak","Mavi renk için asidik toprak"],
  bad:["Öğle güneşi","Kireçli su (rengi pembeleştirir)","Sonbaharda sert budama (gelecek yılın tomurcuklarını keser)"],
  toxic:"Kedi ve köpekler için zehirlidir.",
  shape:{t:"hydrangea",center:"#D8D3B0"}},
 {id:"menekse",name:"Afrika menekşesi",latin:"Saintpaulia ionantha",aliases:["menekşe","saintpaulia","african violet","saksı menekşesi"],kind:"Saksı bitkisi",
  blurb:"Kadife yapraklı, yıl boyu çiçek açabilen küçük pencere bitkisi.",
  colors:[{n:"Mor",hex:"#7044A8",m:"sadakat ve bağlılık"},{n:"Beyaz",hex:"#F7F5F0",m:"saflık"},{n:"Pembe",hex:"#E89BC4",m:"sevgi"},{n:"Mavi",hex:"#5A62C2",m:"vefa"}],
  care:{light:[2,"Parlak dolaylı ışık; kuzey ya da doğu penceresi"],water:[2,"Oda sıcaklığında suyla, tabaktan; yaprağı ıslatmadan"],soil:"Hafif, havadar menekşe toprağı",temp:"18–24 °C",humidity:"Orta–yüksek",feed:"2 haftada bir yarı dozda çiçek gübresi"},
  good:["Tabaktan sulama (alttan)","Saksıyı haftada bir çeyrek tur döndürmek","Küçük saksı — kök sıkışıklığını sever"],
  bad:["Yaprağa soğuk su (lekelenir)","Doğrudan güneş","Büyük saksı"],
  toxic:"Kedi ve köpekler için zehirsiz kabul edilir.",
  shape:{t:"violet",center:"#F2D04A"}},
 {id:"gerbera",name:"Gerbera",latin:"Gerbera jamesonii",aliases:["gerber","african daisy","transvaal papatyası"],kind:"Saksı / kesme çiçek",
  blurb:"Papatyanın iri ve canlı renkli kuzeni; buketlerin en neşeli yüzü.",
  colors:[{n:"Turuncu",hex:"#F07A2A",m:"neşe"},{n:"Pembe",hex:"#EE6F9C",m:"hayranlık"},{n:"Kırmızı",hex:"#D12B37",m:"aşk"},{n:"Sarı",hex:"#F5C92E",m:"mutluluk"},{n:"Beyaz",hex:"#F7F4EC",m:"saflık"}],
  care:{light:[3,"Bol ışık, sabah güneşi"],water:[2,"Toprak üstü kuruyunca, kök boğazını ıslatmadan"],soil:"Süzek, hafif asidik",temp:"18–25 °C",humidity:"Orta",feed:"Çiçeklenmede 2 haftada bir"},
  good:["Vazoda az su (sap yumuşamasın)","Hava alan yer"],
  bad:["Kök boğazının gömülmesi","Fazla su"],
  toxic:"Evcil hayvanlar için zehirsizdir.",
  shape:{t:"gerbera",center:"#3B2A17"}},
 {id:"sakayik",name:"Şakayık",latin:"Paeonia lactiflora",aliases:["peony","paeonia","ayı gülü","şakayik"],kind:"Çok yıllık çiçek",
  blurb:"Kocaman, yumuşacık, kat kat açan çiçekleri onlarca yıl aynı yerde yaşar.",
  colors:[{n:"Pembe",hex:"#F0A2BC",m:"romantizm ve mutlu evlilik"},{n:"Beyaz",hex:"#F7F3EC",m:"onur ve incelik"},{n:"Kırmızı",hex:"#A8243A",m:"onur ve bereket"},{n:"Mercan",hex:"#F2876E",m:"tutku"}],
  care:{light:[3,"Tam güneş"],water:[2,"Haftada bir derin sulama"],soil:"Verimli, süzek, nötr",temp:"Kışın soğuk dönem gerekir",humidity:"Orta",feed:"İlkbaharda bir kez kompost"},
  good:["Yumruyu sığ dikmek (en fazla 5 cm)","Ağır çiçekler için halka destek"],
  bad:["Yerini değiştirmek — yıllarca küsebilir","Derin dikim"],
  toxic:"Kedi ve köpeklerde hafif mide rahatsızlığı yapabilir.",
  shape:{t:"peony",center:"#E8C657"}},
 {id:"zeytin",name:"Zeytin ağacı",latin:"Olea europaea",aliases:["zeytin","olive","olea","zeytin fidanı"],kind:"Ağaç",
  blurb:"Gümüşi yapraklı, yüzyıllar yaşayan Akdeniz ağacı. Büyük saksıda balkonda da yetişir.",
  colors:[{n:"Yeşil",hex:"#7E9A62",m:"barış ve bilgelik"},{n:"Gümüşi",hex:"#A9B7A0",m:"dayanıklılık"}],
  care:{light:[3,"Tam güneş"],water:[1,"Toprak iyice kuruyunca; saksıda yazın haftada bir"],soil:"Kumlu, kireçli, süzek",temp:"−7 °C'ye kadar dayanır",humidity:"Düşük",feed:"İlkbaharda yavaş salınımlı gübre"},
  good:["Geniş, ağır, delikli saksı","Kış sonunda şekil budaması"],
  bad:["Kapalı, karanlık oda","Sürekli ıslak toprak"],
  toxic:"Evcil hayvanlar için zehirsizdir.",
  shape:{t:"tree",center:"#3D4A26"}},
 {"id":"monstera","name":"Deve tabanı","latin":"Monstera deliciosa","aliases":["monstera","deve tabanı","delikli yaprak","monstera deliciosa"],"kind":"Yapraklı saksı bitkisi","blurb":"Delikli, iri yapraklarıyla salonların gözdesi. Hızlı büyür; dolaylı ışık ve tutunacak bir destek verilirse kocaman olur.","colors":[{"n":"Yeşil","hex":"#2F6B3E","m":"bolluk ve uzun ömür"},{"n":"Alacalı","hex":"#DCE5D3","m":"nadirlik ve özgünlük"}],"care":{"light":[2,"Parlak ama dolaylı ışık; doğrudan öğle güneşi yaprağı yakar"],"water":[2,"Toprağın üst 3–5 cm'si kuruyunca; kışın daha seyrek"],"soil":"Havadar, kabuk ve perlit karışımlı saksı toprağı","temp":"18–27 °C","humidity":"Orta–yüksek","feed":"İlkbahar–yaz ayda bir yeşil bitki gübresi"},"good":["Tırmanması için yosun çubuğu","Yaprakları ayda bir nemli bezle silmek","İki yılda bir, bir boy büyük saksı"],"bad":["Tabağında su bekletmek","Soğuk cam ve cereyan","Karanlık köşe (yeni yapraklar delik açmaz)"],"toxic":"Kalsiyum oksalat kristalleri içerir; çiğnenirse ağızda yanma ve salya yapar. Kedi ve köpekler için zehirlidir.","shape":{"t":"tree","center":"#2F6B3E"}},
 {"id":"pothos","name":"Salon sarmaşığı","latin":"Epipremnum aureum","aliases":["pothos","potos","şeytan sarmaşığı","salon sarmaşığı","epipremnum"],"kind":"Sarkan yapraklı bitki","blurb":"Kalp biçimli yaprakları raflardan aşağı sarkan, neredeyse öldürülemeyen bir başlangıç bitkisi. Az ışıkta da idare eder.","colors":[{"n":"Yeşil","hex":"#3E7D3A","m":"yenilenme ve umut"},{"n":"Sarı alacalı","hex":"#D8D46A","m":"neşe ve canlılık"},{"n":"Beyaz alacalı","hex":"#E8ECDF","m":"sadelik"}],"care":{"light":[1,"Az ışığa dayanır; alacalı yapraklar için parlak dolaylı ışık daha iyi"],"water":[2,"Toprak yarısına kadar kuruyunca; yapraklar hafif sarkınca sula"],"soil":"Standart, süzek saksı toprağı","temp":"16–29 °C","humidity":"Orta","feed":"Büyüme döneminde 4–6 haftada bir"},"good":["Uzayan dalları kesip suda köklendirmek","Askılı saksı ya da raf kenarı","Arada bir yaprak duşu"],"bad":["Sürekli ıslak toprak","Doğrudan güneş","10 °C altı soğuk"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağız tahrişi, salya ve kusma yapar.","shape":{"t":"tree","center":"#3E7D3A"}},
 {"id":"pasakilici","name":"Paşa kılıcı","latin":"Dracaena trifasciata","aliases":["sansevieria","kaynana dili","paşa kılıcı","yılan bitkisi","sansevyerya"],"kind":"Sukulent yapraklı bitki","blurb":"Dik, kılıç gibi yapraklarıyla az ışığa ve unutkan sulamaya en dayanıklı ev bitkilerinden biri.","colors":[{"n":"Yeşil","hex":"#3B6E46","m":"dayanıklılık"},{"n":"Sarı kenarlı","hex":"#C9C25A","m":"koruma ve sağlam duruş"}],"care":{"light":[1,"Az ışıkta yaşar, parlak dolaylı ışıkta daha hızlı büyür"],"water":[1,"Toprak tamamen kuruyunca; kışın ayda bir bile yeter"],"soil":"Kaktüs ve sukulent toprağı, bol drenaj","temp":"15–29 °C","humidity":"Düşük–orta","feed":"Yazın 2 ayda bir, yarım dozda"},"good":["Seyrek sulanmak","Ağır, devrilmeyen saksı","Kalabalıklaşınca bölerek çoğaltmak"],"bad":["Fazla sulama (en sık ölüm nedeni)","Yaprak rozetinin içine su kaçması","Donma"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma ve ishale yol açabilir.","shape":{"t":"tree","center":"#3B6E46"}},
 {"id":"zz","name":"ZZ bitkisi","latin":"Zamioculcas zamiifolia","aliases":["zz","zamioculcas","zamya","zamiokulkas","zz bitkisi"],"kind":"Yapraklı saksı bitkisi","blurb":"Parlak, mumsu yaprakları ve toprak altındaki su depolayan yumrularıyla haftalarca susuz kalabilen bir ofis klasiği.","colors":[{"n":"Yeşil","hex":"#2E5E36","m":"büyüme ve sebat"},{"n":"Siyah (Raven)","hex":"#1F2A22","m":"gizem ve zarafet"}],"care":{"light":[1,"Az ışığa dayanır; parlak dolaylı ışıkta gürleşir"],"water":[1,"Toprak tamamen kuruyunca, 2–3 haftada bir"],"soil":"Süzek, kumlu saksı toprağı","temp":"18–26 °C","humidity":"Düşük–orta","feed":"Yazın 6–8 haftada bir yarım doz"},"good":["Seyrek ama derin sulama","Ofis ışığı","Yaprak tozunu silmek"],"bad":["Islak toprak (yumru çürür)","Soğuk cam kenarı","Gereğinden büyük saksı"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağız tahrişi ve kusma yapabilir. Özsuyuyla çalışırken eldiven kullan.","shape":{"t":"tree","center":"#2E5E36"}},
 {"id":"aloe","name":"Aloe vera","latin":"Aloe vera","aliases":["aloe","sarısabır","aloe vera","aleo vera"],"kind":"Sukulent","blurb":"Etli, jel dolu yapraklarıyla hem pencere kenarı süsü hem de evde küçük yanıklar için bilinen bir bitki.","colors":[{"n":"Yeşil","hex":"#5C8A5A","m":"şifa ve koruma"},{"n":"Sarı (çiçek)","hex":"#E9B841","m":"neşe"}],"care":{"light":[3,"Bol ışık; güneye bakan pencere ya da yarı gölge balkon"],"water":[1,"Toprak tamamen kuruyunca; kışın ayda bir"],"soil":"Kaktüs toprağı ya da kumlu karışım","temp":"13–27 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir sukulent gübresi"},"good":["Pişmiş topraktan, delikli saksı","Yavruları ayırıp ayrı saksıya dikmek","Yazın balkonda temiz hava"],"bad":["Islak toprak","Donma","Birden doğrudan güneşe çıkarmak (yanar; yavaş alıştır)"],"toxic":"Yaprak kabuğundaki sarı özsu (aloin) kedi ve köpeklerde kusma ve ishal yapar; zehirlidir.","shape":{"t":"tree","center":"#5C8A5A"}},
 {"id":"kaktus","name":"Kaktüs","latin":"Cactaceae","aliases":["kaktus","kaktüs","cactus","dikenli bitki"],"kind":"Sukulent / kaktüs","blurb":"Gövdesinde su depolayan, çöllerden gelen dikenli bitkiler ailesi. Bol ışık ve çok az suyla yıllarca yaşar; doğru kışlatılırsa çiçek de açar.","colors":[{"n":"Yeşil","hex":"#5E8C4F","m":"dayanıklılık"},{"n":"Pembe (çiçek)","hex":"#E77AA2","m":"beklenmedik sevgi"},{"n":"Sarı (çiçek)","hex":"#F2C744","m":"sabır"}],"care":{"light":[3,"En aydınlık pencere; günde birkaç saat doğrudan güneş"],"water":[1,"Yazın toprak tamamen kuruyunca; kışın neredeyse hiç"],"soil":"Kaktüs toprağı, bol kum ve perlit","temp":"Yazın 20–35 °C; kışın serin (8–12 °C) dinlenme","humidity":"Düşük","feed":"Yazın ayda bir kaktüs gübresi"},"good":["Kışın serin, kuru dinlenme (çiçeklenmeyi tetikler)","Dar, delikli saksı","Saksı değiştirirken kalın eldiven ya da katlanmış gazete"],"bad":["Kışın sıcak ve sulanan oda","Gölge (bitki incelip uzar)","Su tutan toprak"],"toxic":"Çoğu kaktüs zehirsizdir; tehlike dikenlerdir. Kaktüse benzeyen bazı sütleğenler (Euphorbia) ise zehirli özsu taşır.","shape":{"t":"tree","center":"#5E8C4F"}},
 {"id":"sukulent","name":"Sukulent (Ekeverya)","latin":"Echeveria","aliases":["sukulent","ekeverya","echeveria","taş gülü","succulent"],"kind":"Sukulent","blurb":"Gül gibi dizilmiş etli yapraklarıyla küçük saksıların ve teraryumların yıldızı. Işık ister, suyu az.","colors":[{"n":"Mavi-yeşil","hex":"#8FAFA8","m":"huzur"},{"n":"Pembe uçlu","hex":"#D9A0B0","m":"zarafet"},{"n":"Mor","hex":"#8C6A92","m":"gizem"}],"care":{"light":[3,"Bol ışık; ışık azsa rozet açılıp uzar"],"water":[1,"Toprak tamamen kuruyunca; toprağa ya da dipten, rozetin ortasına değil"],"soil":"Kaktüs toprağı ya da kum–perlit karışımı","temp":"10–27 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir yarım doz"},"good":["Yapraktan çoğaltmak","Sığ, delikli saksı","Güneye bakan pencere"],"bad":["Rozetin içinde su kalması","Deliksiz dekoratif saksılar","Gölge"],"toxic":"Ekeverya kedi ve köpekler için zehirsiz kabul edilir.","shape":{"t":"mum","center":"#8FAFA8"}},
 {"id":"barisicegi","name":"Barış çiçeği","latin":"Spathiphyllum","aliases":["spatifilyum","barış çiçeği","yelken çiçeği","spathiphyllum","barış zambağı"],"kind":"Çiçekli saksı bitkisi","blurb":"Koyu yeşil yaprakların arasından beyaz yelken gibi çiçekler çıkaran, az ışıkta da çiçek açabilen bir ev bitkisi. Susayınca yapraklarını sarkıtıp haber verir.","colors":[{"n":"Beyaz","hex":"#F4F4EE","m":"barış ve huzur"},{"n":"Yeşil","hex":"#2D5E3A","m":"yenilenme"}],"care":{"light":[1,"Az ya da orta dolaylı ışık; doğrudan güneş yaprağı yakar"],"water":[3,"Toprak hep hafif nemli kalsın; yapraklar sarkınca hemen sula"],"soil":"Humuslu, nem tutan ama süzek saksı toprağı","temp":"18–27 °C","humidity":"Yüksek","feed":"İlkbahar–yaz 6 haftada bir"},"good":["Banyo gibi nemli, aydınlık yerler","Solan çiçek sapını dipten kesmek","Yaprak duşu"],"bad":["Toprağın tamamen kuruması","Doğrudan güneş","Kireçli su (yaprak uçları kahverengileşir)"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağız tahrişi ve salya yapar.","shape":{"t":"lily","center":"#E8E2B0"}},
 {"id":"ataturkcicegi","name":"Atatürk çiçeği","latin":"Euphorbia pulcherrima","aliases":["atatürk çiçeği","ataturk cicegi","poinsettia","noel çiçeği","euphorbia pulcherrima"],"kind":"Kış saksı bitkisi","blurb":"Asıl çiçeği küçücüktür; göz alan kırmızı kısım renklenen yapraklardır (örtü yaprak). Kasım–aralıkta, kısalan günlerle renklenir.","colors":[{"n":"Kırmızı","hex":"#C21F34","m":"kutlama ve sıcaklık"},{"n":"Beyaz","hex":"#F2EFE4","m":"umut"},{"n":"Pembe","hex":"#E58FAA","m":"şefkat"}],"care":{"light":[3,"Parlak dolaylı ışık; günde 6 saat aydınlık"],"water":[2,"Toprak üstten kuruyunca; tabakta su bırakmadan"],"soil":"Süzek saksı toprağı","temp":"16–22 °C; 13 °C altı ve cereyan zarar verir","humidity":"Orta","feed":"İlkbahar–yaz ayda bir; renklenme döneminde verme"},"good":["Eve getirirken soğuktan sarılı taşımak","Sıcaklığı sabit, aydınlık oda","Yeniden renklendirmek için ekimden itibaren 6–8 hafta, her gece 14 saat tam karanlık"],"bad":["Soğuk cam ve kapı ağzı","Fazla sulama","Kalorifer üstü"],"toxic":"Beyaz özsuyu cildi ve ağzı tahriş eder; yenirse kedi ve köpeklerde hafif kusma yapabilir. Sanıldığı kadar zehirli değildir ama dikkat edin.","shape":{"t":"gerbera","center":"#E3C04B"}},
 {"id":"sardunya","name":"Sardunya","latin":"Pelargonium","aliases":["sardunya","itır","pelargonium","geranium","ıtır"],"kind":"Balkon çiçeği","blurb":"Balkon ve pencere önlerinin yaz boyu açan, kolay çoğalan klasiği. Güneşi sever, suyu az ister.","colors":[{"n":"Kırmızı","hex":"#C7283B","m":"dostluk ve sıcak karşılama"},{"n":"Pembe","hex":"#E880A4","m":"zarafet ve minnet"},{"n":"Beyaz","hex":"#F4F2EA","m":"saflık"},{"n":"Mercan","hex":"#EE7A62","m":"canlılık"}],"care":{"light":[3,"Tam güneş ya da çok parlak ışık"],"water":[2,"Toprak üstten kuruyunca; fazla su gövdeyi çürütür"],"soil":"Süzek, hafif kumlu saksı toprağı","temp":"10–27 °C; dona dayanmaz","humidity":"Düşük–orta","feed":"Yazın 2 haftada bir çiçek gübresi"},"good":["Solan çiçek başlarını koparmak","Sonbaharda çelikle çoğaltmak","Kışı aydınlık, serin bir odada geçirmek"],"bad":["Islak, ağır toprak","Gölge","Yaprakları akşam ıslatmak"],"toxic":"Kedi ve köpeklerde kusma, iştahsızlık ve ciltte tahriş yapabilir; zehirlidir.","shape":{"t":"hydrangea","center":"#E9C24B"}},
 {"id":"begonya","name":"Begonya","latin":"Begonia","aliases":["begonya","begonia","mum begonyası","begoniya"],"kind":"Çiçekli saksı bitkisi","blurb":"Mumsu yapraklı küçük türlerden desenli yapraklı iri türlere kadar geniş bir aile. Gölgeli balkon ve aydınlık iç mekân için ideal.","colors":[{"n":"Kırmızı","hex":"#C73446","m":"tutku"},{"n":"Pembe","hex":"#EE9AB2","m":"incelik"},{"n":"Beyaz","hex":"#F5F3EC","m":"masumiyet"},{"n":"Turuncu","hex":"#F08C47","m":"sıcaklık"}],"care":{"light":[2,"Parlak dolaylı ışık ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca, yaprakları ıslatmadan"],"soil":"Hafif, humuslu ve süzek toprak","temp":"16–24 °C","humidity":"Orta–yüksek (ama yaprak ıslak kalmasın)","feed":"Büyüme döneminde 2–3 haftada bir yarım doz"},"good":["Saksı altında nemli çakıl tabağı","Solan çiçekleri temizlemek","Havadar ortam"],"bad":["Yaprakları ıslatmak (külleme)","Soğuk ve cereyan","Fazla sulama"],"toxic":"Özellikle yumruları kedi ve köpeklerde ağız tahrişi ve kusma yapar; zehirlidir.","shape":{"t":"rose","center":"#E9C24B"}},
 {"id":"kaucuk","name":"Kauçuk ağacı","latin":"Ficus elastica","aliases":["kauçuk","kaucuk","ficus elastica","lastik ağacı","kauçuk bitkisi"],"kind":"Yapraklı saksı bitkisi","blurb":"Kalın, parlak, deri gibi yapraklarıyla yıllar içinde tavana uzanabilen dayanıklı bir iç mekân ağacı.","colors":[{"n":"Koyu yeşil","hex":"#24452E","m":"istikrar"},{"n":"Bordo","hex":"#4A1F28","m":"güç"},{"n":"Alacalı","hex":"#C9D4B6","m":"özgünlük"}],"care":{"light":[2,"Parlak dolaylı ışık; az ışıkta yaprak döker"],"water":[2,"Toprağın üst 3 cm'si kuruyunca"],"soil":"Süzek, verimli saksı toprağı","temp":"16–27 °C","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Yaprakları nemli bezle silmek","Sabit bir yer","Boylanınca tepeden budayarak dallandırmak"],"bad":["Sık yer değiştirmek (yaprak döker)","Soğuk cereyan","Islak toprak"],"toxic":"Beyaz özsuyu cildi tahriş eder; yenirse kedi ve köpeklerde ağız tahrişi ve kusma yapabilir.","shape":{"t":"tree","center":"#24452E"}},
 {"id":"benjamin","name":"Benjamin","latin":"Ficus benjamina","aliases":["benjamin","benjamin ağacı","ficus benjamina","fikus"],"kind":"İç mekân ağacı","blurb":"İnce dalları ve küçük parlak yapraklarıyla zarif bir iç mekân ağacı. Yerini sever; taşınınca yapraklarını dökerek tepki verir.","colors":[{"n":"Yeşil","hex":"#3D6B3A","m":"huzur"},{"n":"Alacalı","hex":"#CFD9B8","m":"zarafet"}],"care":{"light":[2,"Parlak dolaylı ışık; sabah güneşi iyi gelir"],"water":[2,"Toprak üstten kuruyunca, düzenli aralıklarla"],"soil":"Süzek saksı toprağı","temp":"16–24 °C","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Hep aynı yerde durmak","Düzenli sulama temposu","İlkbaharda hafif budama"],"bad":["Yer değişikliği","Cereyan ve kalorifer","Düzensiz sulama"],"toxic":"Özsuyu ciltte tahriş yapar; yenirse kedi ve köpeklerde kusma yapabilir.","shape":{"t":"tree","center":"#3D6B3A"}},
 {"id":"paraagaci","name":"Para ağacı","latin":"Crassula ovata","aliases":["para ağacı","yeşim bitkisi","crassula","para çiçeği","jade"],"kind":"Sukulent","blurb":"Etli, yuvarlak yaprakları ve kalınlaşan gövdesiyle minik bir ağaca benzeyen, yıllarca yaşayan bir sukulent. Halk arasında bolluk getirdiğine inanılır.","colors":[{"n":"Yeşil","hex":"#4E7D4C","m":"bolluk ve bereket"},{"n":"Kırmızı kenarlı","hex":"#B0573E","m":"şans"},{"n":"Beyaz (çiçek)","hex":"#F3EEF0","m":"dostluk"}],"care":{"light":[3,"Bol ışık; birkaç saat doğrudan güneş yaprak kenarını kızartır"],"water":[1,"Toprak tamamen kuruyunca; kışın çok seyrek"],"soil":"Kaktüs toprağı","temp":"10–27 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir yarım doz"},"good":["Ağır, devrilmeyen saksı","Yaprak ya da dal çeliğiyle çoğaltmak","Kışın serin ve aydınlık dinlenme"],"bad":["Islak toprak","Gölge","Donma"],"toxic":"Kedi ve köpeklerde kusma ve halsizliğe yol açabilir; zehirlidir.","shape":{"t":"tree","center":"#4E7D4C"}},
 {"id":"yukka","name":"Yukka","latin":"Yucca elephantipes","aliases":["yukka","yucca","avize ağacı","fil ayağı yukka"],"kind":"İç mekân ağacı","blurb":"Kalın gövdesinin üstünde sivri yaprak demetleri taşıyan, kuraklığa dayanıklı bir iç mekân ağacı.","colors":[{"n":"Yeşil","hex":"#4C7A45","m":"direnç"},{"n":"Krem kenarlı","hex":"#E2DFB4","m":"aydınlık"}],"care":{"light":[3,"Bol ışık; az ışıkta yapraklar incelir"],"water":[1,"Toprağın yarısı kuruyunca; kışın seyrek"],"soil":"Süzek, kumlu toprak","temp":"10–27 °C","humidity":"Düşük","feed":"Yazın ayda bir"},"good":["Yazın balkonda yarı gölge","Kuruyan alt yaprakları dipten almak","Ağır saksı"],"bad":["Fazla sulama","Karanlık köşe","Tabakta su"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma yapabilir.","shape":{"t":"tree","center":"#4C7A45"}},
 {"id":"difenbahya","name":"Difenbahya","latin":"Dieffenbachia","aliases":["difenbahya","dieffenbachia","dilsiz kamış"],"kind":"Yapraklı saksı bitkisi","blurb":"Krem lekeli iri yapraklarıyla gösterişli bir salon bitkisi. Güzeldir ama özsuyu nedeniyle çocuk ve hayvanlardan uzak tutulmalıdır.","colors":[{"n":"Yeşil-krem","hex":"#B8C99A","m":"canlılık"},{"n":"Koyu yeşil","hex":"#2F5B35","m":"sağlamlık"}],"care":{"light":[2,"Parlak dolaylı ışık ya da yarı gölge"],"water":[2,"Toprağın üst 2–3 cm'si kuruyunca"],"soil":"Humuslu, süzek toprak","temp":"18–27 °C","humidity":"Orta–yüksek","feed":"İlkbahar–yaz ayda bir"},"good":["Yaprakları silmek","Saksıyı arada bir çevirmek (düz büyüsün)","Budarken eldiven"],"bad":["Soğuk","Doğrudan güneş","Islak toprak"],"toxic":"Çok zehirlidir: kalsiyum oksalat ağızda ve boğazda şiddetli yanma, şişme ve konuşamama yapabilir. Çocuk ve hayvanlardan uzak tut.","shape":{"t":"tree","center":"#2F5B35"}},
 {"id":"antoryum","name":"Antoryum","latin":"Anthurium andraeanum","aliases":["antoryum","anthurium","flamingo çiçeği","kalp çiçeği"],"kind":"Çiçekli saksı bitkisi","blurb":"Parlak, kalp biçimli “çiçeği” aslında renkli bir örtü yapraktır; doğru yerde neredeyse bütün yıl açar.","colors":[{"n":"Kırmızı","hex":"#C4192F","m":"tutku ve konukseverlik"},{"n":"Pembe","hex":"#EC8CA9","m":"romantizm"},{"n":"Beyaz","hex":"#F3F1E7","m":"masumiyet"}],"care":{"light":[2,"Parlak dolaylı ışık; doğrudan güneş yakar"],"water":[2,"Toprak üstten kuruyunca; tabakta su bırakma"],"soil":"Orkide kabuğu ve torf karışımı, çok havadar","temp":"18–27 °C","humidity":"Yüksek","feed":"Büyüme döneminde ayda bir, fosforlu"},"good":["Nemli, aydınlık banyo","Yaprak duşu","Solan çiçek sapını dipten kesmek"],"bad":["Kuru hava","Soğuk","Ağır, su tutan toprak"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağız tahrişi ve salya yapar.","shape":{"t":"lily","center":"#E7C14C"}},
 {"id":"kalanso","name":"Kalanşo","latin":"Kalanchoe blossfeldiana","aliases":["kalanşo","kalanso","kalanchoe","kalançe"],"kind":"Çiçekli sukulent","blurb":"Etli yaprakları üstünde haftalarca açık kalan çiçek demetleriyle kışın da renk veren, az sulanan bir saksı çiçeği.","colors":[{"n":"Kırmızı","hex":"#C7303F","m":"sevgi"},{"n":"Turuncu","hex":"#EE8239","m":"neşe"},{"n":"Sarı","hex":"#F3C844","m":"dostluk"},{"n":"Pembe","hex":"#E987A7","m":"incelik"}],"care":{"light":[3,"Bol ışık; kışın en aydınlık pencere"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı ya da süzek karışım","temp":"13–24 °C","humidity":"Düşük","feed":"Çiçeklenme döneminde ayda bir"},"good":["Solan demetleri kesmek","Yeniden çiçek için sonbaharda 6 hafta uzun geceler (günde 14 saat karanlık)","Delikli saksı"],"bad":["Fazla sulama","Gölge","Soğuk cam"],"toxic":"Kalp glikozitleri içerir; kedi ve köpeklerde kusma, ishal ve nadiren kalp ritmi bozukluğu yapabilir. Zehirlidir.","shape":{"t":"hydrangea","center":"#E8C14A"}},
 {"id":"siklamen","name":"Sıklamen","latin":"Cyclamen persicum","aliases":["sıklamen","siklamen","tavşan kulağı","cyclamen","domuz turpu"],"kind":"Kış çiçeği (yumrulu)","blurb":"Geriye kıvrık taç yapraklarıyla kelebeğe benzeyen, kışın açan yumrulu bir bitki. Anadolu'da yabani akrabaları yetişir; serin odayı sever.","colors":[{"n":"Pembe","hex":"#E77EA2","m":"şefkat"},{"n":"Kırmızı","hex":"#C42A49","m":"derin sevgi"},{"n":"Beyaz","hex":"#F5F2EC","m":"saflık"},{"n":"Mor","hex":"#8D4B8E","m":"vefa"}],"care":{"light":[2,"Parlak dolaylı ışık"],"water":[2,"Alttan sula: saksıyı 15 dakika suya otur; yumruya ve yaprağa su değmesin"],"soil":"Hafif, süzek, humuslu toprak","temp":"10–18 °C; sıcak odada çabuk solar","humidity":"Orta","feed":"Çiçeklenmede 2–3 haftada bir yarım doz"},"good":["Serin bir oda ya da kapalı balkon","Solan çiçeği sapıyla birlikte burarak çekmek","Yazın yumruyu kuru dinlendirmek"],"bad":["Kalorifer yanı","Yumrunun üstünden sulamak","20 °C üstü sıcaklık"],"toxic":"Yumrusu kedi ve köpekler için zehirlidir; kusma ve ishal yapar.","shape":{"t":"orchid","center":"#9E3D66"}},
 {"id":"feslegen","name":"Fesleğen","latin":"Ocimum basilicum","aliases":["fesleğen","feslegen","reyhan","basil","ocimum"],"kind":"Aromatik ot","blurb":"Kokulu yapraklarıyla mutfağın ve pencere önlerinin vazgeçilmezi. Sıcağı ve güneşi sever; uçlarını kopardıkça gürleşir.","colors":[{"n":"Yeşil","hex":"#4C8C3E","m":"iyi dilek ve sevgi"},{"n":"Mor (reyhan)","hex":"#5B2E55","m":"bağlılık"}],"care":{"light":[3,"Günde 6+ saat güneş"],"water":[3,"Toprak hep hafif nemli; sıcakta her gün kontrol et"],"soil":"Verimli, süzek toprak","temp":"18–30 °C; 10 °C altı zarar verir","humidity":"Orta","feed":"Yazın 2–3 haftada bir organik gübre"},"good":["Çiçek tomurcuklarını koparmak (yaprak acılaşmasın)","Uçlarından düzenli hasat","Sabah sulamak"],"bad":["Soğuk ve cereyan","Gölge","Çiçeğe kaçmasına izin vermek"],"toxic":"Kedi ve köpekler için zehirsizdir.","shape":{"t":"lavender","center":"#F3F1E6"}},
 {"id":"nane","name":"Nane","latin":"Mentha spicata","aliases":["nane","mentha","bahçe nanesi","spearmint"],"kind":"Aromatik ot","blurb":"Hızla yayılan, serinletici kokulu bir ot. Saksıda tutmak iyidir; bahçede bırakılırsa her yeri kaplar.","colors":[{"n":"Yeşil","hex":"#3F8A4D","m":"tazelik ve misafirperverlik"},{"n":"Lila (çiçek)","hex":"#B9A1CF","m":"sıcaklık"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Toprak hep nemli"],"soil":"Nem tutan, verimli toprak","temp":"15–27 °C; kışın toprak altında dinlenir","humidity":"Orta–yüksek","feed":"Ayda bir hafif gübre"},"good":["Kendi saksısında yetiştirmek","Sık hasat","Çiçeklenmeden önce kesmek"],"bad":["Kuruması","Bahçede sınırsız bırakmak (istilacıdır)","Yaprak pası olan dalları bırakmak"],"toxic":"Kedi ve köpeklerde çok miktarda yenirse kusma ve ishal yapabilir.","shape":{"t":"lavender","center":"#B9A1CF"}},
 {"id":"biberiye","name":"Biberiye","latin":"Salvia rosmarinus","aliases":["biberiye","rosmarinus","rosemary","kuşdili"],"kind":"Aromatik çalı","blurb":"İğne gibi kokulu yapraklarıyla Akdeniz mutfağının ve kuru bahçelerin dayanıklı çalısı. Az sulanmayı ve bol güneşi sever.","colors":[{"n":"Yeşil","hex":"#5E7F62","m":"hatıra ve sadakat"},{"n":"Mavi (çiçek)","hex":"#8EA6D6","m":"sevgi"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kuruyunca; fazla sudan hoşlanmaz"],"soil":"Kumlu, kireçli, süzek toprak","temp":"Hafif dona dayanır; saksıdakini −5 °C altında koru","humidity":"Düşük","feed":"Çok az; yılda bir kez yeter"},"good":["Hasattan sonra uçları kısaltmak","Taşlık ve kuru bahçe","Kışın saksıdakini aydınlık, serin bir yere almak"],"bad":["Islak toprak (kök çürür)","Gölge","Kışın kapalı, sıcak oda"],"toxic":"Kedi ve köpekler için zehirsizdir.","shape":{"t":"lavender","center":"#8EA6D6"}},
 {"id":"yasemin","name":"Yasemin","latin":"Jasminum officinale","aliases":["yasemin","jasmine","jasminum","beyaz yasemin"],"kind":"Kokulu sarılıcı","blurb":"Yaz akşamlarını kokusuyla dolduran, beyaz yıldız çiçekli bir sarılıcı. Çit, pergola ve balkon korkulukları için idealdir.","colors":[{"n":"Beyaz","hex":"#F7F5EE","m":"sevgi ve zarafet"},{"n":"Sarı","hex":"#F0CF4E","m":"neşe ve alçakgönüllülük"}],"care":{"light":[3,"Güneş ya da parlak yarı gölge"],"water":[2,"Toprak üstten kuruyunca; yazın daha sık"],"soil":"Verimli, süzek toprak","temp":"Hafif dona dayanır; saksıdakini sert soğukta koru","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Tutunacağı bir tel ya da pergola","Çiçeklenmeden sonra budama","Kapının ya da oturma yerinin yakını (koku)"],"bad":["Derin gölge","Su birikmesi","Çiçek öncesi sert budama"],"toxic":"Gerçek yasemin (Jasminum) kedi ve köpekler için zehirsizdir. “Yasemin” diye satılan bazı başka bitkiler (ör. Gelsemium) ise zehirlidir.","shape":{"t":"narcissus","center":"#F1E7B0"}},
 {"id":"begonvil","name":"Begonvil","latin":"Bougainvillea","aliases":["begonvil","bougainvillea","gelin duvağı","kağıt çiçeği"],"kind":"Sarılıcı çalı","blurb":"Ege ve Akdeniz evlerinin duvarlarını kaplayan, kâğıt gibi renkli örtü yapraklı bir sarılıcı. Sıcağı, güneşi ve kuru toprağı sever.","colors":[{"n":"Fuşya","hex":"#C2267A","m":"tutku ve canlılık"},{"n":"Mor","hex":"#8A3A97","m":"asalet"},{"n":"Beyaz","hex":"#F4F1EA","m":"saflık"},{"n":"Turuncu","hex":"#EE8740","m":"coşku"}],"care":{"light":[3,"Tam güneş; günde 6+ saat"],"water":[1,"Toprak kuruyunca; biraz susuz kalınca daha çok çiçek açar"],"soil":"Süzek, kumlu toprak","temp":"Sıcağı sever; 5 °C altında yaprak döker, dona dayanmaz","humidity":"Düşük–orta","feed":"Yazın ayda bir, azotu düşük çiçek gübresi"},"good":["Güney duvarı","Çiçeklenmeden sonra budama","Dikenli dallar için eldiven"],"bad":["Fazla su ve azotlu gübre (yaprak verir, çiçek vermez)","Sık saksı değiştirmek (kökleri hassastır)","Soğuk kış"],"toxic":"Dikenli dalları ve özsuyu ciltte hafif tahriş yapabilir; yenirse hafif mide rahatsızlığı bildirilmiştir.","shape":{"t":"hydrangea","center":"#F2E8C8"}},
 {"id":"frezya","name":"Frezya","latin":"Freesia × hybrida","aliases":["frezya","freesia","frezia"],"kind":"Soğanlı / kesme çiçek","blurb":"Tek yöne dizilen boru biçimli çiçekleri ve tatlı kokusuyla buketlerin sevilen kokulu çiçeği. Vazoda bir haftadan uzun dayanır.","colors":[{"n":"Beyaz","hex":"#F6F3E8","m":"masumiyet ve saflık"},{"n":"Sarı","hex":"#F2CD45","m":"dostluk ve neşe"},{"n":"Pembe","hex":"#EE9DB7","m":"şefkat"},{"n":"Mor","hex":"#8C5BB0","m":"zarafet"},{"n":"Kırmızı","hex":"#C93A4A","m":"güven"}],"care":{"light":[3,"Bol ışık; serin ve aydınlık bir yer"],"water":[2,"Büyürken toprağı hafif nemli tut; çiçek bitince azalt"],"soil":"Kumlu, iyi drene olan toprak","temp":"10–20 °C","humidity":"Orta","feed":"Tomurcuk görünce potasyumlu sıvı gübre"},"good":["Serin, aydınlık pencere önü","İnce sapları için destek çubuğu","Buket: sapı eğik kesip temiz suya koymak"],"bad":["Sıcak oda (tomurcuklar açmadan kurur)","Islak kalan soğan","Meyve kasesinin yanı (etilen gazı)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"lily","center":"#F2D25A"}},
 {"id":"sebboy","name":"Şebboy","latin":"Matthiola incana","aliases":["şebboy","sebboy","stock","matthiola","şeb-i bûy"],"kind":"İki yıllık / kesme çiçek","blurb":"Adı Farsça “gece kokusu”ndan gelir; akşamları yoğunlaşan karanfilimsi kokusuyla eski İstanbul bahçelerinin çiçeği.","colors":[{"n":"Mor","hex":"#8E5BA8","m":"kalıcı güzellik"},{"n":"Pembe","hex":"#EFA3BE","m":"mutluluk"},{"n":"Beyaz","hex":"#F5F2E9","m":"saflık"},{"n":"Krem","hex":"#F1E3C2","m":"sakinlik"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca; yapraklarını ıslatmadan"],"soil":"Kireçli ya da nötr, verimli bahçe toprağı","temp":"10–20 °C","humidity":"Orta","feed":"Ayda bir dengeli gübre"},"good":["Serin bahar ve sonbahar","Balkonda pencereye yakın saksı (kokusu içeri dolsun)","Solan başakları kesmek"],"bad":["Yaz sıcağı","Fazla gübre (yaprak yapar, çiçek azalır)","Sık ve havasız dikim (küf)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"hyacinth","center":"#F3E9C8"}},
 {"id":"lisyantus","name":"Lisyantus","latin":"Eustoma grandiflorum","aliases":["lisyantus","lisianthus","eustoma","Teksas gülü"],"kind":"Kesme çiçek","blurb":"Katmerli çeşitleri güle benzer ama daha narindir; düğün buketlerinin vazoda iki hafta dayanan sessiz yıldızı.","colors":[{"n":"Mor","hex":"#7D4E9E","m":"takdir ve hayranlık"},{"n":"Beyaz","hex":"#F7F5EE","m":"yeni başlangıç"},{"n":"Pembe","hex":"#F0A9C2","m":"incelik"},{"n":"Yeşil","hex":"#D2E3B8","m":"tazelik"}],"care":{"light":[3,"Bol ışık; öğle güneşinden hafif korunmuş"],"water":[2,"Toprak üstten kuruyunca, dipten"],"soil":"Hafif alkali, iyi drene olan toprak","temp":"15–24 °C","humidity":"Orta","feed":"2 haftada bir düşük azotlu gübre"},"good":["Buket: her gün suyu tazelemek","Alt yaprakları suya değmeyecek şekilde temizlemek","Saksıda: sıcak, aydınlık balkon"],"bad":["Ağır, ıslak toprak","Saksıda kış (çoğu tek yıllık yetişir)","Taç yapraklara su sıçratmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"rose","center":"#E6D8A0"}},
 {"id":"kardelen","name":"Kardelen","latin":"Galanthus","aliases":["kardelen","snowdrop","galanthus","aktaş"],"kind":"Soğanlı çiçek","blurb":"Karı delip çıkan ilk çiçek; ocak–mart arasında baharın geldiğini haber veren, başı eğik beyaz çan.","colors":[{"n":"Beyaz","hex":"#F8F8F2","m":"umut ve yeniden doğuş"}],"care":{"light":[2,"Kışın güneş, yazın gölge alan yer (ağaç altı ideal)"],"water":[2,"Büyüme döneminde nemli; yazın kendi hâline bırak"],"soil":"Humuslu, nemli ama su tutmayan toprak","temp":"−10–15 °C","humidity":"Orta","feed":"Gerekmez; sonbaharda yaprak çürüntüsü serpmek yeter"},"good":["Ağaç altında doğallaşmaya bırakmak","Yaprakları sararana kadar kesmemek","Sertifikalı fidanlıktan, üretilmiş soğan almak"],"bad":["Doğadan sökmek — yabani kardelenler koruma altındadır (CITES)","Yazın kuruyan soğanı sulamak","Sıcak, güneşli kuru yer"],"toxic":"Soğanı ve yaprakları zehirli alkaloitler içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"narcissus","center":"#7FAF5C"}},
 {"id":"gelincik","name":"Gelincik","latin":"Papaver rhoeas","aliases":["gelincik","rüzgâr gülü","poppy","papaver"],"kind":"Tek yıllık kır çiçeği","blurb":"İpek kâğıdı gibi kırmızı taç yaprakları, mayısta tarlaları boyayan kır çiçeği. Tohumdan kolayca yetişir, kendi kendini yeniden eker.","colors":[{"n":"Kırmızı","hex":"#D7262E","m":"anma, hayal ve geçicilik"},{"n":"Pembe","hex":"#EF8FA0","m":"nezaket"},{"n":"Beyaz","hex":"#F5F3EC","m":"huzur"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Çok az; yağmur genellikle yeter"],"soil":"Fakir, kumlu, iyi drene toprak","temp":"10–25 °C","humidity":"Düşük","feed":"Gerekmez; gübre çiçeği azaltır"},"good":["Tohumu sonbaharda ya da erken baharda doğrudan toprağa serpmek","Kendi tohumlamasına izin vermek","Kesme çiçek için sapı kesince ucunu alevle mühürlemek"],"bad":["Fide aktarmak (kökü kırılır)","Fazla su ve gübre","Gölge"],"toxic":"Alkaloitler içerir; kedi ve köpeklerde kusma, uyuşukluk yapabilir. Yedirme.","shape":{"t":"tulip","center":"#2B2420"}},
 {"id":"petunya","name":"Petunya","latin":"Petunia × atkinsiana","aliases":["petunya","petunia","surfinya"],"kind":"Mevsimlik balkon çiçeği","blurb":"Balkon saksılarından sarkan boru çiçekler; yaz boyunca durmadan açar, sarkan (surfinya) çeşitleri saksıları örter.","colors":[{"n":"Mor","hex":"#7A3E9D","m":"sakinlik"},{"n":"Pembe","hex":"#EF7FAE","m":"sevgi"},{"n":"Beyaz","hex":"#F7F5EF","m":"saflık"},{"n":"Kırmızı","hex":"#C52D45","m":"tutku"},{"n":"Mor-beyaz çizgili","hex":"#B58CCB","m":"neşe"}],"care":{"light":[3,"Günde en az 6 saat güneş"],"water":[3,"Yazın her gün ya da gün aşırı; saksı tamamen kurumasın"],"soil":"Torf bazlı, iyi drene saksı toprağı","temp":"15–30 °C","humidity":"Orta","feed":"Haftada bir demirli çiçek gübresi"},"good":["Solan çiçekleri koparmak","Temmuzda uzayan dalları üçte bir kısaltmak","Sarkan çeşitler için askılı saksı"],"bad":["Gölge","Kireçli suyla sulama (yapraklar sararır, demir eksikliği)","Saksıda su biriktirmek"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"lily","center":"#F5E9A0"}},
 {"id":"kadife","name":"Kadife çiçeği","latin":"Tagetes","aliases":["kadife çiçeği","kadife","marigold","tagetes","topkadife"],"kind":"Mevsimlik bahçe çiçeği","blurb":"Sarı ve turuncu top çiçekleri yazdan ilk dona kadar açar; kokusu bazı zararlıları sebze bahçesinden uzak tutar.","colors":[{"n":"Turuncu","hex":"#EE8A1E","m":"sıcaklık ve canlılık"},{"n":"Sarı","hex":"#F4C330","m":"neşe"},{"n":"Kızıl","hex":"#B5442A","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak kuruyunca, dipten"],"soil":"Sıradan bahçe toprağı; fazla verimli olmasın","temp":"18–30 °C","humidity":"Düşük","feed":"Gerekmez ya da ayda bir hafif"},"good":["Domates ve biberin yanına dikmek","Solan çiçekleri almak","Tohumdan nisan–mayısta ekmek"],"bad":["Gölge ve nemli hava (küf)","Yaprakları ıslatarak akşam sulamak","Aşırı gübre"],"toxic":"Hafif zehirlidir: yenirse mide bulantısı, özsuyu ciltte tahriş yapabilir.","shape":{"t":"mum","center":"#B5631C"}},
 {"id":"hercai","name":"Hercai menekşe","latin":"Viola × wittrockiana","aliases":["hercai menekşe","hercai","pansy","viola"],"kind":"Kış–bahar mevsimliği","blurb":"Soğuğa dayanıklı, “yüzü” olan çiçekleriyle kışın balkonu renklendiren mevsimlik; çiçekleri yenebilir.","colors":[{"n":"Mor","hex":"#5B3A8C","m":"düşünce ve hatırlama"},{"n":"Sarı","hex":"#F3D13B","m":"neşe"},{"n":"Beyaz","hex":"#F4F2EA","m":"masumiyet"},{"n":"Turuncu","hex":"#F0913A","m":"sıcaklık"},{"n":"Bordo","hex":"#7A1F38","m":"derin sevgi"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Humuslu, nemli tutan toprak","temp":"0–18 °C","humidity":"Orta","feed":"Ayda bir sıvı çiçek gübresi"},"good":["Ekim–kasımda dikmek, mayısa kadar açar","Solan çiçekleri koparmak","Yemeklik süs: pestisitsiz yetiştirilmiş çiçekler"],"bad":["Yaz sıcağı (uzar ve solar)","Kuruyan saksı","Kalorifer yanı"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"violet","center":"#F2C94C"}},
 {"id":"aslanagzi","name":"Aslanağzı","latin":"Antirrhinum majus","aliases":["aslanağzı","aslan ağzı","snapdragon","antirrhinum"],"kind":"Mevsimlik / kesme çiçek","blurb":"Yanından sıkınca açılıp kapanan “ağız” biçimli çiçekleri çocukların oyuncağıdır; başak hâlinde dizilir.","colors":[{"n":"Pembe","hex":"#EE8DB0","m":"zarafet"},{"n":"Sarı","hex":"#F2CF45","m":"neşe"},{"n":"Beyaz","hex":"#F6F4EC","m":"saflık"},{"n":"Kırmızı","hex":"#C73244","m":"güç"},{"n":"Turuncu","hex":"#EF8C40","m":"heves"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"10–22 °C","humidity":"Orta","feed":"2 haftada bir dengeli gübre"},"good":["Uzun çeşitlere destek","İlk başak bitince kesip ikinciyi açtırmak","Serin bahar ve sonbahar"],"bad":["Yaz ortası sıcağı","Yaprak ıslatma (pas hastalığı)","Sık dikim"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"hyacinth","center":"#F3D35A"}},
 {"id":"zinya","name":"Zinya","latin":"Zinnia elegans","aliases":["zinya","zinnia","kirlihanım"],"kind":"Tek yıllık bahçe çiçeği","blurb":"Tohumdan kolay yetişen, sıcağı seven renk cümbüşü; kestikçe yenisini açar, kelebekleri çağırır.","colors":[{"n":"Pembe","hex":"#EF7FA6","m":"eski dostları anmak"},{"n":"Kırmızı","hex":"#C9303E","m":"bağlılık"},{"n":"Turuncu","hex":"#F08A35","m":"neşe"},{"n":"Sarı","hex":"#F2CA3D","m":"günlük hatırlama"},{"n":"Beyaz","hex":"#F5F2E8","m":"iyilik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Haftada 1–2 kez, dipten"],"soil":"Verimli, iyi drene olan toprak","temp":"20–32 °C","humidity":"Düşük","feed":"Ayda bir dengeli gübre"},"good":["Tohumu toprak ısınınca doğrudan ekmek","Kesme çiçek için sabah kesmek","Seyrek dikim (hava dolaşsın)"],"bad":["Yaprak ıslatma (külleme)","Gölge","Soğuk bahar toprağı"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"gerbera","center":"#E2B33C"}},
 {"id":"kozmos","name":"Kozmos","latin":"Cosmos bipinnatus","aliases":["kozmos","cosmos","meksika yıldızı"],"kind":"Tek yıllık bahçe çiçeği","blurb":"Tüy gibi ince yaprakların üstünde sallanan papatyamsı çiçekler; fakir toprağı sever, kendi kendini tohumlar.","colors":[{"n":"Pembe","hex":"#EE93BB","m":"düzen ve uyum"},{"n":"Beyaz","hex":"#F7F5EE","m":"saflık"},{"n":"Bordo","hex":"#8C2340","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; yerleştikten sonra kuraklığa dayanır"],"soil":"Fakir ya da orta, iyi drene toprak","temp":"18–30 °C","humidity":"Düşük","feed":"Gerekmez (gübre çiçeği azaltır)"},"good":["Tohumu mayısta doğrudan toprağa ekmek","Uzun çeşitlere destek","Solan çiçekleri almak"],"bad":["Verimli, gübreli toprak (uzar, devrilir)","Gölge","Fazla su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2C230"}},
 {"id":"gazanya","name":"Gazanya","latin":"Gazania rigens","aliases":["gazanya","gazania","hazine çiçeği","güneş çiçeği"],"kind":"Kuraklığa dayanıklı yer örtücü","blurb":"Güneşte açıp bulutta kapanan, çizgili parlak çiçekler; deniz kenarında ve kurak bahçelerde zahmetsiz yetişir.","colors":[{"n":"Turuncu","hex":"#EF7E22","m":"coşku"},{"n":"Sarı","hex":"#F2C82F","m":"neşe"},{"n":"Kırmızı","hex":"#B93533","m":"güç"},{"n":"Pembe","hex":"#E57FA0","m":"şefkat"}],"care":{"light":[3,"Tam güneş (gölgede çiçekler açmaz)"],"water":[1,"Az; toprak tamamen kuruyunca"],"soil":"Kumlu, iyi drene olan toprak","temp":"15–30 °C","humidity":"Düşük","feed":"Ayda bir hafif çiçek gübresi"},"good":["Güneşli şev ve kaya bahçesi","Solan çiçekleri almak","Tuzlu deniz rüzgârına dayanır"],"bad":["Gölge","Ağır, ıslak toprak (kök çürür)","Fazla sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"gerbera","center":"#3A2A1A"}},
 {"id":"portulaka","name":"İpek çiçeği","latin":"Portulaca grandiflora","aliases":["ipek çiçeği","portulaka","semizotu çiçeği","moss rose"],"kind":"Sukulent yaz çiçeği","blurb":"Etli yaprakları ve ipek gibi parlak çiçekleriyle en sıcak, en kurak balkonda bile açar; çiçekleri öğlen açar.","colors":[{"n":"Fuşya","hex":"#D53A86","m":"neşe"},{"n":"Turuncu","hex":"#F0853A","m":"enerji"},{"n":"Sarı","hex":"#F3D03E","m":"dostluk"},{"n":"Beyaz","hex":"#F6F3EA","m":"saflık"}],"care":{"light":[3,"Tam güneş, en sıcak köşe"],"water":[1,"Az; toprak tamamen kuruyunca"],"soil":"Kumlu, çakıllı, fakir toprak","temp":"20–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Sığ, geniş saksı","Güney cephe","Kendi tohumlamasına bırakmak"],"bad":["Gölge (çiçek açmaz)","Fazla su","Zengin toprak"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde kusma ve halsizlik yapabilir.","shape":{"t":"rose","center":"#F2D04A"}},
 {"id":"glayol","name":"Glayöl","latin":"Gladiolus × hortulanus","aliases":["glayöl","glayol","gladiol","kılıç çiçeği","gladiolus"],"kind":"Soğanlı / kesme çiçek","blurb":"Kılıç gibi yapraklar arasından yükselen, metre boyunda çiçek başakları; yazın bahçenin ve büyük vazoların gösterişi.","colors":[{"n":"Kırmızı","hex":"#C52A3A","m":"güç ve dürüstlük"},{"n":"Beyaz","hex":"#F6F4EE","m":"masumiyet"},{"n":"Pembe","hex":"#EF92B0","m":"şefkat"},{"n":"Sarı","hex":"#F2CD47","m":"neşe"},{"n":"Mor","hex":"#7A3E92","m":"zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Haftada bir derin sulama"],"soil":"Verimli, iyi drene olan toprak","temp":"18–28 °C","humidity":"Orta","feed":"Dikimde ve tomurcukta potasyumlu gübre"},"good":["Nisan–hazirandan 2 haftada bir dikerek sürekli çiçek","Rüzgârlı yerde destek","Soğuk bölgede soğanı sonbaharda söküp saklamak"],"bad":["Gölge","Islak, ağır toprak","Her yıl aynı yere dikmek (hastalık)"],"toxic":"Soğanı zehirlidir; kedi ve köpeklerde kusma, salya ve ishal yapar.","shape":{"t":"hyacinth","center":"#F3E6A8"}},
 {"id":"susen","name":"Süsen","latin":"Iris germanica","aliases":["süsen","susen","iris","navruz"],"kind":"Çok yıllık bahçe çiçeği","blurb":"Sakallı taç yapraklarıyla mezarlıkların, eski bahçelerin ve kurak yamaçların dayanıklı çiçeği; nisan–mayısta açar.","colors":[{"n":"Mor","hex":"#5C3D99","m":"bilgelik ve umut"},{"n":"Mavi","hex":"#5A72C4","m":"güven"},{"n":"Beyaz","hex":"#F4F3EE","m":"saflık"},{"n":"Sarı","hex":"#F2CE4A","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; yerleşince kuraklığa dayanır"],"soil":"Kireçli, kumlu, iyi drene toprak","temp":"−15–30 °C","humidity":"Düşük","feed":"Baharda bir kez düşük azotlu gübre"},"good":["Rizomun üstü güneş görecek kadar yüzeyde dikmek","3–4 yılda bir ağustosta bölmek","Solan sapı dipten kesmek"],"bad":["Rizomu derine gömmek (çürür)","Gölge","Malç ile örtmek"],"toxic":"Rizomu ve yaprakları zehirlidir; kedi ve köpeklerde kusma, salya ve ishal yapar.","shape":{"t":"orchid","center":"#F1C93E"}},
 {"id":"dalya","name":"Yıldız çiçeği","latin":"Dahlia","aliases":["yıldız çiçeği","dalya","dahlia","dalia"],"kind":"Yumrulu bahçe çiçeği","blurb":"Top, kaktüs ya da nilüfer biçimli dev çiçekleriyle yaz sonunun yıldızı; tabak büyüklüğünde açan çeşitleri vardır.","colors":[{"n":"Kırmızı","hex":"#B8253A","m":"bağlılık"},{"n":"Pembe","hex":"#EE8DB0","m":"zarafet"},{"n":"Mor","hex":"#6E3C8E","m":"asalet"},{"n":"Sarı","hex":"#F2C83E","m":"neşe"},{"n":"Beyaz","hex":"#F5F3EB","m":"zarafet ve sadakat"}],"care":{"light":[3,"Tam güneş, sabah güneşi şart"],"water":[2,"Haftada 2–3 kez derin sulama"],"soil":"Verimli, humuslu, iyi drene toprak","temp":"18–27 °C","humidity":"Orta","feed":"Tomurcuktan itibaren 2 haftada bir potasyumlu gübre"},"good":["Yumruyu don bitince dikmek","İri çeşitlere kazık","Soğuk bölgede yumruyu sonbaharda söküp kuru talaşta saklamak"],"bad":["Yumruyu dikince hemen bolca sulamak (filiz çıkana kadar az)","Rüzgâr","Sümüklüböcek"],"toxic":"Hafif zehirlidir: yenirse mide bulantısı, ciltte tahriş yapabilir.","shape":{"t":"mum","center":"#E2B43A"}},
 {"id":"camguzeli","name":"Camgüzeli","latin":"Impatiens walleriana","aliases":["camgüzeli","cam güzeli","impatiens","kına çiçeği"],"kind":"Gölge seven mevsimlik","blurb":"Gölgede bol çiçek açan az sayıdaki bitkiden; kuzey balkonları ve ağaç altlarını yaz boyu renklendirir.","colors":[{"n":"Pembe","hex":"#F08CB3","m":"sabırsızlık ve heves"},{"n":"Kırmızı","hex":"#D23548","m":"tutku"},{"n":"Beyaz","hex":"#F7F5EF","m":"saflık"},{"n":"Turuncu","hex":"#F28A5C","m":"neşe"},{"n":"Mor","hex":"#9A4FA8","m":"zarafet"}],"care":{"light":[1,"Gölge ya da yarı gölge; öğle güneşi yakar"],"water":[3,"Toprağı sürekli hafif nemli tut"],"soil":"Humuslu, nemli tutan saksı toprağı","temp":"16–28 °C","humidity":"Orta–yüksek","feed":"2 haftada bir sıvı çiçek gübresi"},"good":["Kuzey ve doğu balkonu","Uzayan dalları uçtan almak","Çeliklerini suda köklendirmek"],"bad":["Doğrudan öğle güneşi","Kuruyan toprak (hemen boynunu büker)","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F4E0A0"}},
 {"id":"kamelya","name":"Kamelya","latin":"Camellia japonica","aliases":["kamelya","camellia","japon gülü"],"kind":"Çiçekli çalı","blurb":"Parlak koyu yaprakları ve kusursuz simetrik çiçekleriyle kışın ve erken baharda açan çalı; çay bitkisinin akrabası.","colors":[{"n":"Kırmızı","hex":"#B52638","m":"derin sevgi"},{"n":"Pembe","hex":"#EE9BB4","m":"özlem"},{"n":"Beyaz","hex":"#F6F4EF","m":"hayranlık"}],"care":{"light":[2,"Yarı gölge; sabah güneşi, öğleden sonra gölge"],"water":[2,"Toprak hafif nemli; yumuşak ya da yağmur suyuyla"],"soil":"Asitli toprak (orman gülü toprağı)","temp":"5–20 °C","humidity":"Orta–yüksek","feed":"Çiçekten sonra asit seven bitki gübresi"},"good":["Kireçsiz su","Tomurcuklıyken saksının yerini değiştirmemek","Kökleri serin tutan malç"],"bad":["Kireçli toprak ve su (yapraklar sararır)","Tomurcuk döneminde kuraklık (tomurcuk döker)","Sıcak, kuru iç mekân"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"rose","center":"#F2D35A"}},
 {"id":"acelya","name":"Açelya","latin":"Rhododendron simsii","aliases":["açelya","acelya","azalea","azalya"],"kind":"Çiçekli saksı çalısı","blurb":"Kışın çiçekçilerde saksıyla satılan, dalların görünmeyeceği kadar çok açan çalı; serinde haftalarca çiçekte kalır.","colors":[{"n":"Pembe","hex":"#EE7FAA","m":"kadınlık ve kendine dikkat"},{"n":"Kırmızı","hex":"#D02F4C","m":"tutku"},{"n":"Beyaz","hex":"#F7F5EF","m":"saflık"},{"n":"Somon","hex":"#F49A82","m":"ılıklık"}],"care":{"light":[2,"Aydınlık ama doğrudan güneşsiz"],"water":[3,"Toprağı hiç kurutma; haftada bir saksıyı suya batırarak"],"soil":"Asitli, torflu toprak","temp":"10–18 °C","humidity":"Yüksek","feed":"Çiçekten sonra asit seven bitki gübresi"},"good":["Serin oda (çiçekler uzun dayanır)","Kireçsiz su","Çiçekten sonra şekil budaması"],"bad":["Kalorifer yanı","Kuruyan kök topu","Kireçli su"],"toxic":"Çok zehirlidir: grayanotoksin içerir; az miktarı bile kedi ve köpeklerde kusma, kalp ritim bozukluğu yapabilir.","shape":{"t":"peony","center":"#F2D35A"}},
 {"id":"gardenya","name":"Gardenya","latin":"Gardenia jasminoides","aliases":["gardenya","gardenia","yaseminimsi gardenya"],"kind":"Kokulu saksı çalısı","blurb":"Krem beyazı mumsu çiçekleri ve yoğun kokusuyla sevilen, ama ışık, nem ve kireçsiz suda titiz bir çalı.","colors":[{"n":"Beyaz","hex":"#F7F4E8","m":"gizli sevgi ve saflık"},{"n":"Krem","hex":"#F0E4C4","m":"incelik"}],"care":{"light":[3,"Bol, dolaylı ışık; sabah güneşi iyi gelir"],"water":[2,"Toprağı hafif nemli tut; ılık, kireçsiz suyla"],"soil":"Asitli, humuslu toprak","temp":"16–24 °C","humidity":"Yüksek","feed":"Baharda ve yazda ayda bir asit seven bitki gübresi"},"good":["Nemli çakıl tabağı","Gece biraz daha serin oda","Kireçsiz su"],"bad":["Yer değiştirmek (tomurcuk döker)","Kireçli su (yapraklar sararır)","Soğuk cereyan"],"toxic":"Hafif zehirlidir: yenirse kusma ve ishal yapabilir.","shape":{"t":"rose","center":"#F2E3A0"}},
 {"id":"leylak","name":"Leylak","latin":"Syringa vulgaris","aliases":["leylak","lilac","syringa"],"kind":"Kokulu çalı / küçük ağaç","blurb":"Nisan–mayısta salkım salkım açan kokulu çiçekleriyle bahçelerin nostaljik çalısı; soğuk kışı sever.","colors":[{"n":"Mor","hex":"#9068B5","m":"ilk aşk"},{"n":"Beyaz","hex":"#F6F4EE","m":"gençlik ve masumiyet"},{"n":"Leylak pembesi","hex":"#D6A6CF","m":"eski hatıralar"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yerleşene kadar düzenli; sonra kurakta"],"soil":"Kireçli ya da nötr, iyi drene toprak","temp":"−25–30 °C","humidity":"Düşük","feed":"Baharda az miktar kompost"},"good":["Çiçekten hemen sonra budamak","Dipten çıkan sürgünleri almak","Kesme dal: sabah, suda dövmeden eğik kesmek"],"bad":["Yaz sonu budama (gelecek yılın çiçeklerini keser)","Gölge","Fazla azotlu gübre"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"hydrangea","center":"#F1E2A8"}},
 {"id":"manolya","name":"Manolya","latin":"Magnolia grandiflora","aliases":["manolya","magnolia","büyük manolya"],"kind":"Ağaç","blurb":"Parlak, deri gibi yaprakları ve tabak büyüklüğünde kokulu beyaz çiçekleriyle parkların her dem yeşil ağacı.","colors":[{"n":"Beyaz","hex":"#F7F5EC","m":"asalet ve onur"},{"n":"Pembe","hex":"#E7A9C3","m":"doğa sevgisi"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Hafif asitli, derin, humuslu toprak","temp":"−10–35 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Rüzgârdan korunaklı geniş alan","Kök bölgesine malç","Gençken düzenli su"],"bad":["Kireçli, sığ toprak","Kök bölgesini kazmak","Dar alan (çok büyür)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#2E5A2E"}},
 {"id":"erguvan","name":"Erguvan","latin":"Cercis siliquastrum","aliases":["erguvan","judas tree","cercis","erguvan ağacı"],"kind":"Ağaç","blurb":"Nisanda yapraklardan önce dallarını ve gövdesini mor-pembeye boyayan, İstanbul Boğazı'nın simge ağacı.","colors":[{"n":"Erguvan","hex":"#B8578F","m":"bahar ve yeniden uyanış"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Yerleşince kuraklığa dayanıklı"],"soil":"Kireçli, iyi drene toprak","temp":"−15–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Fidanken yerine dikip taşımamak","Kuru ve güneşli yamaç","Kuru dalları kışın almak"],"bad":["Islak, ağır toprak","Yaşlıyken yer değiştirmek","Sert budama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#4E6B3A"}},
 {"id":"hanimeli","name":"Hanımeli","latin":"Lonicera","aliases":["hanımeli","hanimeli","honeysuckle","lonicera"],"kind":"Kokulu sarılıcı","blurb":"Akşamları bahçeyi kokuya boğan, çit ve pergolelere sarılan çiçekli sarmaşık; arıların ve kelebeklerin gözdesi.","colors":[{"n":"Beyaz-sarı","hex":"#F3E3A0","m":"sevginin bağları"},{"n":"Pembe","hex":"#E99BB4","m":"tatlılık"},{"n":"Turuncu","hex":"#EE9A45","m":"neşe"}],"care":{"light":[3,"Güneş ya da yarı gölge; kökü gölgede"],"water":[2,"Yazın haftada 1–2 kez"],"soil":"Humuslu, nemli tutan toprak","temp":"−15–30 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Tel, çit ya da pergole","Çiçekten sonra seyreltme budaması","Kök bölgesine malç"],"bad":["Desteksiz bırakmak (yere yayılır)","Kuruyan kök","Havasız köşe (külleme)"],"toxic":"Bazı türlerin meyveleri hafif zehirlidir; yenirse kusma ve ishal yapabilir.","shape":{"t":"lily","center":"#F4D35E"}},
 {"id":"morsalkim","name":"Mor salkım","latin":"Wisteria sinensis","aliases":["mor salkım","morsalkım","wisteria","glisin"],"kind":"Sarılıcı çalı","blurb":"Nisanda sarkan, metre uzunluğunda kokulu mor salkımlarıyla İstanbul'un ahşap köşklerini saran güçlü sarmaşık.","colors":[{"n":"Mor","hex":"#8F7AC2","m":"bağlılık ve uzun ömür"},{"n":"Beyaz","hex":"#F4F2EC","m":"nezaket"}],"care":{"light":[3,"Tam güneş (gölgede az çiçek)"],"water":[2,"Yerleşene kadar düzenli; sonra az"],"soil":"Derin, verimli, iyi drene toprak","temp":"−15–35 °C","humidity":"Orta","feed":"Baharda potasyumlu gübre; azotlu gübre verme"},"good":["Çok sağlam pergole ya da tel","Yılda iki budama: yazın uzun sürgünler, kışın kısa dallar","Aşılı fidan (çiçeğe erken başlar)"],"bad":["Zayıf çatı oluğu ve borulara yakın dikim","Azotlu gübre (yaprak yapar)","Budamasız bırakmak"],"toxic":"Tohum ve kabukları zehirlidir; kedi ve köpeklerde kusma, ishal ve halsizlik yapar.","shape":{"t":"lavender","center":"#F3E7B0"}},
 {"id":"cuhacicegi","name":"Çuha çiçeği","latin":"Primula vulgaris","aliases":["çuha çiçeği","cuha","primula","aslan pençesi","primrose"],"kind":"Kış–bahar çiçeği","blurb":"Kışın çiçekçilerde küçük saksılarda satılan, rengârenk çiçekleri yaprak rozetinin ortasından fışkıran çok yıllık.","colors":[{"n":"Sarı","hex":"#F3D34A","m":"gençlik"},{"n":"Pembe","hex":"#EE8FB3","m":"sevgi"},{"n":"Mor","hex":"#7D4FA8","m":"zarafet"},{"n":"Kırmızı","hex":"#C9303F","m":"umut"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"}],"care":{"light":[2,"Aydınlık, serin yer; doğrudan güneşsiz"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Humuslu, nemli tutan toprak","temp":"5–15 °C","humidity":"Orta","feed":"Çiçek döneminde ayda bir hafif"},"good":["Serin pencere önü ya da balkon","Solan çiçekleri almak","Çiçekten sonra bahçede gölgeye dikmek"],"bad":["Sıcak oda","Rozetin ortasına su","Kuruyan toprak"],"toxic":"Hafif zehirlidir: yenirse kusma; yaprakları bazı kişilerde ciltte kaşıntı yapar.","shape":{"t":"violet","center":"#F4D25A"}},
 {"id":"gala","name":"Gala","latin":"Zantedeschia aethiopica","aliases":["gala","kala","calla","zantedeschia","kala zambağı"],"kind":"Yumrulu çiçek","blurb":"Tek, kıvrık beyaz huni biçimli örtü yaprağıyla düğün buketlerinin ve gelin çiçeklerinin sade şıklığı.","colors":[{"n":"Beyaz","hex":"#F7F6EF","m":"saflık ve yeniden doğuş"},{"n":"Sarı","hex":"#F2CE45","m":"minnet"},{"n":"Pembe","hex":"#EBA0BC","m":"hayranlık"},{"n":"Mor","hex":"#5C2E5E","m":"tutku"}],"care":{"light":[2,"Bol ışık ya da yarı gölge"],"water":[3,"Büyürken bol; beyaz gala bataklık kenarını sever"],"soil":"Humuslu, nemli toprak","temp":"12–24 °C","humidity":"Orta–yüksek","feed":"Tomurcuktan itibaren 2 haftada bir"},"good":["Renkli çeşitlerde çiçekten sonra yumruyu dinlendirmek","Kesme çiçek: sapı suyun altında kesmek","Gölgeli göl kenarı (beyaz gala)"],"bad":["Renkli çeşitleri ıslak toprakta bırakmak (çürür)","Soğuk","Kuru hava"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağızda yanma, salya ve kusma yapar.","shape":{"t":"lily","center":"#F2C230"}},
 {"id":"amarilis","name":"Amarilis","latin":"Hippeastrum","aliases":["amarilis","amaryllis","hippeastrum","şövalye yıldızı"],"kind":"Soğanlı saksı çiçeği","blurb":"İri soğanından birkaç haftada çıkan kalın sapın ucunda dev boru çiçekler açar; yılbaşı ve kış çiçeği.","colors":[{"n":"Kırmızı","hex":"#C21F35","m":"gurur ve güç"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"},{"n":"Pembe","hex":"#EF8FAD","m":"sevgi"},{"n":"Kırmızı-beyaz","hex":"#E07A86","m":"neşe"}],"care":{"light":[3,"Bol ışık; tomurcukta doğrudan güneşsiz"],"water":[2,"Filiz çıkana kadar az, sonra toprak üstü kuruyunca"],"soil":"Saksı toprağı; soğanın üçte biri dışarıda","temp":"18–24 °C","humidity":"Orta","feed":"Çiçekten sonra yapraklar büyürken 2 haftada bir"},"good":["Çiçekten sonra yaprakları yazın büyütmek","Sonbaharda 8–10 hafta serin ve kuru dinlendirmek","Saksıyı her gün biraz çevirmek (sap eğilmesin)"],"bad":["Soğanı tamamen gömmek","Soğanın üstüne su","Dinlendirmeden yeniden çiçek beklemek"],"toxic":"Soğanı zehirlidir; kedi ve köpeklerde kusma, salya, ishal ve titreme yapar.","shape":{"t":"lily","center":"#7FAE5A"}},
 {"id":"kurdele","name":"Kurdele çiçeği","latin":"Chlorophytum comosum","aliases":["kurdele çiçeği","kurdele","örümcek bitkisi","spider plant","chlorophytum"],"kind":"Yapraklı saksı bitkisi","blurb":"Çizgili şerit yaprakları ve uzun saplarda sarkan yavrularıyla en kolay ev bitkilerinden; yavrularıyla çoğalır.","colors":[{"n":"Yeşil-beyaz","hex":"#CFE0B5","m":"bereket ve paylaşım"},{"n":"Yeşil","hex":"#4F8A3C","m":"tazelik"}],"care":{"light":[2,"Aydınlık, dolaylı ışık; az ışığa da katlanır"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan saksı toprağı","temp":"13–27 °C","humidity":"Orta","feed":"Baharda ve yazda ayda bir"},"good":["Askılı saksı (yavrular sarksın)","Yavruları suda ya da toprakta köklendirmek","Kireçsiz su (uçlar kurumasın)"],"bad":["Doğrudan öğle güneşi","Florlu/kireçli su (kahverengi uçlar)","Fazla su"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#4F8A3C"}},
 {"id":"kalatea","name":"Kalatea","latin":"Calathea","aliases":["kalatea","calathea","goeppertia","dua bitkisi"],"kind":"Yapraklı saksı bitkisi","blurb":"Desenli yaprakları gece dua eder gibi kalkıp sabah açılır; nemi seven, biraz titiz bir salon bitkisi.","colors":[{"n":"Yeşil desenli","hex":"#3F6B4A","m":"yeni başlangıç"},{"n":"Pembe çizgili","hex":"#D99AAE","m":"incelik"}],"care":{"light":[1,"Az ya da orta dolaylı ışık; güneş yaprağı soldurur"],"water":[2,"Toprağı hafif nemli tut; kireçsiz, oda sıcaklığında su"],"soil":"Torflu, havadar saksı toprağı","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazda ayda bir yarı dozda"},"good":["Banyo ya da nemlendiricili oda","Yağmur ya da arıtılmış su","Yaprakları ılık suyla silmek"],"bad":["Kuru kalorifer havası (yaprak uçları kurur)","Doğrudan güneş","Soğuk cereyan"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#2F5E3E"}},
 {"id":"bambu","name":"Şans bambusu","latin":"Dracaena sanderiana","aliases":["şans bambusu","bambu","lucky bamboo","dracaena sanderiana"],"kind":"Su ya da saksı bitkisi","blurb":"Gerçek bambu değil, bir dracaena; suda yıllarca yaşar, kıvrılmış ya da katlı sapları hediye olarak sevilir.","colors":[{"n":"Yeşil","hex":"#5C9A3E","m":"şans ve bolluk"}],"care":{"light":[2,"Dolaylı ışık; doğrudan güneşsiz"],"water":[2,"Suda: kökleri örtecek kadar, 2 haftada bir değiştir"],"soil":"Su ve çakıl ya da saksı toprağı","temp":"18–30 °C","humidity":"Orta","feed":"2 ayda bir çok seyreltik sıvı gübre"},"good":["Musluk suyunu bir gece bekletmek ya da arıtılmış su","Kabı temiz tutmak (yosun)","Yaprak tozunu silmek"],"bad":["Doğrudan güneş","Klorlu, kireçli su (yaprak sararır)","Soğuk"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma, salya ve iştahsızlık yapabilir.","shape":{"t":"tree","center":"#5C9A3E"}},
 {"id":"sarmasik","name":"Duvar sarmaşığı","latin":"Hedera helix","aliases":["duvar sarmaşığı","sarmaşık","ivy","hedera","orman sarmaşığı"],"kind":"Sarılıcı / sarkan bitki","blurb":"Duvarları kaplayan, saksıda sarkan her dem yeşil sarmaşık; serin iç mekânda da bahçede de yaşar.","colors":[{"n":"Koyu yeşil","hex":"#2F5D34","m":"bağlılık ve dostluk"},{"n":"Alacalı","hex":"#D8E4C8","m":"sonsuzluk"}],"care":{"light":[2,"Dolaylı ışık ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan saksı ya da bahçe toprağı","temp":"5–22 °C","humidity":"Orta","feed":"Baharda ve yazda ayda bir"},"good":["Serin oda (sıcakta kırmızı örümcek)","Askılı saksı","Uç alarak sıklaştırmak"],"bad":["Sıcak, kuru oda","Kuruyan toprak","Duvarda harca ve çatıya kontrolsüz tırmanma"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma ve ishal yapar, özsuyu ciltte kaşıntı yapabilir.","shape":{"t":"tree","center":"#2F5D34"}},
 {"id":"egrelti","name":"Boston eğreltisi","latin":"Nephrolepis exaltata","aliases":["eğrelti","boston eğreltisi","eğrelti otu","fern","nephrolepis"],"kind":"Yapraklı saksı bitkisi","blurb":"Kemer gibi sarkan tüylü yapraklarıyla askılı saksıların klasiği; nemli, aydınlık bir köşede gürleşir.","colors":[{"n":"Yeşil","hex":"#4C8A3E","m":"samimiyet ve koruma"}],"care":{"light":[2,"Aydınlık, dolaylı ışık"],"water":[3,"Toprağı hep hafif nemli tut"],"soil":"Torflu, havadar saksı toprağı","temp":"16–24 °C","humidity":"Yüksek","feed":"Baharda ve yazda ayda bir yarı dozda"},"good":["Banyo ya da mutfak penceresi","Nemli çakıl tabağı","Kuru yaprakları dipten kesmek"],"bad":["Kuru hava","Kuruyan toprak (yapraklar dökülür)","Doğrudan güneş"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#4C8A3E"}},
 {"id":"kekik","name":"Kekik","latin":"Thymus vulgaris","aliases":["kekik","thyme","thymus","bahçe kekiği"],"kind":"Aromatik ot","blurb":"Güneşli, kurak yamaçların kokulu küçük çalısı; mutfakta, çayda ve balkonda en kolay yetişen otlardan.","colors":[{"n":"Mor","hex":"#A27BC0","m":"cesaret"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak tamamen kuruyunca"],"soil":"Kumlu, kireçli, fakir toprak","temp":"5–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Güney balkonu","Çiçekten sonra hafif budama","Hasat: çiçeklenmeden hemen önce"],"bad":["Fazla su ve tabakta bekleyen su","Gölge","Zengin, gübreli toprak (kokusu azalır)"],"toxic":"Mutfakta kullanılan miktarlarda evcil hayvanlar için zararlı kabul edilmez; yine de bol yemesine izin verme.","shape":{"t":"lavender","center":"#F3F1E6"}},
 {"id":"adacayi","name":"Adaçayı","latin":"Salvia officinalis","aliases":["adaçayı","adacayi","sage","salvia","dağ çayı"],"kind":"Aromatik çalı","blurb":"Kadifemsi gri-yeşil yapraklı, Akdeniz'in kurak yamaçlarına özgü kokulu çalı; Türkiye bu cinsin en zengin yerlerinden.","colors":[{"n":"Gri-yeşil","hex":"#93A88A","m":"bilgelik ve uzun ömür"},{"n":"Mor","hex":"#8B6BB8","m":"saygı"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak kuruyunca derin sulama"],"soil":"Kumlu, kireçli, iyi drene toprak","temp":"5–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Baharda yaşlı dalları üçte bir kısaltmak","Güneşli balkon ya da kaya bahçesi","Yaprakları çiçeklenmeden önce toplamak"],"bad":["Islak toprak (kök çürür)","Gölge","Kışın tabakta su"],"toxic":"Mutfak miktarında evcil hayvanlar için zararlı kabul edilmez; bol miktarda yedirme.","shape":{"t":"lavender","center":"#E9E3F0"}},
 {"id":"limon","name":"Limon ağacı","latin":"Citrus limon","aliases":["limon ağacı","limon","lemon","citrus","mayer limonu"],"kind":"Meyve ağacı (saksı)","blurb":"Kokulu beyaz çiçekleri ve yıl boyu taşıdığı meyveleriyle saksıda da yetişen narenciye; yazı balkonda, kışı serin aydınlıkta geçirir.","colors":[{"n":"Beyaz","hex":"#F7F5EB","m":"sadakat"},{"n":"Sarı","hex":"#F2D43B","m":"tazelik ve dostluk"}],"care":{"light":[3,"Tam güneş; kışın en aydınlık pencere"],"water":[2,"Toprak üstten 2–3 cm kuruyunca, derin"],"soil":"Narenciye toprağı ya da kumlu, hafif asitli saksı toprağı","temp":"10–30 °C","humidity":"Orta","feed":"Baharda ve yazda 2 haftada bir narenciye gübresi"},"good":["Yazın dışarıda güneşte","Kışın 8–12 °C aydınlık oda","Yapraklar sararırsa demirli gübre"],"bad":["Sıcak ve karanlık kış odası (yaprak döker)","Kireçli su","Ani yer değişikliği"],"toxic":"Yaprak ve kabuktaki yağlar ve psoralenler kedi ve köpeklerde kusma, ishal ve ışığa hassasiyet yapabilir.","shape":{"t":"tree","center":"#F2D43B"}},
 {"id":"ranunkulus","name":"Düğün çiçeği","latin":"Ranunculus asiaticus","aliases":["düğün çiçeği","ranunkulus","ranunculus","İran düğün çiçeği"],"kind":"Yumrulu / kesme çiçek","blurb":"Kat kat ince taç yaprakları gülü andıran, baharın en zarif kesme çiçeği; doğal hâli Anadolu'da da yetişir.","colors":[{"n":"Pembe","hex":"#F09AB5","m":"çekicilik"},{"n":"Beyaz","hex":"#F7F5EF","m":"saflık"},{"n":"Turuncu","hex":"#F08E4A","m":"neşe"},{"n":"Kırmızı","hex":"#CC2D3E","m":"tutku"},{"n":"Sarı","hex":"#F2CE42","m":"mutluluk"}],"care":{"light":[3,"Tam güneş, serin hava"],"water":[2,"Toprağı hafif nemli tut; ıslak bırakma"],"soil":"Kumlu, iyi drene toprak","temp":"8–20 °C","humidity":"Orta","feed":"Tomurcukta potasyumlu gübre"},"good":["Pençe biçimli yumruyu dikmeden önce 3–4 saat ıslatmak, pençeler aşağı","Sonbaharda dikip baharda çiçek","Kesme çiçek: tomurcuk renk verince kesmek"],"bad":["Sıcak, nemli toprak (yumru çürür)","Yaz sıcağı","Fazla su"],"toxic":"Protoanemonin içerir; kedi ve köpeklerde ağızda tahriş, kusma ve ishal yapar.","shape":{"t":"rose","center":"#6B8E3A"}},
 {"id":"anemon","name":"Dağ lalesi","latin":"Anemone coronaria","aliases":["dağ lalesi","anemon","anemone","rüzgâr çiçeği","manisa lalesi"],"kind":"Yumrulu / kesme çiçek","blurb":"Ortası siyah, parlak renkli çiçekleriyle Anadolu'nun yerli bahar çiçeği; kesme çiçek olarak da çok sevilir.","colors":[{"n":"Kırmızı","hex":"#C9223A","m":"beklenti ve terk edilmiş sevgi"},{"n":"Mor","hex":"#5D3C98","m":"korunma"},{"n":"Beyaz","hex":"#F6F4EE","m":"içtenlik"},{"n":"Pembe","hex":"#EC8BAA","m":"umut"}],"care":{"light":[3,"Tam güneş ya da hafif gölge"],"water":[2,"Büyürken hafif nemli; yazın kuru"],"soil":"Kumlu, iyi drene toprak","temp":"8–20 °C","humidity":"Orta","feed":"Tomurcukta potasyumlu gübre"},"good":["Yumruyu dikmeden önce birkaç saat ıslatmak","Sonbaharda dikmek","Kesme çiçek: vazoda sığ su"],"bad":["Doğadan sökmek","Islak toprak","Yaz sıcağında sulamak"],"toxic":"Protoanemonin içerir; kedi ve köpeklerde ağızda tahriş, kusma ve ishal yapar.","shape":{"t":"daisy","center":"#1E1A2A"}},
 {"id":"fusya","name":"Küpe çiçeği","latin":"Fuchsia","aliases":["küpe çiçeği","fuşya","fusya","fuchsia","gelin küpesi"],"kind":"Çiçekli saksı bitkisi","blurb":"Küpe gibi sarkan iki renkli çiçekleriyle gölgeli balkonların ve askılı saksıların zarif çiçeği; kolibri çiçeği de denir.","colors":[{"n":"Fuşya-mor","hex":"#B0307C","m":"zarafet ve güven"},{"n":"Pembe-beyaz","hex":"#F1B7CF","m":"incelik"},{"n":"Kırmızı-mor","hex":"#9B2242","m":"tutku"}],"care":{"light":[2,"Yarı gölge; sabah güneşi"],"water":[3,"Yazın toprağı sürekli hafif nemli tut"],"soil":"Humuslu, iyi drene saksı toprağı","temp":"12–24 °C","humidity":"Orta–yüksek","feed":"Yazın haftada bir çiçek gübresi"},"good":["Doğu balkonu","Uçlarını alarak gürleştirmek","Kışı 5–10 °C aydınlık, az suyla geçirmek"],"bad":["Öğle güneşi ve 30 °C üstü","Kuruyan saksı","Sıcak oda kışlatma"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"lily","center":"#7A2E8E"}},
 {"id":"yilbasikaktusu","name":"Yılbaşı kaktüsü","latin":"Schlumbergera","aliases":["yılbaşı kaktüsü","yilbasi kaktusu","noel kaktüsü","christmas cactus","schlumbergera"],"kind":"Çiçekli epifit kaktüs","blurb":"Dikensiz, yassı boğumlu bir orman kaktüsü; gün kısalınca aralık–ocakta dal uçlarında sarkık çiçekler açar.","colors":[{"n":"Pembe","hex":"#E9579A","m":"sevinç"},{"n":"Kırmızı","hex":"#CC2C49","m":"sıcaklık"},{"n":"Beyaz","hex":"#F6F2EE","m":"huzur"},{"n":"Somon","hex":"#F29079","m":"dostluk"}],"care":{"light":[2,"Aydınlık, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca; çiçekten sonra 6 hafta az"],"soil":"Orkide kabuğu karışık, havadar toprak","temp":"15–24 °C","humidity":"Orta","feed":"Baharda ve yazda ayda bir"},"good":["Eylül–ekimde serin (12–15 °C) ve geceleri karanlık yer (tomurcuk bağlar)","Tomurcukluyken saksıyı çevirmemek","Boğumları kopartıp köklendirmek"],"bad":["Tomurcuk döneminde yer değiştirmek (döker)","Doğrudan güneş","Su tutan ağır toprak"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"lily","center":"#F2C0D0"}},
 {"id":"filodendron","name":"Filodendron","latin":"Philodendron hederaceum","aliases":["filodendron","philodendron","kalp yapraklı filodendron"],"kind":"Sarılıcı ev bitkisi","blurb":"Kalp biçimli parlak yapraklarıyla raftan sarkan ya da çubuğa tırmanan, az ışığı hoş gören kolay ev bitkisi.","colors":[{"n":"Koyu yeşil","hex":"#2F6B3A","m":"huzur ve büyüme"},{"n":"Limon yeşili","hex":"#B5D14A","m":"tazelik"},{"n":"Alacalı","hex":"#9CC27A","m":"çeşitlilik"}],"care":{"light":[2,"Parlak ama dolaylı ışık; az ışıkta da yaşar"],"water":[2,"Toprağın üst 2–3 cm'i kuruyunca"],"soil":"Turba ve perlit karışımı, havadar toprak","temp":"18–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir sıvı gübre"},"good":["Uzayan dalları uçtan almak (gürleşir)","Çelikleri suda köklendirmek","Yaprakların tozunu silmek"],"bad":["Sürekli ıslak toprak (sararma)","Öğle güneşi","Soğuk cereyan"],"toxic":"Kalsiyum oksalat kristalleri içerir; kedi ve köpeklerde ağızda yanma, salya, kusma yapar.","shape":{"t":"tree","center":"#3E7A40"}},
 {"id":"kemanyaprak","name":"Keman yapraklı incir","latin":"Ficus lyrata","aliases":["keman yapraklı incir","ficus lyrata","fiddle leaf fig","lirata"],"kind":"Ağaçsı ev bitkisi","blurb":"Keman gövdesine benzeyen iri, damarlı yapraklarıyla salonların gözdesi; ışığı sever, yer değiştirmekten hoşlanmaz.","colors":[{"n":"Koyu yeşil","hex":"#2C5E2E","m":"bolluk"},{"n":"Parlak yeşil","hex":"#4F8A3C","m":"canlılık"}],"care":{"light":[3,"Çok parlak, dolaylı ışık; sabah güneşi iyi gelir"],"water":[2,"Üst 5 cm kuruyunca, bol ve seyrek"],"soil":"İyi drene olan, kabuk katkılı toprak","temp":"18–26 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Pencereye yakın, sabit bir yer","Saksıyı ayda bir çeyrek döndürmek","Yaprakları nemli bezle silmek"],"bad":["Sık yer değiştirmek (yaprak döker)","Kalorifer ve klima akımı","Tabakta bekleyen su"],"toxic":"Süt özsuyu kedi ve köpeklerde ağız ve mide tahrişi, ciltte kızarıklık yapar.","shape":{"t":"tree","center":"#2F6B34"}},
 {"id":"dracena","name":"Drasena","latin":"Dracaena fragrans","aliases":["drasena","dracena","dracaena","mısır bitkisi","saadet ağacı"],"kind":"Ağaçsı ev bitkisi","blurb":"Mısır yaprağına benzeyen uzun yaprakları ve kalın gövdesiyle az bakım isteyen, ofislerde de yaşayan dayanıklı bitki.","colors":[{"n":"Yeşil","hex":"#3F7A3A","m":"dayanıklılık"},{"n":"Sarı çizgili","hex":"#C9C25A","m":"şans"}],"care":{"light":[2,"Dolaylı ışık; yarı gölgeye dayanır"],"water":[1,"Toprak yarıya kadar kuruyunca"],"soil":"Hafif, iyi drene olan saksı toprağı","temp":"18–24 °C","humidity":"Orta","feed":"Baharda ve yazın 6 haftada bir"},"good":["Dinlenmiş ya da filtreli su (florür uçlarını yakar)","Kuru uçları sağlam kısma dokunmadan kesmek","Yüksek gövdeyi kesip yeniden dallandırmak"],"bad":["Fazla su","Doğrudan güneş (yaprak yanar)","10 °C altı"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma, salya ve iştahsızlık yapar.","shape":{"t":"tree","center":"#4C7F3D"}},
 {"id":"kentia","name":"Kentia palmiyesi","latin":"Howea forsteriana","aliases":["kentia","kentiya","kentia palmiyesi","howea"],"kind":"Palmiye / ev bitkisi","blurb":"Zarif kemerli yapraklarıyla yavaş büyüyen, az ışığa ve kuru havaya en dayanıklı salon palmiyesi.","colors":[{"n":"Koyu yeşil","hex":"#2E5F35","m":"zafer ve huzur"}],"care":{"light":[2,"Dolaylı ışık; az ışıkta yavaş da olsa büyür"],"water":[2,"Üst 3–4 cm kuruyunca"],"soil":"Palmiye toprağı ya da kumlu saksı toprağı","temp":"16–26 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir palmiye gübresi"},"good":["Yaprakları ılık duşla yıkamak","Saksıyı 2–3 yılda bir değiştirmek","Kahverengi yaprakları dipten kesmek"],"bad":["Büyüme noktasını (tepe) kesmek","Doğrudan güneş","Su biriken saksı"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#3B6E3F"}},
 {"id":"areka","name":"Areka palmiyesi","latin":"Dypsis lutescens","aliases":["areka","areca","altın palmiye","kelebek palmiyesi"],"kind":"Palmiye / ev bitkisi","blurb":"Sarımsı sapları ve tüy gibi yapraklarıyla öbek halinde büyüyen, odaya tropik hava katan palmiye.","colors":[{"n":"Açık yeşil","hex":"#7DAE4E","m":"ferahlık"},{"n":"Altın sarısı","hex":"#D6B84A","m":"bereket"}],"care":{"light":[3,"Bol, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca; tamamen kurutma"],"soil":"Turbalı, iyi drene olan toprak","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir"},"good":["Sık sık yaprak nemlendirmek","Aydınlık banyo ya da salon","Dinlenmiş su"],"bad":["Kuru hava (uçlar kahverengileşir)","Soğuk pencere camı","Fazla gübre"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#86B252"}},
 {"id":"sikas","name":"Sikas","latin":"Cycas revoluta","aliases":["sikas","cycas","sago palmiyesi","yalancı palmiye"],"kind":"Ev / bahçe bitkisi","blurb":"Palmiyeye benzeyen ama dinozorlar çağından kalma, sert ve parlak yapraklı yavaş büyüyen bitki.","colors":[{"n":"Koyu yeşil","hex":"#2D5A2E","m":"dayanıklılık ve uzun ömür"}],"care":{"light":[3,"Bol ışık; doğrudan güneşe alışır"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kumlu, çok iyi drene olan toprak","temp":"15–30 °C","humidity":"Düşük","feed":"Baharda ve yazın 2 ayda bir"},"good":["Yeni yapraklar çıkarken saksıyı döndürmemek","Yazı balkonda geçirmek","Eldivenle çalışmak (sivri uçlar)"],"bad":["Evcil hayvan ya da çocuğun ulaşacağı yer","Islak toprak (gövde çürür)","Yeni yaprakları ellemek"],"toxic":"Çok zehirlidir: özellikle tohumları köpeklerde karaciğer yetmezliğine ve ölüme yol açabilir. Evcil hayvanlı evde önerilmez.","shape":{"t":"tree","center":"#5A4A2A"}},
 {"id":"aglaonema","name":"Aglaonema","latin":"Aglaonema","aliases":["aglaonema","çin her dem yeşili","şans bitkisi"],"kind":"Ev bitkisi","blurb":"Gümüş, pembe ya da kırmızı desenli yapraklarıyla loş köşeleri renklendiren, çok dayanıklı yaprak bitkisi.","colors":[{"n":"Gümüş yeşil","hex":"#9FB59A","m":"sakinlik"},{"n":"Pembe","hex":"#E58FA6","m":"şefkat"},{"n":"Kırmızı","hex":"#C0414E","m":"şans"}],"care":{"light":[1,"Az ya da orta dolaylı ışık; renkliler biraz daha ışık ister"],"water":[2,"Üst 2–3 cm kuruyunca"],"soil":"Hafif, havadar saksı toprağı","temp":"18–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Loş köşe ve ofis","Ilık su","Çiçek sapını kesip yaprağa güç vermek"],"bad":["15 °C altı soğuk","Doğrudan güneş","Su biriken tabak"],"toxic":"Kalsiyum oksalat kristalleri içerir; kedi ve köpeklerde ağızda yanma, salya, kusma yapar.","shape":{"t":"tree","center":"#A9BFA2"}},
 {"id":"singonyum","name":"Singonyum","latin":"Syngonium podophyllum","aliases":["singonyum","syngonium","ok yaprağı","kaz ayağı"],"kind":"Sarılıcı ev bitkisi","blurb":"Ok biçimli, büyüdükçe parçalanan yapraklarıyla pembe, krem ve yeşil tonlarda hızlı büyüyen bitki.","colors":[{"n":"Yeşil","hex":"#5C9A4A","m":"yenilenme"},{"n":"Pembe","hex":"#E6A3AE","m":"neşe"},{"n":"Krem","hex":"#E9E4C6","m":"sadelik"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Turba ve perlit karışımı","temp":"18–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Uzayan dalları uçtan alıp gür tutmak","Yosun çubuğuna tırmandırmak","Çeliği suda köklendirmek"],"bad":["Doğrudan güneş (renkler solar)","Kuru hava","Fazla su"],"toxic":"Kalsiyum oksalat kristalleri içerir; kedi ve köpeklerde ağızda yanma, salya, kusma yapar.","shape":{"t":"tree","center":"#E1A4AE"}},
 {"id":"peperomya","name":"Peperomya","latin":"Peperomia obtusifolia","aliases":["peperomya","peperomia","bebek kauçuk"],"kind":"Ev bitkisi","blurb":"Kalın, parlak ve yuvarlak yapraklı, küçük kalan, az su isteyen sevimli masa bitkisi.","colors":[{"n":"Koyu yeşil","hex":"#2F6A3B","m":"dostluk"},{"n":"Alacalı","hex":"#B9CC7A","m":"neşe"}],"care":{"light":[2,"Orta, dolaylı ışık"],"water":[1,"Toprak neredeyse tamamen kuruyunca"],"soil":"Kumlu, iyi drene olan hafif toprak","temp":"18–26 °C","humidity":"Orta","feed":"Baharda ve yazın 6 haftada bir"},"good":["Küçük, delikli saksı","Yaprak çeliğiyle çoğaltmak","Masa, raf ve pencere önü"],"bad":["Fazla su (gövde çürür)","Büyük saksı","Soğuk cereyan"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#3F7A45"}},
 {"id":"pilea","name":"Pilea","latin":"Pilea peperomioides","aliases":["pilea","çin para bitkisi","para bitkisi","ufo bitkisi"],"kind":"Ev bitkisi","blurb":"Uzun saplar ucunda madeni para gibi yuvarlak yapraklar; dibinden yavru vererek kolayca çoğalır.","colors":[{"n":"Yeşil","hex":"#5E9B4A","m":"bereket ve bolluk"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Üst 2–3 cm kuruyunca"],"soil":"Hafif, iyi drene olan toprak","temp":"15–25 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Saksıyı haftada bir döndürmek (eğik büyümesin)","Yavruları ayırıp dikmek","Dostlara yavru hediye etmek"],"bad":["Doğrudan güneş","Sürekli ıslak toprak","Karanlık köşe"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#6AA353"}},
 {"id":"fitonya","name":"Fitonya","latin":"Fittonia albivenis","aliases":["fitonya","fittonia","sinir bitkisi","ağ bitkisi"],"kind":"Ev bitkisi","blurb":"Yaprak damarları beyaz, pembe ya da kırmızı ağ gibi parlayan, nemi seven alçak boylu bitki.","colors":[{"n":"Beyaz damarlı","hex":"#E8EEE2","m":"sadelik"},{"n":"Pembe damarlı","hex":"#E58DA3","m":"sevgi"},{"n":"Kırmızı damarlı","hex":"#C64A52","m":"tutku"}],"care":{"light":[1,"Az ya da orta, dolaylı ışık"],"water":[3,"Toprağı hep hafif nemli tut"],"soil":"Turbalı, nem tutan toprak","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Fanus ve teraryum","Banyo gibi nemli oda","Bayılınca hemen sulamak (toparlanır)"],"bad":["Kuru hava","Doğrudan güneş","Soğuk su"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#D9667A"}},
 {"id":"maranta","name":"Maranta","latin":"Maranta leuconeura","aliases":["maranta","dua bitkisi","namaz bitkisi","prayer plant"],"kind":"Ev bitkisi","blurb":"Akşamları yapraklarını dua eden eller gibi kaldırır; balık kılçığı desenli yapraklarıyla dikkat çeker.","colors":[{"n":"Yeşil","hex":"#3E7A45","m":"huzur"},{"n":"Kırmızı damarlı","hex":"#B5414A","m":"şükran"}],"care":{"light":[1,"Orta, dolaylı ışık"],"water":[3,"Toprağı hafif nemli tut"],"soil":"Turbalı, havadar toprak","temp":"18–26 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Dinlenmiş ya da yağmur suyu","Nemli çakıl tabağı","Sığ ve geniş saksı"],"bad":["Doğrudan güneş (desen solar)","Kireçli su","Kuru kalorifer havası"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#A8404B"}},
 {"id":"aspidistra","name":"Aspidistra","latin":"Aspidistra elatior","aliases":["aspidistra","dökme demir bitkisi","kuyu bitkisi"],"kind":"Ev bitkisi","blurb":"Neredeyse ölümsüz: karanlığa, soğuğa ve ihmale dayanır. Eski evlerin koridor bitkisi.","colors":[{"n":"Koyu yeşil","hex":"#2D5B33","m":"sadakat ve dayanıklılık"}],"care":{"light":[1,"Az ışık; loş koridor bile olur"],"water":[1,"Toprak yarıya kadar kuruyunca"],"soil":"Sıradan saksı toprağı","temp":"7–25 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir"},"good":["Loş koridor ve merdiven boşluğu","Yaprakları nemli bezle silmek","Kalabalıklaşınca baharda bölmek"],"bad":["Doğrudan güneş","Fazla su","Sık saksı değişimi"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#2F6135"}},
 {"id":"sefleria","name":"Şefleria","latin":"Schefflera arboricola","aliases":["şefleria","sefleria","schefflera","şemsiye ağacı"],"kind":"Ağaçsı ev bitkisi","blurb":"Şemsiye gibi açılan parmaksı yapraklarıyla hızlı büyüyen, budamayla istenen boyda tutulan bitki.","colors":[{"n":"Yeşil","hex":"#3F7D3F","m":"koruma"},{"n":"Alacalı","hex":"#C7C66A","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Üst 3 cm kuruyunca"],"soil":"İyi drene olan saksı toprağı","temp":"16–26 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Baharda budayıp şekil vermek","Saksıyı döndürmek","Yaprakları duşla yıkamak"],"bad":["Fazla su (yaprak döker)","Soğuk cam","Karanlık (seyrekleşir)"],"toxic":"Kalsiyum oksalat içerir; kedi ve köpeklerde ağız tahrişi, kusma ve yutma güçlüğü yapar.","shape":{"t":"tree","center":"#4A8640"}},
 {"id":"krotan","name":"Kroton","latin":"Codiaeum variegatum","aliases":["kroton","krotan","croton","codiaeum"],"kind":"Ev bitkisi","blurb":"Sarı, turuncu, kırmızı ve yeşilin bir arada olduğu derimsi yapraklarıyla en renkli yaprak bitkilerinden.","colors":[{"n":"Sarı","hex":"#E3C23A","m":"neşe"},{"n":"Turuncu","hex":"#E0782E","m":"coşku"},{"n":"Kırmızı","hex":"#B83A35","m":"tutku"},{"n":"Yeşil","hex":"#3D7038","m":"denge"}],"care":{"light":[3,"Çok parlak ışık; sabah güneşi renkleri canlandırır"],"water":[2,"Üst 2 cm kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"18–28 °C","humidity":"Yüksek","feed":"Baharda ve yazın 2 haftada bir"},"good":["Aydınlık pencere","Yaprak nemlendirme","Yer değiştirmemek"],"bad":["Soğuk cereyan (yaprak döker)","Karanlık (renkler kaybolur)","Kuru hava (örümcek akarı)"],"toxic":"Süt özsuyu kedi ve köpeklerde ağız tahrişi, kusma ve ishal yapar; ciltte de tahriş edebilir.","shape":{"t":"tree","center":"#E0782E"}},
 {"id":"kolius","name":"Kolyos","latin":"Coleus scutellarioides","aliases":["kolyos","kolius","coleus","yaprak güzeli"],"kind":"Yaprak bitkisi / balkon","blurb":"Kadife dokulu, desenli yapraklarıyla balkonlara çiçek kadar renk katan, çelikle kolayca çoğalan bitki.","colors":[{"n":"Bordo","hex":"#7A2440","m":"tutku"},{"n":"Lime","hex":"#B9D64A","m":"tazelik"},{"n":"Pembe","hex":"#E0709A","m":"neşe"},{"n":"Turuncu","hex":"#D97A35","m":"sıcaklık"}],"care":{"light":[2,"Parlak, dolaylı ışık ya da yarı gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"16–28 °C","humidity":"Orta","feed":"2 haftada bir sıvı gübre"},"good":["Çiçek başaklarını koparmak (yaprak güçlenir)","Uç alarak gürleştirmek","Sonbaharda çelik alıp içeride kışlatmak"],"bad":["Öğle güneşi","Soğuk (12 °C altı)","Kuruyan toprak (hemen pörsür)"],"toxic":"Uçucu yağları kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#7A2440"}},
 {"id":"hoya","name":"Mum çiçeği","latin":"Hoya carnosa","aliases":["hoya","mum çiçeği","porselen çiçeği","wax plant"],"kind":"Sarılıcı ev bitkisi","blurb":"Mumdan yapılmış gibi parlak, yıldız biçimli çiçek demetleri; akşamları tatlı bir koku yayar.","colors":[{"n":"Pembe","hex":"#F0B8C8","m":"zarafet"},{"n":"Beyaz","hex":"#F6F2EA","m":"saflık"},{"n":"Yeşil yaprak","hex":"#4E7D4C","m":"sabır"}],"care":{"light":[3,"Parlak ışık; sabah güneşi çiçek açtırır"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kabuk ve perlit katkılı, havadar toprak","temp":"16–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Eski çiçek saplarını kesmemek (yeniden açar)","Saksıyı dar tutmak","Askılı saksı ya da çember"],"bad":["Tomurcuktayken yer değiştirmek","Fazla su","Karanlık köşe (çiçek açmaz)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"hydrangea","center":"#B23A5A"}},
 {"id":"guzmanya","name":"Guzmanya","latin":"Guzmania lingulata","aliases":["guzmanya","guzmania","bromelya","bromeliad"],"kind":"Ev bitkisi (bromelya)","blurb":"Ortadan yükselen parlak kırmızı ya da turuncu yaprak demetiyle aylarca renk veren tropik bitki.","colors":[{"n":"Kırmızı","hex":"#D23A3A","m":"coşku"},{"n":"Turuncu","hex":"#E8772E","m":"sıcaklık"},{"n":"Sarı","hex":"#EDC53D","m":"neşe"},{"n":"Pembe","hex":"#E66A98","m":"sevgi"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Ortadaki hazneye az su koy; toprağı hafif nemli tut"],"soil":"Orkide kabuğu karışımı","temp":"18–27 °C","humidity":"Yüksek","feed":"Yazın ayda bir çok seyreltik"},"good":["Hazne suyunu iki haftada bir tazelemek","Yavruları anneden ayırıp dikmek","Nemli ortam"],"bad":["Doğrudan güneş","Ağır, ıslak toprak","Kireçli su"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tulip","center":"#D23A3A"}},
 {"id":"tillandsia","name":"Hava bitkisi","latin":"Tillandsia","aliases":["tillandsia","hava bitkisi","air plant"],"kind":"Topraksız ev bitkisi","blurb":"Toprağa ihtiyaç duymadan havadan beslenen, gümüşi yapraklı küçük bromelya; tahtaya, taşa, cama yerleşir.","colors":[{"n":"Gümüş yeşil","hex":"#A9B9A0","m":"özgürlük"},{"n":"Mor çiçek","hex":"#7E4FA8","m":"yaratıcılık"}],"care":{"light":[3,"Parlak, dolaylı ışık"],"water":[2,"Haftada bir 20–30 dakika suya batır, iyice silkele"],"soil":"Toprak gerekmez","temp":"15–30 °C","humidity":"Orta","feed":"Ayda bir sulama suyuna çok seyreltik gübre"},"good":["Islattıktan sonra baş aşağı kurutmak","Havadar yer","Yağmur ya da dinlenmiş su"],"bad":["Kapalı fanusta ıslak kalmak (çürür)","Bakır tel","Karanlık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#7E4FA8"}},
 {"id":"telgraf","name":"Telgraf çiçeği","latin":"Tradescantia zebrina","aliases":["telgraf çiçeği","tradescantia","gezgin yahudi","inç bitkisi"],"kind":"Sarkan ev bitkisi","blurb":"Gümüş çizgili mor yaprakları ve hızlı uzayan dallarıyla askılı saksıların renkli, kolay bitkisi.","colors":[{"n":"Mor","hex":"#7A4B8C","m":"yaratıcılık"},{"n":"Gümüş","hex":"#C9CED3","m":"zarafet"}],"care":{"light":[3,"Parlak ışık (renk için şart)"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan, iyi drene olan saksı toprağı","temp":"15–26 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Uzayan dalları uçtan kesip saksıya geri dikmek","Askılı saksı","Çeliği suda köklendirmek"],"bad":["Karanlık (renk solar, dallar seyrekleşir)","Sürekli ıslak toprak","Yaşlanınca yenilememek"],"toxic":"Özsuyu kedi ve köpeklerde ciltte kaşıntı ve kızarıklık yapabilir.","shape":{"t":"tree","center":"#7A4B8C"}},
 {"id":"alokasya","name":"Alokasya","latin":"Alocasia","aliases":["alokasya","alocasia","fil kulağı","ok yaprak"],"kind":"Ev bitkisi","blurb":"Ok biçimli, belirgin beyaz damarlı iri yapraklarıyla heykel gibi duran gösterişli tropik bitki.","colors":[{"n":"Koyu yeşil","hex":"#244F32","m":"güç"},{"n":"Gümüş damarlı","hex":"#D9E2D2","m":"zarafet"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Üst 2–3 cm kuruyunca"],"soil":"Havadar, kabuklu ve turbalı karışım","temp":"18–28 °C","humidity":"Yüksek","feed":"Baharda ve yazın 2 haftada bir yarım doz"},"good":["Nemli, sıcak ortam","Kışın suyu azaltmak (dinlenebilir)","Yaprakların tozunu silmek"],"bad":["Soğuk (15 °C altı)","Islak, ağır toprak (yumru çürür)","Doğrudan güneş"],"toxic":"Kalsiyum oksalat kristalleri içerir; kedi ve köpeklerde ağızda yanma, salya, kusma yapar.","shape":{"t":"tree","center":"#2C5A3A"}},
 {"id":"cennetkusu","name":"Cennet kuşu","latin":"Strelitzia reginae","aliases":["cennet kuşu","strelitzia","turna çiçeği","bird of paradise"],"kind":"Ev / bahçe bitkisi","blurb":"Turuncu ve mavi çiçeği, başında tepeliği olan egzotik bir kuşa benzer; muz yaprağını andıran iri yaprakları vardır.","colors":[{"n":"Turuncu","hex":"#EE7A22","m":"özgürlük ve neşe"},{"n":"Mavi","hex":"#3A5FA8","m":"sadakat"}],"care":{"light":[3,"Çok parlak ışık; güneşe alışır"],"water":[2,"Üst 3–5 cm kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"15–28 °C","humidity":"Orta","feed":"Baharda ve yazın 2 haftada bir"},"good":["Saksıyı dar tutmak (daha çok çiçek açar)","Yazı güneşli balkonda geçirmek","Kışın serin ve aydınlık yer"],"bad":["Karanlık (çiçek açmaz)","Islak toprak","Kalabalık saksıyı sık bölmek"],"toxic":"Tohum ve meyvesi kedi ve köpeklerde hafif mide bulantısı ve kusma yapabilir.","shape":{"t":"orchid","center":"#3A5FA8"}},
 {"id":"kuskonmaz","name":"Süs kuşkonmazı","latin":"Asparagus setaceus","aliases":["süs kuşkonmazı","asparagus","tüy asparagus","eğrelti kuşkonmaz"],"kind":"Ev bitkisi","blurb":"Tüy gibi ince, katmanlı yapraklarıyla eğreltiye benzer; buketlere yeşil olarak da eklenir.","colors":[{"n":"Açık yeşil","hex":"#7DAF52","m":"incelik"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Nem tutan ama iyi drene olan toprak","temp":"13–25 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Kurumuş dalları dipten kesmek","Askılı saksı","Kalabalıklaşınca bölmek"],"bad":["Doğrudan güneş","Kuru hava (yaprak döker)","Dikenli saplara çıplak elle dokunmak"],"toxic":"Meyveleri kedi ve köpeklerde kusma ve ishal yapar; sürekli temasla ciltte tahriş olabilir.","shape":{"t":"tree","center":"#7DAF52"}},
 {"id":"salonpalmiyesi","name":"Salon palmiyesi","latin":"Chamaedorea elegans","aliases":["salon palmiyesi","chamaedorea","parlor palm","mini palmiye"],"kind":"Palmiye / ev bitkisi","blurb":"Az ışıkta yaşayan, küçük kalan zarif palmiye; masa üstünden yer saksısına kadar her yere yakışır.","colors":[{"n":"Yeşil","hex":"#4A8A4A","m":"huzur"}],"care":{"light":[1,"Az ya da orta dolaylı ışık"],"water":[2,"Üst 2–3 cm kuruyunca"],"soil":"Turbalı, iyi drene olan toprak","temp":"16–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Loş salon ve ofis","Yaprakları duşla yıkamak","Birkaç bitkiyi aynı saksıda tutmak"],"bad":["Doğrudan güneş","Su biriken saksı","Kuru hava (örümcek akarı)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#4A8A4A"}},
 {"id":"gloksinya","name":"Gloksinya","latin":"Sinningia speciosa","aliases":["gloksinya","gloxinia","sinningia"],"kind":"Çiçekli ev bitkisi","blurb":"Kadife yapraklar üzerinde çan biçimli, iri ve parlak renkli çiçekler; dinlenme döneminden sonra yeniden açar.","colors":[{"n":"Mor","hex":"#5B2E8C","m":"zarafet"},{"n":"Kırmızı","hex":"#B8263A","m":"ilk görüşte aşk"},{"n":"Pembe","hex":"#E57BA3","m":"sevgi"},{"n":"Beyaz kenarlı","hex":"#F2EEF0","m":"incelik"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Dipten sula; yaprakları ıslatma"],"soil":"Turbalı, hafif toprak","temp":"18–24 °C","humidity":"Yüksek","feed":"Çiçek döneminde 2 haftada bir"},"good":["Tabaktan (dipten) sulamak","Çiçek bitince yumruyu dinlendirmek","Aydınlık ama güneşsiz yer"],"bad":["Yaprağa su (leke yapar)","Soğuk su","Doğrudan güneş"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"violet","center":"#5B2E8C"}},
 {"id":"litops","name":"Canlı taş","latin":"Lithops","aliases":["canlı taş","litops","lithops","taş bitkisi"],"kind":"Sukulent","blurb":"Çakıl taşına benzeyen iki şişkin yapraktan oluşan, sonbaharda aralarından papatyamsı çiçek açan çöl bitkisi.","colors":[{"n":"Gri bej","hex":"#B9AE93","m":"sabır"},{"n":"Sarı çiçek","hex":"#F0C83A","m":"neşe"},{"n":"Beyaz çiçek","hex":"#F6F3EA","m":"sadelik"}],"care":{"light":[3,"Çok parlak ışık; güneşli pencere"],"water":[1,"Yalnızca sonbaharda ve baharda çok az; yazın ve kışın hiç"],"soil":"Mineral, çok kumlu kaktüs toprağı","temp":"10–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Eski yapraklar kuruyana kadar suyu kesmek","Derin saksı (kazık kök)","Kumlu, çakıllı yüzey"],"bad":["Fazla su (patlar ya da çürür)","Kışın sulamak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F0C83A"}},
 {"id":"havortiya","name":"Havortiya","latin":"Haworthia","aliases":["havortiya","haworthia","zebra kaktüsü","inci bitkisi"],"kind":"Sukulent","blurb":"Beyaz kabarık şeritli, rozet biçimli küçük sukulent; az ışığa en dayanıklı sukulentlerden.","colors":[{"n":"Koyu yeşil","hex":"#2F5A3A","m":"koruma"},{"n":"Beyaz çizgili","hex":"#E6E9E0","m":"denge"}],"care":{"light":[2,"Parlak, dolaylı ışık; öğle güneşinden koru"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı ve perlit","temp":"10–28 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir kaktüs gübresi"},"good":["Sığ, delikli saksı","Yavrularını ayırıp dikmek","Masa ve pencere önü"],"bad":["Fazla su","Kızgın güneş (kızarır)","Kışın ıslak toprak"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#2F5A3A"}},
 {"id":"esekkuyrugu","name":"Eşek kuyruğu","latin":"Sedum morganianum","aliases":["eşek kuyruğu","sedum","burro's tail","kuzu kuyruğu"],"kind":"Sarkan sukulent","blurb":"Sık dizilmiş dolgun yapraklarla saksıdan örgü gibi sarkan, gümüşi mavi yeşil sukulent.","colors":[{"n":"Mavi yeşil","hex":"#8FB79A","m":"sabır"}],"care":{"light":[3,"Bol ışık; sabah güneşi"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı","temp":"10–28 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir"},"good":["Askılı saksı","Kopan yaprakları toprağa bırakıp çoğaltmak","Yerini değiştirmemek (yapraklar kolay düşer)"],"bad":["Sık elleme","Fazla su","Karanlık"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#8FB79A"}},
 {"id":"incidizisi","name":"İnci dizisi","latin":"Senecio rowleyanus","aliases":["inci dizisi","senecio","inci kolye","boncuk bitkisi"],"kind":"Sarkan sukulent","blurb":"Bezelye büyüklüğünde yeşil boncuklar dizilmiş gibi sarkan, ince saplı ilginç sukulent.","colors":[{"n":"Yeşil","hex":"#6FA35A","m":"zenginlik"}],"care":{"light":[3,"Parlak ışık; sabah güneşi"],"water":[1,"Boncuklar hafif buruşunca"],"soil":"Kaktüs toprağı ve perlit","temp":"12–27 °C","humidity":"Düşük","feed":"Yazın ayda bir yarım doz"},"good":["Askılı saksı","Çeliği toprağa yatırarak köklendirmek","Sığ saksı"],"bad":["Fazla su (saplar çürür)","Karanlık","Kışın soğuk ve ıslak"],"toxic":"Kedi ve köpeklerde kusma, ishal ve uyuşukluk yapabilir.","shape":{"t":"tree","center":"#6FA35A"}},
 {"id":"sinekkapan","name":"Sinek kapan","latin":"Dionaea muscipula","aliases":["sinek kapan","venüs sinek kapanı","dionaea","venus flytrap"],"kind":"Etçil bitki","blurb":"Yaprak uçlarındaki kapanlar böceği yakalayınca saniyesinde kapanır; besinini böceklerden tamamlar.","colors":[{"n":"Yeşil","hex":"#5E9B47","m":"sabır"},{"n":"Kırmızı iç","hex":"#C2373E","m":"cesaret"}],"care":{"light":[3,"Çok parlak ışık; doğrudan güneş"],"water":[3,"Tabakta hep yağmur ya da saf su"],"soil":"Gübresiz turba ve perlit","temp":"5–30 °C","humidity":"Yüksek","feed":"Gübre verme; böcek yeter"},"good":["Saf ya da yağmur suyu","Kışın serin dinlenme (5–10 °C)","Güneşli pencere ya da balkon"],"bad":["Musluk suyu ve gübre (öldürür)","Kapanları parmakla tetiklemek","Kışın sıcak oda"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tulip","center":"#C2373E"}},
 {"id":"agav","name":"Agav","latin":"Agave americana","aliases":["agav","agave","yüzyıl bitkisi","sabır otu"],"kind":"Sukulent / bahçe","blurb":"Kenarı dikenli, kalın mavi gri yaprakların oluşturduğu iri rozet; uzun yıllar sonra bir kez çiçek açıp ölür.","colors":[{"n":"Mavi gri","hex":"#8FA6A0","m":"dayanıklılık"},{"n":"Sarı kenarlı","hex":"#D9C76A","m":"güven"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak tamamen kuruyunca; yazın seyrek"],"soil":"Kumlu, çakıllı toprak","temp":"5–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Güneşli bahçe ve balkon","Kumlu, eğimli toprak","Uç dikenlerini kesmek (yürüyüş yolunda)"],"bad":["Çocuk ve hayvanların geçtiği dar yol","Islak, ağır toprak","Gölge"],"toxic":"Özsuyu kedi ve köpeklerde ağız ve ciltte tahriş, kusma yapar.","shape":{"t":"tree","center":"#8FA6A0"}},
 {"id":"dikenlertaci","name":"Dikenler tacı","latin":"Euphorbia milii","aliases":["dikenler tacı","euphorbia milii","İsa dikeni","crown of thorns"],"kind":"Sukulent / çiçekli","blurb":"Dikenli gövdeler üzerinde neredeyse bütün yıl açan küçük kırmızı, pembe ya da sarı çiçekler.","colors":[{"n":"Kırmızı","hex":"#C9303A","m":"fedakârlık"},{"n":"Pembe","hex":"#EE8CA8","m":"sevgi"},{"n":"Sarı","hex":"#EFCB4A","m":"neşe"}],"care":{"light":[3,"Bol ışık; güneşe dayanır"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı","temp":"13–32 °C","humidity":"Düşük","feed":"Baharda ve yazın ayda bir"},"good":["Güneşli pencere","Eldivenle budamak","Yazı balkonda geçirmek"],"bad":["Süt özsuyuna dokunmak (cildi yakar)","Fazla su","Soğuk"],"toxic":"Süt özsuyu kedi ve köpeklerde ağız, mide ve ciltte tahriş, kusma yapar.","shape":{"t":"daisy","center":"#C9303A"}},
 {"id":"atescicegi","name":"Ateş çiçeği","latin":"Salvia splendens","aliases":["ateş çiçeği","salvia splendens","kırmızı adaçayı","scarlet sage"],"kind":"Tek yıllık / balkon","blurb":"Yaz boyu açan parlak kırmızı başaklarıyla parkların ve balkonların ateş gibi yanan çiçeği.","colors":[{"n":"Kırmızı","hex":"#D3262E","m":"tutku ve enerji"},{"n":"Mor","hex":"#6A3A8C","m":"yaratıcılık"},{"n":"Beyaz","hex":"#F4F1EA","m":"saflık"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"15–28 °C","humidity":"Orta","feed":"2 haftada bir sıvı gübre"},"good":["Solan başakları kesmek","Toplu dikim (renk etkisi)","Sabah sulamak"],"bad":["Soğuk (don)","Su biriken toprak","Kuru bırakmak (yaprak döker)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#D3262E"}},
 {"id":"lobelya","name":"Lobelya","latin":"Lobelia erinus","aliases":["lobelya","lobelia","mavi lobelya"],"kind":"Tek yıllık / sarkan","blurb":"Saksı kenarlarından şelale gibi dökülen yüzlerce minik mavi, mor ya da beyaz çiçek.","colors":[{"n":"Mavi","hex":"#3B5FC8","m":"huzur"},{"n":"Mor","hex":"#7046A8","m":"zarafet"},{"n":"Beyaz","hex":"#F5F4F0","m":"saflık"}],"care":{"light":[2,"Sabah güneşi, öğleden sonra gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Nem tutan, verimli toprak","temp":"12–25 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Askılı saksı ve balkon kenarı","Yaz ortasında yarıya kadar kesmek (yeniden açar)","Serin balkon"],"bad":["Kızgın öğle güneşi","Kuruyan toprak","Fazla gübre"],"toxic":"Alkaloit içerir; kedi ve köpeklerde kusma, salya ve halsizlik yapabilir.","shape":{"t":"violet","center":"#3B5FC8"}},
 {"id":"mine","name":"Mine çiçeği","latin":"Verbena × hybrida","aliases":["mine çiçeği","verbena","mine"],"kind":"Tek yıllık / balkon","blurb":"Yuvarlak demetler halinde açan küçük çiçekleriyle yayılarak büyüyen, kelebeklerin sevdiği balkon çiçeği.","colors":[{"n":"Kırmızı","hex":"#C8303F","m":"bağlılık"},{"n":"Mor","hex":"#6F3E9A","m":"koruma"},{"n":"Pembe","hex":"#E77AA8","m":"neşe"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan toprak","temp":"15–30 °C","humidity":"Düşük","feed":"2 haftada bir"},"good":["Solan demetleri kesmek","Askılı saksı ya da yer örtücü","Havadar yer"],"bad":["Yapraklara akşam su (külleme)","Gölge","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#6F3E9A"}},
 {"id":"bakopa","name":"Bakopa","latin":"Sutera cordata","aliases":["bakopa","bacopa","sutera"],"kind":"Sarkan balkon çiçeği","blurb":"Küçük beyaz, pembe ya da mor yıldızlarla kaplı ince dallarıyla balkon saksılarından sarkan zarif bitki.","colors":[{"n":"Beyaz","hex":"#F6F5EF","m":"sadelik"},{"n":"Pembe","hex":"#ECA2C0","m":"incelik"},{"n":"Mor","hex":"#9A78C2","m":"huzur"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Toprağı hiç kurutma"],"soil":"Nem tutan saksı toprağı","temp":"12–26 °C","humidity":"Orta","feed":"Haftada bir yarım doz"},"good":["Askılı saksının kenarı","Her gün kontrol (çabuk kurur)","Yaz ortasında hafif kesim"],"bad":["Tek seferlik kuruma (çiçeklerini döker)","Kızgın öğle güneşi","Kireçli su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2D85A"}},
 {"id":"lantana","name":"Lantana","latin":"Lantana camara","aliases":["lantana","ağaç minesi","ağaç mine"],"kind":"Çalı / balkon","blurb":"Aynı demette sarıdan turuncuya, pembeden kırmızıya renk değiştiren çiçekleriyle sıcağı seven çalı.","colors":[{"n":"Sarı turuncu","hex":"#F0A030","m":"değişim"},{"n":"Pembe","hex":"#EE7FA6","m":"neşe"},{"n":"Beyaz","hex":"#F4F1E6","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kurudukça"],"soil":"Kumlu, iyi drene olan toprak","temp":"15–35 °C","humidity":"Düşük","feed":"Ayda bir"},"good":["Sıcak, güneşli balkon","Baharda sert budama","Kelebek bahçesi"],"bad":["Gölge","Fazla su","Meyvelerine ulaşan çocuk ve hayvan"],"toxic":"Yaprak ve yeşil meyveleri zehirlidir; kedi ve köpeklerde kusma, ishal ve karaciğer hasarı yapabilir.","shape":{"t":"hydrangea","center":"#F0A030"}},
 {"id":"zakkum","name":"Zakkum","latin":"Nerium oleander","aliases":["zakkum","ağı ağacı","oleander","nerium"],"kind":"Çalı / bahçe","blurb":"Akdeniz kıyılarında yaz boyu açan, kuraklığa ve tuza dayanıklı çalı; çok güzel ama çok zehirli.","colors":[{"n":"Pembe","hex":"#EE88AA","m":"dikkat ve güzellik"},{"n":"Beyaz","hex":"#F6F3EC","m":"saflık"},{"n":"Kırmızı","hex":"#C73A48","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta derin ve seyrek"],"soil":"Her toprak; iyi drene olan","temp":"5–35 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Güneşli, kurak bahçe","Çiçekten sonra budama (eldivenle)","Kıyı bahçesi"],"bad":["Evcil hayvan ve çocuk olan bahçe","Budama artıklarını yakmak (dumanı zehirli)","Gölge"],"toxic":"Çok zehirlidir: kalp glikozitleri içerir. Az miktarı bile kedi, köpek ve insanlarda kalp ritim bozukluğuna ve ölüme yol açabilir.","shape":{"t":"carnation","center":"#EE88AA"}},
 {"id":"hibiskus","name":"Çin gülü","latin":"Hibiscus rosa-sinensis","aliases":["çin gülü","hibiskus","hibiscus","ebegümeci ağacı"],"kind":"Çalı / ev ve balkon","blurb":"Tabak büyüklüğünde, ortasından uzun bir sap çıkan tropik çiçekler; her biri bir gün açar ama ardı arkası kesilmez.","colors":[{"n":"Kırmızı","hex":"#D02A3A","m":"güzellik ve tutku"},{"n":"Sarı","hex":"#F2C53D","m":"mutluluk"},{"n":"Pembe","hex":"#F08AAE","m":"incelik"},{"n":"Turuncu","hex":"#EE7A35","m":"coşku"}],"care":{"light":[3,"Bol ışık; sabah güneşi"],"water":[2,"Toprak üstten kuruyunca bol"],"soil":"Verimli, iyi drene olan toprak","temp":"16–30 °C","humidity":"Orta","feed":"Baharda ve yazın haftada bir potasyumlu"},"good":["Yazı balkonda geçirmek","Baharda budamak","Düzenli gübre"],"bad":["Tomurcuktayken yer değiştirmek (döker)","Soğuk (10 °C altı)","Kuruyan toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#F2C53D"}},
 {"id":"mercancani","name":"Mercan çanı","latin":"Heuchera","aliases":["mercan çanı","heuchera","coral bells"],"kind":"Çok yıllık / gölge bahçesi","blurb":"Bordo, karamel ve limon yeşili yapraklı rozetler üzerinde ince saplarda minik çan çiçekleri.","colors":[{"n":"Bordo","hex":"#6E2438","m":"derinlik"},{"n":"Karamel","hex":"#C2783A","m":"sıcaklık"},{"n":"Limon yeşili","hex":"#C2D65A","m":"tazelik"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Humuslu, iyi drene olan toprak","temp":"−15–28 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Gölge bahçesi ve saksı","Solan çiçek saplarını kesmek","3–4 yılda bir bölmek"],"bad":["Kızgın güneş (yaprak yanar)","Islak, ağır toprak","Yükselen gövdeyi gömmemek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#E28A9A"}},
 {"id":"gulhatmi","name":"Gülhatmi","latin":"Alcea rosea","aliases":["gülhatmi","hatmi","hollyhock","alcea"],"kind":"İki yıllık / bahçe","blurb":"İki metreye uzayan saplar boyunca dizilmiş kâğıt gibi çiçekleriyle köy bahçelerinin duvar dibi çiçeği.","colors":[{"n":"Pembe","hex":"#EE8FB0","m":"hırs ve bereket"},{"n":"Bordo","hex":"#6A1F3A","m":"derinlik"},{"n":"Sarı","hex":"#F1D36A","m":"neşe"},{"n":"Beyaz","hex":"#F5F2EA","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Kökten, derin ve seyrek"],"soil":"Derin, verimli toprak","temp":"5–30 °C","humidity":"Düşük","feed":"Baharda kompost"},"good":["Duvar ya da çit dibi (rüzgârdan korur)","Uzun saplara destek","Kendi tohumunu dökmesine izin vermek"],"bad":["Yaprakları ıslatmak (pas hastalığı)","Gölge","Sık saksı değişimi (kazık kök)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"hydrangea","center":"#F1D36A"}},
 {"id":"latincicegi","name":"Latin çiçeği","latin":"Tropaeolum majus","aliases":["latin çiçeği","nasturtium","tropaeolum","Hint teresi"],"kind":"Tek yıllık / yenilebilir","blurb":"Nilüfer gibi yuvarlak yaprakları ve turuncu, sarı, kırmızı çiçekleri yenebilen, fakir toprakta coşan çiçek.","colors":[{"n":"Turuncu","hex":"#EE7A22","m":"zafer"},{"n":"Sarı","hex":"#F2C33A","m":"neşe"},{"n":"Kırmızı","hex":"#C9302E","m":"vatanseverlik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak kurudukça"],"soil":"Fakir, kumlu toprak (gübre yaprak yapar)","temp":"12–28 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Fakir toprak ve kenar dikimi","Sebze bahçesinde yaprak biti tuzağı","Çiçek ve yaprağı salataya"],"bad":["Gübre (çiçek azalır)","Don","Ağır gölge"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"violet","center":"#EE7A22"}},
 {"id":"aynisefa","name":"Aynısefa","latin":"Calendula officinalis","aliases":["aynısefa","calendula","nergisşahla","pot marigold"],"kind":"Tek yıllık / şifalı","blurb":"Turuncu ve sarı papatyamsı çiçekleri kremlerde ve mutfakta kullanılan, serin havada da açan şifalı bahçe çiçeği.","colors":[{"n":"Turuncu","hex":"#EE8A1E","m":"neşe ve şifa"},{"n":"Sarı","hex":"#F4C431","m":"umut"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan, iyi drene olan toprak","temp":"5–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Solan çiçekleri koparmak (açmaya devam eder)","Sonbaharda tohum ekmek","Sebze bahçesine dikmek"],"bad":["Yaz sıcağı (çiçek azalır)","Fazla gübre","Islak yaprak (külleme)"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"daisy","center":"#C8661A"}},
 {"id":"husnuyusuf","name":"Hüsnüyusuf","latin":"Dianthus barbatus","aliases":["hüsnüyusuf","sweet william","dianthus barbatus","sakallı karanfil"],"kind":"İki yıllık / bahçe","blurb":"Küçük karanfillerin buket gibi toplandığı, kenarları dişli ve kokulu demetleriyle eski bahçelerin çiçeği.","colors":[{"n":"Kırmızı","hex":"#C02A3E","m":"yiğitlik"},{"n":"Pembe","hex":"#EE8AAA","m":"incelik"},{"n":"Beyaz","hex":"#F5F2EC","m":"saflık"},{"n":"Bordo beyaz","hex":"#7E1F3A","m":"cesaret"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Kireçli ya da nötr, iyi drene olan toprak","temp":"−10–25 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Yazın tohum ekip ertesi yıl çiçek almak","Solan demetleri kesmek","Kesme çiçek"],"bad":["Islak, ağır toprak","Gölge","Sık dikim"],"toxic":"Yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"carnation","center":"#C02A3E"}},
 {"id":"unutmabeni","name":"Unutmabeni","latin":"Myosotis sylvatica","aliases":["unutmabeni","beni unutma","myosotis","forget-me-not"],"kind":"İki yıllık / bahçe","blurb":"Ortası sarı, gök mavisi minicik çiçekleriyle baharda ağaç altlarını bulut gibi kaplayan sevilen çiçek.","colors":[{"n":"Mavi","hex":"#6E9BE0","m":"sadakat ve unutulmamak"},{"n":"Pembe","hex":"#F0A9C2","m":"hatıra"},{"n":"Beyaz","hex":"#F5F5F0","m":"saflık"}],"care":{"light":[2,"Yarı gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Nemli, humuslu toprak","temp":"5–22 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Lale ve nergis aralarına","Kendi tohumunu dökmesine izin vermek","Serin, nemli köşe"],"bad":["Kuraklık","Yaz sıcağı","Sık ve havasız dikim (külleme)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"ekinezya","name":"Ekinezya","latin":"Echinacea purpurea","aliases":["ekinezya","echinacea","mor kirpi çiçeği","coneflower"],"kind":"Çok yıllık / şifalı","blurb":"Turuncu kahve diken gibi bir göbeğin etrafında sarkık mor pembe taç yapraklar; arıların ve kelebeklerin gözdesi.","colors":[{"n":"Mor pembe","hex":"#C25A9A","m":"güç ve şifa"},{"n":"Beyaz","hex":"#F2EFE6","m":"saflık"},{"n":"Turuncu","hex":"#E98A3A","m":"coşku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta haftada bir derin"],"soil":"Sıradan, iyi drene olan toprak","temp":"−20–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kurak, güneşli bahçe","Kış için tohum başlarını kuşlara bırakmak","3–4 yılda bir bölmek"],"bad":["Islak toprak","Fazla gübre","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"gerbera","center":"#C86A2A"}},
 {"id":"rudbekya","name":"Rudbekya","latin":"Rudbeckia hirta","aliases":["rudbekya","rudbeckia","black-eyed susan"],"kind":"Çok yıllık / bahçe","blurb":"Koyu kahve göbekli altın sarısı çiçekleriyle yaz sonundan sonbahara kadar bahçeyi aydınlatan dayanıklı çiçek.","colors":[{"n":"Altın sarısı","hex":"#F0B323","m":"adalet ve teşvik"},{"n":"Turuncu","hex":"#E0802A","m":"sıcaklık"},{"n":"Bordo","hex":"#8A2E2A","m":"derinlik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Kurakta haftada bir"],"soil":"Sıradan bahçe toprağı","temp":"−20–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Toplu dikim","Solanları kesmek","Kesme çiçek"],"bad":["Gölge","Islak toprak","Sık dikim"],"toxic":"Yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"gerbera","center":"#3A2418"}},
 {"id":"lupen","name":"Lüpen","latin":"Lupinus polyphyllus","aliases":["lüpen","lupin","lupinus","acı bakla çiçeği"],"kind":"Çok yıllık / bahçe","blurb":"Bezelye çiçeği gibi çiçeklerin dizildiği kule biçimli başakları ve parmak gibi yapraklarıyla çarpıcı bahçe çiçeği.","colors":[{"n":"Mor","hex":"#6E4FB0","m":"hayal gücü"},{"n":"Pembe","hex":"#EA88B2","m":"mutluluk"},{"n":"Sarı","hex":"#F2D04A","m":"neşe"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Hafif asitli, kumlu toprak","temp":"−15–25 °C","humidity":"Orta","feed":"Gerekmez (azot kendisi bağlar)"},"good":["Solan başakları kesmek (ikinci çiçek)","Serin yazlı bölge","Tohumu ıslatıp ekmek"],"bad":["Kireçli toprak","Kızgın yaz","Yer değiştirmek (kazık kök)"],"toxic":"Tohum ve baklaları alkaloit içerir; kedi ve köpeklerde titreme, kusma ve halsizlik yapabilir.","shape":{"t":"lavender","center":"#6E4FB0"}},
 {"id":"hezaren","name":"Hezaren","latin":"Delphinium","aliases":["hezaren","delphinium","hezaren çiçeği","larkspur"],"kind":"Çok yıllık / bahçe","blurb":"İnsan boyuna yaklaşan saplar boyunca gök mavisi, lacivert ya da mor çiçeklerle kaplı görkemli başaklar.","colors":[{"n":"Mavi","hex":"#3E6AC8","m":"asalet ve neşe"},{"n":"Mor","hex":"#6A3E9E","m":"zarafet"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"},{"n":"Pembe","hex":"#EBA0C0","m":"incelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Düzenli ve derin"],"soil":"Verimli, nemli, iyi drene olan toprak","temp":"−15–25 °C","humidity":"Orta","feed":"Baharda ve çiçek sonrası"},"good":["Rüzgârdan korunaklı yer ve sağlam destek","Çiçekten sonra kesip ikinci kez açtırmak","Serin yazlı bölge"],"bad":["Evcil hayvan ve çocukların ulaşabileceği yer","Kızgın, kuru yaz","Salyangoz (genç sürgünleri yer)"],"toxic":"Çok zehirlidir: bütün bitki alkaloit içerir; kedi, köpek ve insanlarda kas felci ve kalp sorunları yapabilir.","shape":{"t":"lavender","center":"#3E6AC8"}},
 {"id":"yuksukotu","name":"Yüksük otu","latin":"Digitalis purpurea","aliases":["yüksük otu","digitalis","yüksükotu","foxglove"],"kind":"İki yıllık / bahçe","blurb":"Uzun bir sap boyunca dizilmiş, içi benekli yüksük biçimli çiçekler; ağaç altlarının çarpıcı ama çok zehirli çiçeği.","colors":[{"n":"Mor pembe","hex":"#B8508E","m":"dikkat ve sezgi"},{"n":"Beyaz","hex":"#F4F1EA","m":"saflık"},{"n":"Kayısı","hex":"#F1B58A","m":"sıcaklık"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Humuslu, hafif asitli toprak","temp":"−15–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Ağaç altı ve gölge bahçesi","Kendi tohumunu dökmesine izin vermek","Eldivenle çalışmak"],"bad":["Çocuk ve evcil hayvanın ulaşacağı yer","Sebze bahçesine yakın dikim (yapraklar karışabilir)","Kızgın güneş"],"toxic":"Çok zehirlidir: kalp glikozitleri içerir. Birkaç yaprak bile kedi, köpek ve insanlarda ölümcül kalp ritim bozukluğu yapabilir.","shape":{"t":"lavender","center":"#B8508E"}},
 {"id":"hosta","name":"Hosta","latin":"Hosta","aliases":["hosta","plantain lily","funkia"],"kind":"Çok yıllık / gölge bahçesi","blurb":"Mavi, yeşil ya da krem kenarlı iri yapraklarıyla gölge bahçelerinin kraliçesi; yazın lavanta rengi çan çiçekler açar.","colors":[{"n":"Mavi yeşil","hex":"#7E9FA0","m":"sadakat"},{"n":"Krem kenarlı","hex":"#E5E0B8","m":"içtenlik"},{"n":"Lavanta çiçek","hex":"#B9A6D6","m":"dinginlik"}],"care":{"light":[1,"Gölge ya da yarı gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Humuslu, nem tutan toprak","temp":"−25–28 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Ağaç altı ve kuzey cephe","Baharda bölerek çoğaltmak","Salyangoza karşı yumurta kabuğu ya da bira tuzağı"],"bad":["Kızgın güneş","Kuraklık","Salyangoz"],"toxic":"Saponin içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"hyacinth","center":"#B9A6D6"}},
 {"id":"agapantus","name":"Agapantus","latin":"Agapanthus","aliases":["agapantus","agapanthus","Afrika zambağı","aşk çiçeği"],"kind":"Çok yıllık / soğanlı","blurb":"Kayış gibi yaprakların arasından yükselen uzun saplarda top gibi mavi ya da beyaz çiçek demetleri.","colors":[{"n":"Mavi","hex":"#4F6FC8","m":"aşk mektupları"},{"n":"Mor","hex":"#6A4FA8","m":"zarafet"},{"n":"Beyaz","hex":"#F4F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın düzenli, kışın az"],"soil":"Verimli, iyi drene olan toprak","temp":"0–30 °C","humidity":"Orta","feed":"Yazın 2 haftada bir potasyumlu"},"good":["Saksıyı dar tutmak (daha çok çiçek açar)","Güneşli balkon","Kışın serin ve aydınlık yer"],"bad":["Gölge","Kışın ıslak toprak","Sık bölmek"],"toxic":"Özsuyu kedi ve köpeklerde ağız tahrişi ve kusma yapabilir.","shape":{"t":"lily","center":"#4F6FC8"}},
 {"id":"gunguzeli","name":"Gün güzeli","latin":"Hemerocallis","aliases":["gün güzeli","günzambağı","hemerocallis","daylily"],"kind":"Çok yıllık / bahçe","blurb":"Her çiçeği bir gün açar ama her sapta yeni tomurcuk bekler; zorlu koşullara en dayanıklı bahçe çiçeklerinden.","colors":[{"n":"Turuncu","hex":"#E87A2A","m":"coşku"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Kırmızı","hex":"#B53A3A","m":"tutku"},{"n":"Pembe","hex":"#ECA0A8","m":"sevgi"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Kurakta haftada bir derin"],"soil":"Her toprak","temp":"−25–32 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Yamaç ve şev","Solan çiçekleri her gün koparmak","3–4 yılda bir bölmek"],"bad":["Kedilerin olduğu bahçe","Yoğun gölge","Fazla azot"],"toxic":"Kediler için çok tehlikelidir: yaprak, çiçek ya da polenin az miktarı bile böbrek yetmezliği yapabilir. Köpeklerde ciddi etki bildirilmemiştir.","shape":{"t":"lily","center":"#E87A2A"}},
 {"id":"kana","name":"Kana","latin":"Canna indica","aliases":["kana","canna","kana zambağı","Hint kamışı"],"kind":"Soğanlı / bahçe","blurb":"Muz yaprağını andıran iri yapraklar ve üstünde ateş renkli çiçekler; sıcak yazların tropik görünümlü bitkisi.","colors":[{"n":"Kırmızı","hex":"#D02F2F","m":"tutku"},{"n":"Turuncu","hex":"#EE7E28","m":"coşku"},{"n":"Sarı","hex":"#F2C53A","m":"neşe"},{"n":"Bordo yaprak","hex":"#6A2438","m":"güç"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Bol ve düzenli"],"soil":"Verimli, nemli toprak","temp":"15–35 °C","humidity":"Orta","feed":"Yazın 2 haftada bir"},"good":["Sıcak, güneşli bahçe ya da büyük saksı","Solan çiçek saplarını kesmek","Kışın rizomları sökmek"],"bad":["Don","Kuraklık","Gölge"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"lily","center":"#D02F2F"}},
 {"id":"terslale","name":"Ters lale","latin":"Fritillaria imperialis","aliases":["ters lale","ağlayan gelin","fritillaria","imparator taçı"],"kind":"Soğanlı çiçek","blurb":"Uzun bir sapın tepesinde aşağı sarkan turuncu çanlar ve üstünde yaprak taç; Anadolu dağlarının yerli çiçeği.","colors":[{"n":"Turuncu","hex":"#E06A22","m":"gurur"},{"n":"Sarı","hex":"#F2C030","m":"neşe"},{"n":"Kırmızı","hex":"#B83A2A","m":"güç"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Büyürken düzenli; yazın kuru"],"soil":"Derin, verimli, iyi drene olan toprak","temp":"−20–25 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Soğanı yan yatırarak dikmek (çürümesin)","Üretilmiş soğan almak","Yapraklar sararana kadar kesmemek"],"bad":["Doğadan sökmek (koruma altında)","Yazın sulamak","Ağır, ıslak toprak"],"toxic":"Soğanı alkaloit içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"tulip","center":"#E06A22"}},
 {"id":"muskari","name":"Müskürü","latin":"Muscari armeniacum","aliases":["müskürü","muskari","dağ sümbülü","üzüm sümbülü"],"kind":"Soğanlı çiçek","blurb":"Üzüm salkımı gibi dizilmiş minik mavi çanlarıyla baharda çimen ve saksıları kaplayan küçük soğanlı.","colors":[{"n":"Mavi","hex":"#3F57B8","m":"güven ve sadakat"},{"n":"Beyaz","hex":"#F5F4F0","m":"saflık"},{"n":"Açık mavi","hex":"#8FB0E0","m":"huzur"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Büyürken düzenli; yazın kuru"],"soil":"İyi drene olan her toprak","temp":"−20–22 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Lale altlarına ve çim kenarına","Toplu dikim","Kendi kendine çoğalmasına izin vermek"],"bad":["Yazın ıslak toprak","Yaprakları erken kesmek","Çok derin dikim"],"toxic":"Soğanı yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"hyacinth","center":"#3F57B8"}},
 {"id":"cigdem","name":"Çiğdem","latin":"Crocus","aliases":["çiğdem","crocus","kar çiğdemi"],"kind":"Soğanlı çiçek","blurb":"Kar kalkar kalkmaz topraktan çıkan, ortası turuncu ercikli kadeh biçimli küçük çiçekler.","colors":[{"n":"Mor","hex":"#7A4FB0","m":"neşe ve gençlik"},{"n":"Sarı","hex":"#F2C93A","m":"umut"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Büyürken; yazın kuru"],"soil":"İyi drene olan toprak","temp":"−20–20 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Çimen içine doğallaştırmak","Saksıda kış sonu çiçeği","Toplu dikim"],"bad":["Doğadan sökmek","Yazın sulamak","Sonbahar çiğdemi (Colchicum) ile karıştırmak"],"toxic":"Bahar çiğdemi kedi ve köpeklerde kusma ve ishal yapabilir. Sonbaharda açan benzeri Colchicum ise çok zehirlidir; ikisini karıştırma.","shape":{"t":"tulip","center":"#F08A1C"}},
 {"id":"simbidyum","name":"Simbidyum","latin":"Cymbidium","aliases":["simbidyum","cymbidium","tekne orkidesi"],"kind":"Orkide","blurb":"Uzun, kemerli saplarda onlarca mumsu çiçek; serin havayı seven, kesme çiçek olarak da haftalarca dayanan orkide.","colors":[{"n":"Yeşil","hex":"#B9CC6A","m":"sağlık"},{"n":"Pembe","hex":"#EBA0B8","m":"zarafet"},{"n":"Beyaz","hex":"#F5F2EA","m":"saflık"},{"n":"Bordo","hex":"#7A2840","m":"güç"}],"care":{"light":[3,"Bol ışık; sabah güneşi"],"water":[2,"Kabuk kurumaya yakınken"],"soil":"Kalın orkide kabuğu","temp":"8–25 °C","humidity":"Orta","feed":"Baharda ve yazın 2 haftada bir orkide gübresi"},"good":["Yazı yarı gölgede dışarıda geçirmek","Sonbaharda serin gece (tomurcuk bağlar)","Kalabalıklaşınca bölmek"],"bad":["Sıcak oda (çiçek açmaz)","Islak kabuk","Karanlık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#B9CC6A"}},
 {"id":"aster","name":"Aster","latin":"Aster","aliases":["aster","yıldız çiçeği","Michaelmas papatyası","sonbahar asteri"],"kind":"Çok yıllık / bahçe","blurb":"Sonbaharda, bahçenin çoğu çiçeği bittiğinde mor ve pembe yıldızlarla kaplanan çok yıllık çiçek.","colors":[{"n":"Mor","hex":"#7A5AB8","m":"sabır ve sevgi"},{"n":"Pembe","hex":"#E890B8","m":"zarafet"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Kurakta haftada bir"],"soil":"Verimli, nemli ama iyi drene olan toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Haziran başında uç almak (gürleşir)","2–3 yılda bir bölmek","Havadar dikim (külleme)"],"bad":["Yapraklara su","Gölge","Kuruyan toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2C94C"}},
 {"id":"cipsofila","name":"Cipsofila","latin":"Gypsophila paniculata","aliases":["cipsofila","gypsophila","duvak çiçeği","gelin duvağı"],"kind":"Kesme çiçek / bahçe","blurb":"Binlerce minik beyaz çiçekten oluşan bulut gibi dallarıyla buketlerin vazgeçilmez tamamlayıcısı.","colors":[{"n":"Beyaz","hex":"#F7F6F2","m":"saflık ve sonsuz sevgi"},{"n":"Pembe","hex":"#F2C2D2","m":"masumiyet"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Kireçli, kumlu, iyi drene olan toprak","temp":"−20–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kurutup kuru buket yapmak","Kireçli toprak","Kesme çiçeği temiz suda tutmak"],"bad":["Islak toprak","Yer değiştirmek (kazık kök)","Asitli toprak"],"toxic":"Yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"hydrangea","center":"#F7F6F2"}},
 {"id":"limonyum","name":"Limonyum","latin":"Limonium sinuatum","aliases":["limonyum","limonium","deniz lavantası","statis"],"kind":"Kesme / kuru çiçek","blurb":"Kâğıt gibi hışırdayan renkli çiçekleri kuruduğunda bile rengini koruyan, kıyı bitkisi.","colors":[{"n":"Mor","hex":"#7A54B0","m":"hatıra"},{"n":"Mavi","hex":"#5C7AC8","m":"sadakat"},{"n":"Pembe","hex":"#EE9DC0","m":"sevgi"},{"n":"Sarı","hex":"#F0D35A","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Kumlu, iyi drene olan toprak","temp":"5–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kurutmak için tam açınca kesmek","Kıyı ve tuzlu bahçe","Kuru buket"],"bad":["Islak toprak","Gölge","Sık sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#7A54B0"}},
 {"id":"nilufer","name":"Nilüfer","latin":"Nymphaea","aliases":["nilüfer","nymphaea","su zambağı","water lily"],"kind":"Su bitkisi","blurb":"Su yüzeyinde yüzen yuvarlak yaprakların arasında sabah açıp akşam kapanan zarif çiçekler.","colors":[{"n":"Beyaz","hex":"#F7F5EE","m":"saflık ve yeniden doğuş"},{"n":"Pembe","hex":"#F0A0BE","m":"sevgi"},{"n":"Sarı","hex":"#F2D35A","m":"neşe"}],"care":{"light":[3,"Tam güneş (en az 6 saat)"],"water":[3,"Suyun içinde yaşar"],"soil":"Ağır, killi toprak dolu sepet","temp":"10–30 °C","humidity":"Yüksek","feed":"Baharda sepete gübre tableti"},"good":["Durgun, güneşli havuz","Sepette 30–60 cm derinlikte tutmak","Sararan yaprakları almak"],"bad":["Akıntılı ya da fıskiyeli su","Gölge","Gübreli bahçe toprağı (yosun yapar)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#F2D35A"}},
 {"id":"saatcicegi","name":"Saat çiçeği","latin":"Passiflora caerulea","aliases":["saat çiçeği","çarkıfelek","passiflora","tutku çiçeği"],"kind":"Sarılıcı","blurb":"Saat kadranını andıran, mor ve beyaz katmanlı karmaşık çiçekleriyle tel ve çitleri saran tırmanıcı.","colors":[{"n":"Mor beyaz","hex":"#8A6AC0","m":"inanç ve tutku"},{"n":"Turuncu meyve","hex":"#F08A2A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın düzenli"],"soil":"Verimli, iyi drene olan toprak","temp":"−5–32 °C","humidity":"Orta","feed":"Yazın ayda bir"},"good":["Çit, pergola ve tel","Baharda seyreltme budaması","Güneşli, korunaklı duvar"],"bad":["Sert don","Fazla azot (çiçek azalır)","Gölge"],"toxic":"Yaprak ve ham meyveleri siyanür bileşikleri içerebilir; kedi ve köpeklerde mide bulantısı yapabilir.","shape":{"t":"daisy","center":"#8A6AC0"}},
 {"id":"acemborusu","name":"Acem borusu","latin":"Campsis radicans","aliases":["acem borusu","campsis","boru çiçeği","trumpet vine"],"kind":"Sarılıcı","blurb":"Turuncu kırmızı boru biçimli çiçek demetleriyle yaz boyu duvarları saran, hava kökleriyle tutunan güçlü tırmanıcı.","colors":[{"n":"Turuncu","hex":"#E8662A","m":"şöhret"},{"n":"Kırmızı","hex":"#C23A2A","m":"tutku"},{"n":"Sarı","hex":"#F2C53A","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç bitkiyi düzenli; sonra kurakta"],"soil":"Her toprak","temp":"−20–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Sağlam duvar ya da pergola","Kışın sert budama","Kök sürgünlerini temizlemek"],"bad":["Çatı ve oluk yanı (sokulur)","Gölge","Fazla gübre"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; ama yaprak ve çiçeği insan cildinde kaşıntı yapabilir.","shape":{"t":"lily","center":"#E8662A"}},
 {"id":"gunduzsefasi","name":"Gündüz sefası","latin":"Ipomoea purpurea","aliases":["gündüz sefası","ipomoea","sabah sefası","morning glory"],"kind":"Tek yıllık sarılıcı","blurb":"Sabah açıp öğlene doğru kapanan huni biçimli mor, mavi ve pembe çiçeklerle çitleri hızla saran tırmanıcı.","colors":[{"n":"Mor","hex":"#6A3AA8","m":"sevgi ve bağlılık"},{"n":"Mavi","hex":"#4F6FD0","m":"umut"},{"n":"Pembe","hex":"#E77AB0","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Fakir ya da orta verimli toprak","temp":"15–32 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu bir gece ıslatıp ekmek","Tel ya da ip vermek","Doğu cephesi (sabah açar)"],"bad":["Fazla gübre (yaprak yapar)","Don","Tohumların çocuk eline geçmesi"],"toxic":"Tohumları zehirlidir; kedi ve köpeklerde kusma, ishal, titreme ve davranış değişikliği yapabilir.","shape":{"t":"lily","center":"#6A3AA8"}},
 {"id":"aksamsefasi","name":"Akşam sefası","latin":"Mirabilis jalapa","aliases":["akşam sefası","mirabilis","dört saat çiçeği","gece sefası"],"kind":"Çok yıllık / bahçe","blurb":"Akşamüstü açıp gece boyu kokan çiçekler; aynı bitkide sarı, pembe ve çizgili çiçekler görülebilir.","colors":[{"n":"Fuşya","hex":"#D63A8A","m":"tutku"},{"n":"Sarı","hex":"#F2CF3A","m":"neşe"},{"n":"Beyaz","hex":"#F5F3EC","m":"saflık"},{"n":"Çizgili","hex":"#E890A0","m":"çeşitlilik"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Kurakta düzenli"],"soil":"Sıradan bahçe toprağı","temp":"5–32 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Pencere altına (akşam kokusu)","Kendi tohumunu dökmesine izin vermek","Soğuk bölgede yumruyu sökmek"],"bad":["Don","Tohumların çocuk eline geçmesi","Ağır gölge"],"toxic":"Tohum ve kökleri kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"lily","center":"#D63A8A"}},
 {"id":"klematis","name":"Klematis","latin":"Clematis","aliases":["klematis","clematis","orman asması","akasma"],"kind":"Sarılıcı","blurb":"Tel ve çitleri saran, tabak büyüklüğünde mor, pembe ya da beyaz yıldız çiçekleriyle tırmanıcıların kraliçesi.","colors":[{"n":"Mor","hex":"#6A3E9E","m":"zekâ"},{"n":"Pembe","hex":"#E88AB2","m":"sevgi"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"},{"n":"Bordo","hex":"#7A1F3A","m":"tutku"}],"care":{"light":[3,"Başı güneşte, ayağı gölgede"],"water":[2,"Düzenli ve derin"],"soil":"Verimli, serin, iyi drene olan toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Kök bölgesini taş ya da bitkiyle gölgelemek","Çeşidine göre doğru zamanda budamak","Biraz derin dikmek"],"bad":["Sıcak, kuru kök bölgesi","Yanlış budama (çiçek kaybı)","Sert rüzgâr"],"toxic":"Protoanemonin içerir; kedi ve köpeklerde salya, kusma ve ishal yapar.","shape":{"t":"daisy","center":"#6A3E9E"}},
 {"id":"yildizyasemini","name":"Yıldız yasemini","latin":"Trachelospermum jasminoides","aliases":["yıldız yasemini","trachelospermum","yalancı yasemin","star jasmine"],"kind":"Her dem yeşil sarılıcı","blurb":"Parlak koyu yeşil yaprakları ve haziranda açan, yaseminden ağır kokan beyaz pervane çiçekleri.","colors":[{"n":"Beyaz","hex":"#F7F5EE","m":"sevgi ve zarafet"},{"n":"Koyu yeşil","hex":"#2E5A34","m":"sadakat"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"−8–32 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Pergola, çit ve balkon korkuluğu","Çiçekten sonra hafif budama","Kapı ve pencere yanı (koku)"],"bad":["Sert don","Islak, ağır toprak","Sert budama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2E7B0"}},
 {"id":"domates","name":"Domates","latin":"Solanum lycopersicum","aliases":["domates","tomato","çeri domates"],"kind":"Sebze","blurb":"Balkon saksısında bile yetişen, güneşi ve sıcağı seven yaz sebzesi; kendi domatesinin tadı başkadır.","colors":[{"n":"Kırmızı","hex":"#D7322A","m":"bereket"},{"n":"Sarı çiçek","hex":"#F2CF3A","m":"umut"}],"care":{"light":[3,"Tam güneş (en az 6–8 saat)"],"water":[3,"Düzenli ve derin; toprağı eşit nemli tut"],"soil":"Verimli, kompostlu toprak; en az 20 litrelik saksı","temp":"18–30 °C","humidity":"Orta","feed":"Çiçeklenince haftada bir domates gübresi"},"good":["Kazık ya da ip vermek","Koltuk sürgünlerini almak","Dipten sabah sulamak"],"bad":["Yaprakları ıslatmak (mildiyö)","Düzensiz sulama (meyve çatlar, dip çürür)","Gölge"],"toxic":"Yaprak, sap ve yeşil meyveleri solanin içerir; kedi ve köpeklerde kusma, ishal ve halsizlik yapabilir. Olgun meyve zararsızdır.","shape":{"t":"daisy","center":"#F2CF3A"}},
 {"id":"biber","name":"Biber","latin":"Capsicum annuum","aliases":["biber","sivri biber","dolma biber","pepper"],"kind":"Sebze","blurb":"Sivri, dolmalık ya da acı; balkon saksısında bütün yaz meyve veren, sıcağı seven sebze.","colors":[{"n":"Yeşil","hex":"#3E8A34","m":"tazelik"},{"n":"Kırmızı","hex":"#C9302A","m":"tutku"},{"n":"Sarı","hex":"#F2C030","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca derin"],"soil":"Verimli, iyi drene olan toprak","temp":"20–30 °C","humidity":"Orta","feed":"Çiçeklenince 2 haftada bir"},"good":["Sıcak, güneşli balkon","İlk çiçeği almak (bitki güçlenir)","Ağır meyveli dala destek"],"bad":["Soğuk (15 °C altı)","Fazla azot","Düzensiz sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt yok; acı biber ise ağızda ve midede yanma yapar.","shape":{"t":"daisy","center":"#F5F2EA"}},
 {"id":"cilek","name":"Çilek","latin":"Fragaria × ananassa","aliases":["çilek","strawberry","fragaria"],"kind":"Meyve","blurb":"Saksıda, askıda ya da bahçe kenarında yetişen, baharda beyaz çiçek açıp kırmızı meyve veren sevimli bitki.","colors":[{"n":"Kırmızı","hex":"#D6303A","m":"sevgi ve tutku"},{"n":"Beyaz çiçek","hex":"#F6F4EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Düzenli; toprağı eşit nemli tut"],"soil":"Hafif asitli, verimli, iyi drene olan toprak","temp":"10–28 °C","humidity":"Orta","feed":"Çiçeklenince 2 haftada bir potasyumlu"},"good":["Altına saman sermek (meyve çürümesin)","Kol sürgünlerinden yeni bitki almak","3 yılda bir yenilemek"],"bad":["Islak meyve","Kuşlar (file ört)","Gölge"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"daisy","center":"#F2D04A"}},
 {"id":"maydanoz","name":"Maydanoz","latin":"Petroselinum crispum","aliases":["maydanoz","parsley","kıvırcık maydanoz"],"kind":"Mutfak bitkisi","blurb":"Mutfakların vazgeçilmezi; pencere önünde saksıda yıl boyu taze yaprak veren iki yıllık bitki.","colors":[{"n":"Yeşil","hex":"#3E8A3A","m":"tazelik ve şenlik"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"10–25 °C","humidity":"Orta","feed":"Ayda bir"},"good":["Dış yapraklardan başlayarak kesmek","Tohumu bir gece ıslatıp ekmek (geç çimlenir)","Derin saksı"],"bad":["Kuruyan toprak","Kızgın öğle güneşi","Çiçeğe kalkmasına izin vermek (yaprak acılaşır)"],"toxic":"Kedi ve köpeklerde çok miktarda yenirse ışığa duyarlılık ve cilt sorunları yapabilir.","shape":{"t":"hydrangea","center":"#E8E4A8"}},
 {"id":"dereotu","name":"Dereotu","latin":"Anethum graveolens","aliases":["dereotu","dill","anethum"],"kind":"Mutfak bitkisi","blurb":"Tüy gibi ince yaprakları ve anason kokusuyla cacığa, balığa ve turşuya giren tek yıllık ot.","colors":[{"n":"Yeşil","hex":"#6AA04A","m":"neşe"},{"n":"Sarı çiçek","hex":"#E8CF3A","m":"uğur"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"10–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu doğrudan yerine ekmek (yer değiştirmeyi sevmez)","3 haftada bir yeni ekim","Rüzgârdan korunaklı yer"],"bad":["Yer değiştirmek","Sıcakta çiçeğe kaçmasına izin vermek","Ağır gölge"],"toxic":"Kedi ve köpeklerde çok miktarda yenirse ışığa duyarlılık ve mide sorunları yapabilir.","shape":{"t":"hydrangea","center":"#E8CF3A"}},
 {"id":"roka","name":"Roka","latin":"Eruca vesicaria","aliases":["roka","rokka","arugula","eruca"],"kind":"Mutfak bitkisi","blurb":"Acımsı, cevizli tadıyla salataların yıldızı; balkon saksısında üç–dört haftada hasada gelir.","colors":[{"n":"Yeşil","hex":"#4E8A3A","m":"canlılık"},{"n":"Krem çiçek","hex":"#EEE4C2","m":"sadelik"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli saksı toprağı","temp":"8–22 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Serin mevsimde ekmek","Genç yaprakları kesmek (tekrar sürer)","2 haftada bir yeni ekim"],"bad":["Yaz sıcağı (acılaşır, çiçeğe kaçar)","Kuruyan toprak","Pire böceği (tül örtü)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#EEE4C2"}},
 {"id":"melisa","name":"Melisa","latin":"Melissa officinalis","aliases":["melisa","oğul otu","limon otu","lemon balm"],"kind":"Mutfak / şifalı bitki","blurb":"Ovunca limon kokan yapraklarıyla çaylara ve şerbetlere giren, arıları çeken çok yıllık nane akrabası.","colors":[{"n":"Yeşil","hex":"#6AA04A","m":"huzur ve teselli"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan, iyi drene olan toprak","temp":"5–28 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Çiçekten önce hasat (koku en yoğun)","Hasattan sonra yarıya kadar kesmek","Saksıda tutmak (çabuk yayılır)"],"bad":["Kızgın öğle güneşi","Islak toprak","Kendi tohumunu dökmesine izin vermek (her yeri kaplar)"],"toxic":"Uçucu yağları kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"lavender","center":"#F2F0E6"}},
 {"id":"caypapatyasi","name":"Çay papatyası","latin":"Matricaria chamomilla","aliases":["çay papatyası","mayıs papatyası","chamomile","matricaria"],"kind":"Şifalı bitki","blurb":"Ortası kubbe gibi kabarık, elma kokulu küçük papatyalar; kurutulup çay yapılan şifalı bitki.","colors":[{"n":"Beyaz","hex":"#F7F6F0","m":"sakinlik"},{"n":"Sarı göbek","hex":"#F2C232","m":"sabır"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Fakir ya da orta, iyi drene olan toprak","temp":"8–25 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Tohumu toprağın üstüne serpmek (ışıkta çimlenir)","Tam açan çiçek başlarını toplayıp gölgede kurutmak","Kendi tohumunu dökmesine izin vermek"],"bad":["Tohumu derine gömmek","Fazla gübre","Islak toprak"],"toxic":"Kedi ve köpeklerde kusma, ishal ve uzun süreli yemede kanama eğilimi yapabilir.","shape":{"t":"daisy","center":"#F2C232"}},
 {"id":"kisnis","name":"Kişniş","latin":"Coriandrum sativum","aliases":["kişniş","kişnişotu","coriander","cilantro"],"kind":"Mutfak bitkisi","blurb":"Yaprakları taze, tohumları baharat olarak kullanılan; serin havayı seven tek yıllık ot.","colors":[{"n":"Yeşil","hex":"#4E9A44","m":"tazelik"},{"n":"Beyaz çiçek","hex":"#F5F2EC","m":"saflık"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli, iyi drene olan toprak","temp":"10–24 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu hafifçe ezip ekmek","3 haftada bir yeni ekim","Tohum için birkaç bitkiyi çiçeğe bırakmak"],"bad":["Yaz sıcağı (çabuk çiçeğe kaçar)","Yer değiştirmek","Kuruyan toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F5F2EC"}},
 {"id":"frenksogani","name":"Frenk soğanı","latin":"Allium schoenoprasum","aliases":["frenk soğanı","chives","allium schoenoprasum","yabani soğan"],"kind":"Mutfak bitkisi","blurb":"İnce boru yapraklarıyla hafif soğan tadı veren, baharda pembe mor top çiçekler açan çok yıllık ot.","colors":[{"n":"Yeşil","hex":"#3E8A3A","m":"faydalılık"},{"n":"Lila çiçek","hex":"#B88AC8","m":"neşe"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Dipten 3–4 cm bırakarak kesmek","2–3 yılda bir öbeği bölmek","Çiçeklerini salataya serpmek"],"bad":["Kuruyan toprak","Tek seferde hepsini kesmek","Sık saksıda kalabalık"],"toxic":"Allium türüdür: kedi ve köpeklerde kırmızı kan hücrelerine zarar vererek kansızlık yapabilir.","shape":{"t":"hydrangea","center":"#B88AC8"}},
 {"id":"limonotu","name":"Limon otu","latin":"Cymbopogon citratus","aliases":["limon otu","lemongrass","cymbopogon","limon çimi"],"kind":"Mutfak bitkisi","blurb":"Limon kokulu, kamış gibi sapları Asya mutfağında ve çaylarda kullanılan sıcak seven çim.","colors":[{"n":"Açık yeşil","hex":"#8AB85A","m":"tazelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli, iyi drene olan toprak","temp":"15–32 °C","humidity":"Orta","feed":"Yazın ayda bir"},"good":["Marketten alınan sapları suda köklendirmek","Dipten kalın sapları kesmek","Kışı aydınlık içeride geçirmek"],"bad":["Don","Kuruyan toprak","Gölge"],"toxic":"Kedi ve köpeklerde çok miktarda yenirse kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#8AB85A"}},
 {"id":"defne","name":"Defne","latin":"Laurus nobilis","aliases":["defne","defne yaprağı","bay laurel","laurus"],"kind":"Ağaçcık / mutfak","blurb":"Yaprakları yemeklere giren, Antik çağda kahramanların başına taç yapılan her dem yeşil Akdeniz ağacı.","colors":[{"n":"Koyu yeşil","hex":"#2E5E34","m":"zafer ve onur"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan her toprak","temp":"−5–32 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Saksıda top ya da piramit budamak","Yaprakları gölgede kurutmak","Saksıyı kışın korunaklı yere almak"],"bad":["Islak toprak","Sert don","Kabuklu bit (yaprak altlarını kontrol et)"],"toxic":"Yaprakları kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#2E5E34"}},
 {"id":"stevya","name":"Stevya","latin":"Stevia rebaudiana","aliases":["stevya","stevia","şeker otu","tatlı yaprak"],"kind":"Mutfak bitkisi","blurb":"Yaprakları şekerden onlarca kat tatlı olan, saksıda kolay yetişen küçük ot.","colors":[{"n":"Yeşil","hex":"#5E9A4A","m":"tatlılık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Kumlu, iyi drene olan toprak","temp":"15–30 °C","humidity":"Orta","feed":"Ayda bir az"},"good":["Uç alarak gürleştirmek","Çiçeklenmeden önce hasat","Kışı içeride geçirmek"],"bad":["Don","Islak toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F5F2EC"}},
 {"id":"mersin","name":"Mersin","latin":"Myrtus communis","aliases":["mersin","murt","myrtle","myrtus"],"kind":"Çalı / Akdeniz","blurb":"Ovunca hoş kokan küçük parlak yaprakları, beyaz püsküllü çiçekleri ve mor meyveleriyle Akdeniz makisinin çalısı.","colors":[{"n":"Beyaz","hex":"#F6F4EC","m":"aşk ve evlilik"},{"n":"Mor meyve","hex":"#3A2A50","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan, kireçsiz toprak","temp":"−5–32 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Çit ve top budama","Güneşli balkon","Çiçekten sonra şekil vermek"],"bad":["Islak toprak","Sert don","Kireçli su (yapraklar sararır)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2E7B0"}},
 {"id":"nar","name":"Nar","latin":"Punica granatum","aliases":["nar","pomegranate","punica"],"kind":"Meyve ağacı","blurb":"Turuncu kırmızı çiçekleri ve taç takmış meyvesiyle bereketin simgesi; saksıda cüce çeşitleri de yetişir.","colors":[{"n":"Turuncu kırmızı","hex":"#E2452A","m":"bereket ve bolluk"},{"n":"Kırmızı meyve","hex":"#B8202E","m":"sevgi"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Kurakta derin; meyve döneminde düzenli"],"soil":"İyi drene olan her toprak","temp":"−10–38 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Güneşli, sıcak bahçe ya da balkon","Kök sürgünlerini almak","Kışın hafif budama"],"bad":["Gölge","Düzensiz sulama (meyve çatlar)","Fazla azot"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"carnation","center":"#E2452A"}},
 {"id":"incir","name":"İncir","latin":"Ficus carica","aliases":["incir","fig","ficus carica"],"kind":"Meyve ağacı","blurb":"Geniş, parmaklı yaprakları ve bal gibi meyvesiyle Anadolu bahçelerinin yaz ağacı; kurak ve fakir toprakta bile yetişir.","colors":[{"n":"Yeşil","hex":"#5E8A3A","m":"bereket"},{"n":"Mor meyve","hex":"#5A2A48","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli, sonra kurakta"],"soil":"İyi drene olan her toprak","temp":"−10–38 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Güneşli duvar dibi","Kışın kuru ve iç içe dalları budamak","Saksıda kökü sınırlamak"],"bad":["Su tutan toprak","Gölge","Süt özsuyuna çıplak elle dokunmak"],"toxic":"Yaprak ve süt özsuyu kedi ve köpeklerde ağız, mide ve cilt tahrişi yapar.","shape":{"t":"tree","center":"#5A2A48"}},
 {"id":"mimoza","name":"Mimoza","latin":"Acacia dealbata","aliases":["mimoza","gümüş akasya","acacia dealbata","mimosa"],"kind":"Ağaç","blurb":"Kış sonunda pon pon gibi minik sarı çiçek kümeleriyle kaplanan, gümüşi yapraklı kokulu ağaç.","colors":[{"n":"Sarı","hex":"#F2D021","m":"dostluk ve kadına saygı"},{"n":"Gümüş yeşil","hex":"#A9B9A0","m":"duyarlılık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç ağacı düzenli, sonra kurakta"],"soil":"Kireçsiz, iyi drene olan toprak","temp":"−7–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Rüzgârdan korunaklı, güneşli yer","Çiçekten sonra budama","Kesme dalları sıcak suya koymak"],"bad":["Sert don","Kireçli toprak","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F2D021"}},
 {"id":"japonakcaagaci","name":"Japon akçaağacı","latin":"Acer palmatum","aliases":["Japon akçaağacı","acer palmatum","japon akçaağaç","maple"],"kind":"Ağaç / bahçe","blurb":"El gibi derin oyuklu zarif yaprakları sonbaharda kırmızı ve turuncuya dönen, saksıda da yetişen küçük ağaç.","colors":[{"n":"Kırmızı","hex":"#B8302E","m":"zarafet ve denge"},{"n":"Yeşil","hex":"#5E9A44","m":"tazelik"},{"n":"Turuncu","hex":"#E0782E","m":"olgunluk"}],"care":{"light":[2,"Yarı gölge; öğleden sonra gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Humuslu, hafif asitli toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Baharda bir kez az"},"good":["Rüzgârdan korunaklı köşe","Malçla kökleri serin tutmak","Kışın hafif şekil budaması"],"bad":["Kızgın öğle güneşi (yaprak yanar)","Sert rüzgâr","Kireçli toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#B8302E"}},
 {"id":"simsir","name":"Şimşir","latin":"Buxus sempervirens","aliases":["şimşir","buxus","boxwood","şimşir çit"],"kind":"Çalı / çit","blurb":"Küçük parlak yaprakları sık büyüyen, top, küp ya da alçak çit biçiminde budanan her dem yeşil çalı.","colors":[{"n":"Koyu yeşil","hex":"#2E5A34","m":"dayanıklılık ve sükûnet"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan, kireçli toprak","temp":"−20–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Bulutlu günde budamak","Malç","Havadar dikim (mantar hastalığı)"],"bad":["Yapraklar ıslakken budamak","Şimşir güvesi (yaprakları kontrol et)","Islak toprak"],"toxic":"Alkaloit içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"tree","center":"#2E5A34"}},
 {"id":"kartopu","name":"Kartopu","latin":"Viburnum opulus","aliases":["kartopu","viburnum","gilaburu","kartopu çalısı"],"kind":"Çalı","blurb":"Baharda kar topu gibi beyaz çiçek kümeleri; yabani türü gilaburu sonbaharda kırmızı meyve verir.","colors":[{"n":"Beyaz","hex":"#F5F4EE","m":"saflık ve iyi niyet"},{"n":"Yeşil beyaz","hex":"#DDE8C2","m":"tazelik"},{"n":"Kırmızı meyve","hex":"#C02A2E","m":"bereket"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli, nemli toprak","temp":"−25–28 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Çiçekten sonra budamak","Nemli bahçe köşesi","Kesme dalları vazoya"],"bad":["Kuraklık","Yaprak biti (baharda kontrol)","Sonbaharda budamak (çiçek kaybı)"],"toxic":"Çiğ meyveleri kedi ve köpeklerde hafif kusma ve ishal yapabilir.","shape":{"t":"hydrangea","center":"#F5F4EE"}},
 {"id":"atesdikeni","name":"Ateş dikeni","latin":"Pyracantha coccinea","aliases":["ateş dikeni","pyracantha","ateşdikeni","firethorn"],"kind":"Çalı / çit","blurb":"Baharda beyaz çiçek, sonbaharda kırmızı ya da turuncu meyve kümeleriyle kaplanan dikenli, kuşların sevdiği çit çalısı.","colors":[{"n":"Kırmızı meyve","hex":"#D0302A","m":"koruma"},{"n":"Turuncu meyve","hex":"#E87A2A","m":"sıcaklık"},{"n":"Beyaz çiçek","hex":"#F5F3EC","m":"saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Genç bitkiyi düzenli, sonra kurakta"],"soil":"Her toprak","temp":"−15–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Koruyucu çit","Duvara yaslayıp şekil vermek","Meyveleri kışın kuşlara bırakmak"],"bad":["Dikenlere çıplak elle dokunmak","Islak toprak","Ağır gölge (meyve azalır)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#D0302A"}},
 {"id":"kurtbagri","name":"Kurtbağrı","latin":"Ligustrum vulgare","aliases":["kurtbağrı","ligustrum","privet","çit kurtbağrı"],"kind":"Çalı / çit","blurb":"Hızlı büyüyen, sık budamaya dayanan, haziranda kokulu beyaz çiçek salkımları açan klasik çit çalısı.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"koruma"},{"n":"Beyaz çiçek","hex":"#F5F3EC","m":"sadelik"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Genç bitkiyi düzenli"],"soil":"Her toprak","temp":"−20–35 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Yılda 2–3 kez çit budaması","Sık dikim (hızla kapanır)","Kentsel bahçe"],"bad":["Siyah meyvelerin çocuk eline geçmesi","Kuruyan genç bitki","Budanmamış bırakmak"],"toxic":"Yaprak ve meyveleri kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"lavender","center":"#F5F3EC"}},
 {"id":"ihlamur","name":"Ihlamur","latin":"Tilia","aliases":["ıhlamur","ihlamur","tilia","linden"],"kind":"Ağaç","blurb":"Haziranda açan bal kokulu sarımsı çiçekleriyle sokakları kokutan, çiçekleri kurutulup çay yapılan gölge ağacı.","colors":[{"n":"Sarı","hex":"#E8D66A","m":"sevgi ve dostluk"},{"n":"Yeşil","hex":"#5E9A44","m":"koruma"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Genç ağacı düzenli"],"soil":"Derin, verimli toprak","temp":"−25–32 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Geniş bahçe ve sokak","Çiçekleri tam açınca toplayıp gölgede kurutmak","Kışın kuru dalları almak"],"bad":["Dar alan","Kuruyan genç ağaç","Araç park yeri altı (yaprak biti salgısı)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#E8D66A"}},
 {"id":"kanaryahurmasi","name":"Kanarya hurması","latin":"Phoenix canariensis","aliases":["kanarya hurması","phoenix canariensis","palmiye","süs hurması"],"kind":"Palmiye","blurb":"Kalın gövdesi ve tepesindeki kemerli dev yapraklarıyla Akdeniz sahil kentlerinin simgesi olan palmiye.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"zafer"},{"n":"Turuncu meyve","hex":"#E8862A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç bitkiyi düzenli; yerleşince kurakta"],"soil":"İyi drene olan her toprak","temp":"−7–40 °C","humidity":"Düşük","feed":"Yazın palmiye gübresi"},"good":["Güneşli, geniş bahçe","Kuruyan alt yaprakları kesmek","Kırmızı palmiye böceğine karşı kontrol"],"bad":["Yaprak diplerindeki dikenlere dokunmak","Sert don","Dar alan"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#3E7A3A"}},
 {"id":"okaliptus","name":"Okaliptüs","latin":"Eucalyptus globulus","aliases":["okaliptüs","okaliptus","eucalyptus","sıtma ağacı"],"kind":"Ağaç","blurb":"Mavi gri yuvarlak gençlik yapraklarıyla buketlere de giren, ferah kokulu, çok hızlı büyüyen ağaç.","colors":[{"n":"Mavi gri","hex":"#8FA8A8","m":"şifa ve koruma"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç bitkiyi düzenli"],"soil":"İyi drene olan toprak","temp":"−5–38 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Saksıda yuvarlak gençlik yaprağı için sık budama","Kurutup buket","Geniş bahçe"],"bad":["Binaya yakın dikim (hızlı büyür)","Sert don","Su tutan toprak"],"toxic":"Uçucu yağı kedi ve köpeklerde salya, kusma, ishal ve halsizlik yapar.","shape":{"t":"tree","center":"#8FA8A8"}},
 {"id":"protea","name":"Protea","latin":"Protea cynaroides","aliases":["protea","kral protea","şeker çalısı"],"kind":"Çalı / kesme çiçek","blurb":"Enginar gibi iri, taçlı çiçek başlarıyla buketlerin en gösterişli, kuruyunca da güzel kalan Güney Afrika çiçeği.","colors":[{"n":"Pembe","hex":"#E8909E","m":"cesaret ve değişim"},{"n":"Krem","hex":"#F0E4C8","m":"zarafet"},{"n":"Kırmızı","hex":"#B8303E","m":"güç"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kurudukça"],"soil":"Asitli, kumlu, fosfordan fakir toprak","temp":"5–30 °C","humidity":"Düşük","feed":"Fosforsuz gübre ya da hiç"},"good":["Kesme çiçeği az suyla vazoda tutmak","Kurutup kalıcı buket","Havadar, güneşli yer"],"bad":["Fosforlu gübre (köklere zarar verir)","Islak toprak","Kireçli toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"peony","center":"#E8909E"}},
 {"id":"mandevilla","name":"Mandevilla","latin":"Mandevilla","aliases":["mandevilla","dipladenya","dipladenia","şili yasemini"],"kind":"Sarılıcı / balkon","blurb":"Parlak yaprakları ve huni biçimli pembe, kırmızı ya da beyaz çiçekleriyle sıcak balkonların yaz tırmanıcısı.","colors":[{"n":"Pembe","hex":"#EE7AA6","m":"neşe"},{"n":"Kırmızı","hex":"#C9283A","m":"tutku"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"}],"care":{"light":[3,"Bol ışık; sabah güneşi"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"15–32 °C","humidity":"Orta","feed":"Yazın haftada bir"},"good":["Çubuk ya da çember","Güneşli, sıcak balkon","Kışı aydınlık içeride geçirmek"],"bad":["Soğuk (10 °C altı)","Islak toprak","Süt özsuyuna dokunmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#EE7AA6"}},
 {"id":"badem","name":"Badem","latin":"Prunus dulcis","aliases":["badem","badem ağacı","almond","prunus dulcis"],"kind":"Meyve ağacı","blurb":"Kış sonunda, yapraklardan önce beyaz pembe çiçeklerle kaplanan; baharı ilk haber veren meyve ağacı.","colors":[{"n":"Beyaz pembe","hex":"#F6DDE2","m":"umut ve yeniden doğuş"},{"n":"Yeşil","hex":"#6A9A44","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç ağacı düzenli; sonra kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−10–38 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Güneşli, kuru yamaç","Kışın budama","Tozlaşma için iki farklı çeşit"],"bad":["Geç don (çiçekleri yakar)","Su tutan toprak","Acı bademi yemek"],"toxic":"Yaprak, çekirdek ve acı badem siyanür bileşikleri içerir; kedi ve köpeklerde kusma ve nefes güçlüğü yapabilir.","shape":{"t":"rose","center":"#F6DDE2"}},
 {"id":"japonkirazi","name":"Japon kirazı","latin":"Prunus serrulata","aliases":["Japon kirazı","sakura","süs kirazı","prunus serrulata"],"kind":"Süs ağacı","blurb":"Baharda katmerli pembe çiçek bulutuna dönüşen, Japonya'da sakura olarak kutlanan süs ağacı.","colors":[{"n":"Pembe","hex":"#F3B4C6","m":"geçicilik ve yeniden doğuş"},{"n":"Beyaz","hex":"#F7F2F2","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli"],"soil":"İyi drene olan, verimli toprak","temp":"−20–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Yaz sonunda hafif budama","Malç","Bahçede tek başına dikmek (gösteri)"],"bad":["Kışın budamak (zamk akıntısı)","Islak toprak","Kök çevresini ezmek"],"toxic":"Yaprak, dal ve çekirdekleri siyanür bileşikleri içerir; kedi ve köpeklerde kusma ve nefes güçlüğü yapabilir.","shape":{"t":"rose","center":"#F3B4C6"}},
 {"id":"kumzambagi","name":"Kum zambağı","latin":"Pancratium maritimum","aliases":["kum zambağı","pancratium","deniz zambağı","kum nergisi"],"kind":"Soğanlı / kıyı","blurb":"Ağustosta kumsallarda açan, gece kokusu yayan beyaz zarif çiçekler; Türkiye kıyılarında koruma altındadır.","colors":[{"n":"Beyaz","hex":"#F7F6F0","m":"saflık ve dayanıklılık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Çok az; yazın hiç"],"soil":"Saf kum ya da kumlu toprak","temp":"5–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Yalnızca üretilmiş soğan almak","Kumlu, güneşli kıyı bahçesi","Soğanı derin dikmek"],"bad":["Doğadan sökmek (yasak ve koruma altında)","Kumsalda çiçeği koparmak","Islak toprak"],"toxic":"Soğanı alkaloit içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"lily","center":"#F2D25A"}},
 {"id":"lotus","name":"Lotus","latin":"Nelumbo nucifera","aliases":["lotus","nilüfer lotus","nelumbo","kutsal lotus"],"kind":"Su bitkisi","blurb":"Suyun üstüne yükselen dev yuvarlak yaprakları ve tabak büyüklüğünde pembe çiçekleriyle Asya'nın kutsal çiçeği.","colors":[{"n":"Pembe","hex":"#EE8FB0","m":"arınma ve aydınlanma"},{"n":"Beyaz","hex":"#F7F5EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Suyun içinde yaşar"],"soil":"Killi, ağır toprak dolu geniş kap","temp":"20–35 °C","humidity":"Yüksek","feed":"Yazın gübre tableti"},"good":["Geniş, güneşli havuz ya da büyük kap","Rizomu sıcakta dikmek","Kışın donmayacak derinlik"],"bad":["Soğuk su","Gölge","Akıntılı su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"peony","center":"#F2D35A"}},
 {"id":"tuja","name":"Tuja","latin":"Thuja occidentalis","aliases":["tuja","thuja","mazı","hayat ağacı"],"kind":"İğne yapraklı / çit","blurb":"Pul gibi yapraklı sık dallarıyla dar ve uzun çitler oluşturan her dem yeşil ağaççık.","colors":[{"n":"Yeşil","hex":"#3E7A44","m":"sonsuz dostluk"},{"n":"Altın yeşil","hex":"#C2C24A","m":"canlılık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Genç bitkiyi düzenli; kurutma"],"soil":"Nemli, iyi drene olan toprak","temp":"−30–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Sıralı çit","Baharda hafif budama","Malç"],"bad":["Yaşlı odun kısmına kadar budamak (yeniden sürmez)","Kuraklık","Köpek idrarı (dipten sararır)"],"toxic":"Uçucu yağları kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#3E7A44"}},
 {"id":"alstromerya","name":"Alstromerya","latin":"Alstroemeria","aliases":["alstromerya","alströmerya","inka zambağı","peru zambağı"],"kind":"Kesme çiçek / bahçe","blurb":"Benekli taç yapraklı, zambağa benzeyen çiçekleri vazoda iki haftayı aşan, buketlerin en dayanıklı çiçeklerinden.","colors":[{"n":"Pembe","hex":"#EE8FB0","m":"dostluk"},{"n":"Turuncu","hex":"#EE8A3A","m":"coşku"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Beyaz","hex":"#F6F3EC","m":"saflık"},{"n":"Mor","hex":"#8A5AB0","m":"bağlılık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"5–25 °C","humidity":"Orta","feed":"Çiçeklenirken 2 haftada bir potasyumlu"},"good":["Çiçek saplarını kesmek yerine dipten çekip koparmak","Buket: suyu iki günde bir tazelemek","Serin, aydınlık balkon"],"bad":["Kızgın yaz öğlesi","Islak, ağır toprak","Sık yer değiştirmek"],"toxic":"Tulipalin içerir; yenirse kedi ve köpeklerde hafif mide bulantısı yapabilir. Özsuyu bazı kişilerde ciltte alerji yapar.","shape":{"t":"lily","center":"#F2C93A"}},
 {"id":"astilbe","name":"Astilbe","latin":"Astilbe","aliases":["astilbe","sahte keçi sakalı","tüy çiçeği"],"kind":"Çok yıllık / gölge bahçesi","blurb":"Gölgede, eğreltimsi yaprakların üstünde tüy gibi kabarık pembe, kırmızı ve beyaz başaklar.","colors":[{"n":"Pembe","hex":"#EE95B8","m":"sabır"},{"n":"Kırmızı","hex":"#B83048","m":"tutku"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[1,"Gölge ya da yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Humuslu, nem tutan toprak","temp":"−25–28 °C","humidity":"Yüksek","feed":"Baharda kompost"},"good":["Nemli gölge köşe","Kuru başakları kışa bırakmak (süs olur)","3–4 yılda bir bölmek"],"bad":["Kuraklık","Kızgın güneş","Kumlu, kuru toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#EE95B8"}},
 {"id":"sumbulteber","name":"Sümbülteber","latin":"Polianthes tuberosa","aliases":["sümbülteber","tuberoz","tuberose","polianthes"],"kind":"Yumrulu / kesme çiçek","blurb":"Akşamları ağır ve tatlı kokusuyla bütün odayı dolduran, parfümlerin ünlü beyaz çiçeği.","colors":[{"n":"Beyaz","hex":"#F7F5EE","m":"tehlikeli zevk ve tutku"},{"n":"Pembe uçlu","hex":"#F0C8D2","m":"incelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Büyürken düzenli"],"soil":"Verimli, kumlu toprak","temp":"18–32 °C","humidity":"Orta","feed":"Yazın 2 haftada bir"},"good":["Yumruları don bitince dikmek","Pencere ya da oturma yeri yanı (akşam kokusu)","Kesme sapı vazoya"],"bad":["Soğuk toprak","Islak yumru","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#F2E7B0"}},
 {"id":"ebegumeci","name":"Ebegümeci","latin":"Malva sylvestris","aliases":["ebegümeci","ebegömeci","malva","mallow"],"kind":"Çok yıllık / şifalı","blurb":"Pembe mor, koyu çizgili çiçekleri ve yenilebilen yapraklarıyla köy yollarının ve bahçe kenarlarının çiçeği.","colors":[{"n":"Pembe mor","hex":"#B868A8","m":"yumuşaklık"},{"n":"Koyu mor çizgi","hex":"#6A2A6A","m":"hatıra"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Sıradan bahçe toprağı","temp":"10–30 °C","humidity":"Orta","feed":"2 haftada bir sıvı gübre"},"good":["Kendi tohumunu dökmesine izin vermek","Yaprak ve çiçeği taze toplamak","Yaz ortasında kesip yenilemek"],"bad":["Yapraklara akşam su (pas hastalığı)","Ağır gölge","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#6A2A6A"}},
 {"id":"peygambercicegi","name":"Peygamber çiçeği","latin":"Centaurea cyanus","aliases":["peygamber çiçeği","mavi kantaron","cornflower","centaurea"],"kind":"Tek yıllık kır çiçeği","blurb":"Saçaklı, parlak mavi çiçekleriyle buğday tarlalarının eski arkadaşı; kesme çiçek olarak da sevilir.","colors":[{"n":"Mavi","hex":"#3B6FD8","m":"umut ve bağlılık"},{"n":"Pembe","hex":"#EE95B8","m":"sevgi"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"},{"n":"Bordo","hex":"#6A2040","m":"derinlik"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Fakir ya da orta, iyi drene olan toprak","temp":"5–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Tohumu sonbaharda ya da erken baharda doğrudan ekmek","Kesme çiçek","Kır çiçeği karışımı"],"bad":["Fazla gübre (devrilir)","Islak toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"carnation","center":"#3B6FD8"}},
 {"id":"sarikantaron","name":"Sarı kantaron","latin":"Hypericum perforatum","aliases":["sarı kantaron","binbirdelik otu","kantaron","st john's wort"],"kind":"Çok yıllık / şifalı","blurb":"Yaprakları ışığa tutulunca delik delik görünen, haziranda parlak sarı yıldız çiçekler açan şifalı bitki.","colors":[{"n":"Sarı","hex":"#F2C21E","m":"umut ve koruma"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Fakir, kuru, iyi drene olan toprak","temp":"−20–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kuru, güneşli yamaç","Çiçek açarken tepeleri toplayıp kurutmak","Yayılmasını sınırlamak"],"bad":["Islak toprak","Hayvanların otladığı alan","Gölge"],"toxic":"Hiperisin içerir; yiyen hayvanlarda güneşe karşı aşırı duyarlılık ve cilt yanıkları yapar.","shape":{"t":"daisy","center":"#E0A01E"}},
 {"id":"nemesya","name":"Nemesya","latin":"Nemesia","aliases":["nemesya","nemesia","cüce aslanağzı"],"kind":"Tek yıllık / balkon","blurb":"Küçük aslanağzına benzeyen, iki dudaklı renkli çiçekleriyle serin bahar ve sonbaharda coşan balkon çiçeği.","colors":[{"n":"Mor","hex":"#7A5AC0","m":"zarafet"},{"n":"Pembe","hex":"#EE95B8","m":"neşe"},{"n":"Sarı","hex":"#F2CF4A","m":"dostluk"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"}],"care":{"light":[3,"Güneş; sıcakta öğleden sonra gölge"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Verimli saksı toprağı","temp":"8–24 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Serin mevsim balkonu","Çiçek bitince yarıya kadar kesmek","Askılı saksı kenarı"],"bad":["Yaz sıcağı","Kuruyan toprak","Islak, ağır toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2CF4A"}},
 {"id":"diasya","name":"Diasya","latin":"Diascia","aliases":["diasya","diascia","ikiz mahmuz"],"kind":"Tek yıllık / balkon","blurb":"Arkasında iki küçük mahmuzu olan pembe, mercan ve somon renkli çiçeklerle kaplanan yayılıcı balkon bitkisi.","colors":[{"n":"Pembe","hex":"#EE8FA8","m":"incelik"},{"n":"Mercan","hex":"#EE7A68","m":"sıcaklık"},{"n":"Beyaz","hex":"#F6F3EE","m":"saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Hafif, iyi drene olan toprak","temp":"8–26 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Çiçek dalları bitince kısaltmak","Askılı saksı","Serin balkon"],"bad":["Kızgın öğle güneşi","Islak toprak","Fazla gübre"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#EE7A68"}},
 {"id":"afrikapapatyasi","name":"Afrika papatyası","latin":"Osteospermum","aliases":["Afrika papatyası","osteospermum","dimorfoteka","cape daisy"],"kind":"Çok yıllık / balkon","blurb":"Ortası lacivert, taç yaprakları mor, beyaz ya da turuncu papatyalar; güneşte açıp akşam kapanır.","colors":[{"n":"Mor","hex":"#9A5AB8","m":"gizem"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"},{"n":"Turuncu","hex":"#EE8A3A","m":"coşku"},{"n":"Sarı","hex":"#F2CF3A","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak üstten kuruyunca"],"soil":"Kumlu, iyi drene olan toprak","temp":"5–28 °C","humidity":"Düşük","feed":"Ayda bir"},"good":["Güneşli balkon","Solanları koparmak","Yaz ortasında hafif kesim"],"bad":["Gölge (çiçekler açmaz)","Fazla su","Ağır toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#2A2A5A"}},
 {"id":"bidens","name":"Bidens","latin":"Bidens ferulifolia","aliases":["bidens","altın yıldız","altın kurdele"],"kind":"Tek yıllık / sarkan","blurb":"İnce dallarda yüzlerce küçük sarı yıldız; balkon saksılarından taşan, kuraklığa dayanıklı çiçek.","colors":[{"n":"Sarı","hex":"#F2C21E","m":"neşe ve enerji"},{"n":"Turuncu","hex":"#EE8A2A","m":"sıcaklık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan saksı toprağı","temp":"10–30 °C","humidity":"Düşük","feed":"2 haftada bir"},"good":["Askılı saksı","Uzayan dalları kısaltmak","Diğer çiçeklerle karışık saksı"],"bad":["Gölge","Islak toprak","Don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#C2861E"}},
 {"id":"skabiyoza","name":"Uyuz otu","latin":"Scabiosa","aliases":["uyuz otu","uyuzotu","skabiyoza","scabiosa","iğne yastığı çiçeği"],"kind":"Çok yıllık / bahçe","blurb":"İğne yastığını andıran, ince saplar ucunda lavanta, mor ve bordo çiçek başları; kelebeklerin gözdesi.","colors":[{"n":"Lavanta","hex":"#A89AD6","m":"dinginlik"},{"n":"Bordo","hex":"#6A1F3A","m":"derinlik"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Kireçli, iyi drene olan toprak","temp":"−15–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Solan çiçekleri kesmek (yaz boyu açar)","Kesme çiçek","Kelebek bahçesi"],"bad":["Islak, ağır toprak","Gölge","Asitli toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#A89AD6"}},
 {"id":"kediotu","name":"Kediotu","latin":"Valeriana officinalis","aliases":["kediotu","kedi otu","valerian","valeriana"],"kind":"Çok yıllık / şifalı","blurb":"Uzun saplar üstünde açık pembe, tatlı kokulu çiçek şemsiyeleri; kökü uyku çaylarında kullanılır, kedileri kendine çeker.","colors":[{"n":"Açık pembe","hex":"#F2C8D6","m":"huzur"},{"n":"Beyaz","hex":"#F6F4EE","m":"sakinlik"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Nemli, verimli toprak","temp":"−25–28 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Nemli bahçe köşesi","Kökü sonbaharda ikinci yılda sökmek","Solan çiçekleri kesmek (her yeri kaplamasın)"],"bad":["Kuraklık","Kedilerin eşelediği açık saksı","Kendi tohumunu sınırsız dökmesi"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; kediler kokusundan hoşlanıp bitkiyi eşeleyebilir.","shape":{"t":"hydrangea","center":"#F2C8D6"}},
 {"id":"kisyasemini","name":"Kış yasemini","latin":"Jasminum nudiflorum","aliases":["kış yasemini","kış yasemin","winter jasmine"],"kind":"Sarkan çalı","blurb":"Yapraksız yeşil dallarında ocak–şubatta açan parlak sarı çiçekler; duvarlardan sarkan kış neşesi.","colors":[{"n":"Sarı","hex":"#F2C93A","m":"umut ve sabır"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Kurakta sula"],"soil":"Her toprak","temp":"−15–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Duvar üstünden sarkıtmak","Çiçekten hemen sonra budamak","Yamaç örtüsü"],"bad":["Sonbaharda budamak (çiçek kaybı)","Islak toprak","Ağır gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2C93A"}},
 {"id":"plumbago","name":"Mavi yasemin","latin":"Plumbago auriculata","aliases":["mavi yasemin","plumbago","plumbago auriculata","gök yasemini"],"kind":"Çalı / balkon","blurb":"Yaz boyu açan açık gök mavisi çiçek kümeleriyle balkonlara serinlik katan, yarı sarılıcı çalı.","colors":[{"n":"Açık mavi","hex":"#8FB4E8","m":"huzur"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"10–30 °C","humidity":"Orta","feed":"2 haftada bir sıvı gübre"},"good":["Kafes ya da çite yönlendirmek","Baharda sert budama","Kışı serin, aydınlık yerde geçirmek"],"bad":["Don","Islak toprak","Gölge"],"toxic":"Plumbagin içerir; yenirse kedi ve köpeklerde mide tahrişi, özsuyu ciltte kızarıklık yapabilir.","shape":{"t":"hydrangea","center":"#8FB4E8"}},
 {"id":"plumeria","name":"Frangipani","latin":"Plumeria rubra","aliases":["frangipani","plumeria","Hawaii çiçeği","pagoda ağacı"],"kind":"Tropik ağaççık","blurb":"Kalın dallar ucunda açan, merkezi sarı, kokulu yıldız çiçekleriyle Hawaii çelenklerinin çiçeği.","colors":[{"n":"Beyaz sarı","hex":"#F6F0D6","m":"yeni başlangıç"},{"n":"Pembe","hex":"#F0A0BE","m":"zarafet"},{"n":"Kırmızı","hex":"#C9303E","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Yazın toprak kurudukça; kışın hiç"],"soil":"Kumlu, çok iyi drene olan toprak","temp":"15–35 °C","humidity":"Orta","feed":"Yazın 2 haftada bir fosforlu"},"good":["Çelikleri kurutup kumda köklendirmek","Yazı sıcak balkonda geçirmek","Kışın yaprak dökünce kuru tutmak"],"bad":["Soğuk (10 °C altı)","Kışın sulamak (çürür)","Süt özsuyuna dokunmak"],"toxic":"Süt özsuyu kedi ve köpeklerde ağız ve mide tahrişi yapabilir.","shape":{"t":"daisy","center":"#F2D25A"}},
 {"id":"dendrobium","name":"Dendrobium","latin":"Dendrobium nobile","aliases":["dendrobium","bambu orkidesi","kamış orkide"],"kind":"Orkide","blurb":"Kamış gibi gövdeler boyunca dizilen mor, beyaz ve pembe çiçeklerle bahar sonunda bolca açan orkide.","colors":[{"n":"Mor","hex":"#9A4AA0","m":"hayranlık"},{"n":"Beyaz","hex":"#F6F2F0","m":"saflık"},{"n":"Pembe","hex":"#EEA0C0","m":"zarafet"}],"care":{"light":[2,"Bol, dolaylı ışık; sabah güneşi"],"water":[2,"Kabuk kurumaya yakınken; suya batırıp süzdür"],"soil":"Orkide kabuğu","temp":"15–28 °C","humidity":"Yüksek","feed":"Büyürken 2 haftada bir orkide gübresi"},"good":["Sonbaharda serin ve kuru dinlendirmek (çiçek bağlar)","Gövdeleri kesmemek (yeniden açar)","Yazı yarı gölgede dışarıda"],"bad":["Kışın sıcak ve ıslak tutmak","Karanlık","Büyük saksı"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#F2D04A"}},
 {"id":"onsidyum","name":"Onsidyum","latin":"Oncidium","aliases":["onsidyum","oncidium","dans eden kız orkidesi","dansçı orkide"],"kind":"Orkide","blurb":"Uzun saplarda dans eden küçük figürlere benzeyen yüzlerce sarı kahve çiçek; bazıları çikolata kokar.","colors":[{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Kahve benekli","hex":"#8A5A2A","m":"sıcaklık"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Kabuk kurumaya yakınken; suya batırıp süzdür"],"soil":"Orkide kabuğu","temp":"15–28 °C","humidity":"Yüksek","feed":"Büyürken 2 haftada bir orkide gübresi"},"good":["Aydınlık pencere","Nemli çakıl tabağı","Çiçek sapını destekle"],"bad":["Kurak hava","Karanlık","Kabuk tamamen kuruyana kadar beklemek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#8A5A2A"}},
 {"id":"terlikorkide","name":"Terlik orkide","latin":"Paphiopedilum","aliases":["terlik orkide","paphiopedilum","venüs terliği","pafiyo"],"kind":"Orkide","blurb":"Kese biçimli dudağı terliğe benzeyen, benekli yapraklı, az ışıkta da açan ilginç orkide.","colors":[{"n":"Yeşil kahve","hex":"#7A7A3A","m":"sabır"},{"n":"Bordo","hex":"#6A2A3A","m":"derinlik"},{"n":"Beyaz","hex":"#F2F0E6","m":"saflık"}],"care":{"light":[1,"Orta, dolaylı ışık"],"water":[2,"Toprağı hafif nemli tut; kurutma"],"soil":"İnce orkide kabuğu ve yosun","temp":"15–26 °C","humidity":"Yüksek","feed":"Ayda bir yarım doz"},"good":["Doğu ya da kuzey penceresi","Yapraklar arasına su kaçırmamak","Kökler dolunca saksı değişimi"],"bad":["Doğrudan güneş","Yaprak dibinde bekleyen su","Tamamen kuruyan kabuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#7A7A3A"}},
 {"id":"vanda","name":"Vanda orkide","latin":"Vanda","aliases":["vanda","vanda orkide","mavi orkide"],"kind":"Orkide","blurb":"Kökleri havada sallanan, mavi mor damarlı iri çiçekleriyle sıcak ve nemli ortam seven gösterişli orkide.","colors":[{"n":"Mavi mor","hex":"#6A5AC0","m":"nadirlik ve hayranlık"},{"n":"Pembe","hex":"#E06AA8","m":"zarafet"}],"care":{"light":[3,"Çok parlak ışık; sabah güneşi"],"water":[3,"Kökleri her gün ya da günaşırı ıslat"],"soil":"Saksısız ya da tahta sepet","temp":"18–32 °C","humidity":"Yüksek","feed":"Haftada bir çok seyreltik"},"good":["Kökleri cam vazoda ya da askıda tutmak","Her sabah ıslatmak","Sıcak, nemli banyo ya da sera"],"bad":["Kuru hava","Karanlık","Soğuk (15 °C altı)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#6A5AC0"}},
 {"id":"kokulumenekse","name":"Kokulu menekşe","latin":"Viola odorata","aliases":["kokulu menekşe","menekşe","viola odorata","sweet violet"],"kind":"Çok yıllık / bahçe","blurb":"Şubat–nisanda ağaç diplerinde açan, minicik ama güçlü kokulu mor menekşe; şekerlemesi ve şurubu yapılır.","colors":[{"n":"Mor","hex":"#5A3A9A","m":"alçakgönüllülük ve sadakat"},{"n":"Beyaz","hex":"#F5F3EE","m":"masumiyet"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Humuslu, nemli toprak","temp":"−20–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Ağaç altı ve gölge kenarı","Kol sürgünleriyle çoğaltmak","Çiçeklerini tatlı süslemek için toplamak"],"bad":["Kızgın güneş","Kuraklık","Afrika menekşesiyle karıştırmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"cancicegi","name":"Çan çiçeği","latin":"Campanula","aliases":["çan çiçeği","kampanula","campanula","bellflower"],"kind":"Çok yıllık / saksı","blurb":"Mavi, mor ya da beyaz minik çanlarla kaplanan; saksıda, duvar aralarında ve kaya bahçelerinde açan çiçek.","colors":[{"n":"Mavi","hex":"#6A8AD8","m":"minnettarlık"},{"n":"Mor","hex":"#7A5AB8","m":"sadakat"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan toprak","temp":"0–25 °C","humidity":"Orta","feed":"Çiçeklenirken 2 haftada bir"},"good":["Solan çiçekleri temizlemek","Serin, aydınlık pencere","Kaya bahçesi ve duvar aralığı"],"bad":["Sıcak oda","Islak toprak","Kızgın öğle güneşi"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#6A8AD8"}},
 {"id":"horozibigi","name":"Horoz ibiği","latin":"Celosia argentea","aliases":["horoz ibiği","selosya","celosia","yün çiçeği"],"kind":"Tek yıllık / balkon","blurb":"Alev gibi tüylü başaklar ya da horoz ibiğine benzeyen kadife kıvrımlar; parlak renkleri kurutunca da kalır.","colors":[{"n":"Kırmızı","hex":"#C8283A","m":"cesaret"},{"n":"Turuncu","hex":"#EE7A22","m":"coşku"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Pembe","hex":"#E85A9A","m":"sevgi"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"18–32 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Sıcak, güneşli balkon","Kurutmak için tam açınca kesmek","Toplu dikim"],"bad":["Soğuk","Islak toprak","Fideyi kökünü bozarak dikmek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#C8283A"}},
 {"id":"gomfrena","name":"Gomfrena","latin":"Gomphrena globosa","aliases":["gomfrena","gomphrena","yaz yoncası","küre amarant"],"kind":"Tek yıllık / kuru çiçek","blurb":"Yonca başına benzeyen kâğıt gibi küçük top çiçekler; yaz boyu açar, kuruyunca rengini korur.","colors":[{"n":"Mor","hex":"#9A2A8A","m":"ölümsüz sevgi"},{"n":"Pembe","hex":"#EE8AB8","m":"neşe"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"},{"n":"Kırmızı","hex":"#C9303A","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Kumlu, iyi drene olan toprak","temp":"15–35 °C","humidity":"Düşük","feed":"Ayda bir"},"good":["Sıcak, kurak balkon","Kurutup kalıcı buket","Kenar dikimi"],"bad":["Gölge","Islak toprak","Don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#9A2A8A"}},
 {"id":"rozetcicegi","name":"Rozet çiçeği","latin":"Catharanthus roseus","aliases":["rozet çiçeği","cezayir menekşesi","vinka","catharanthus","madagaskar cezayir menekşesi"],"kind":"Tek yıllık / balkon","blurb":"Parlak yapraklar üzerinde pembe ve beyaz yıldız çiçekler; sıcağa ve kuraklığa dayanıklı yaz çiçeği.","colors":[{"n":"Pembe","hex":"#EE7AA8","m":"dostluk"},{"n":"Beyaz","hex":"#F6F3EE","m":"saflık"},{"n":"Kırmızı gözlü","hex":"#C8304A","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kurudukça"],"soil":"İyi drene olan toprak","temp":"18–35 °C","humidity":"Orta","feed":"Ayda bir"},"good":["Sıcak, güneşli balkon","Kendi kendine temizlenir; solanları koparmaya gerek yok","Fideyi sıcak havada dikmek"],"bad":["Soğuk ve ıslak toprak","Gölge","Evcil hayvan ve çocuğun ulaşabileceği yer"],"toxic":"Vinka alkaloitleri içerir; kedi ve köpeklerde kusma, ishal, düşük tansiyon ve titreme yapabilir.","shape":{"t":"violet","center":"#C8304A"}},
 {"id":"vapurdumani","name":"Vapur dumanı","latin":"Ageratum houstonianum","aliases":["vapur dumanı","ageratum","yalancı ebegümeci","floss flower"],"kind":"Tek yıllık / balkon","blurb":"Ponpon gibi yumuşak lavanta mavisi çiçek kümeleriyle kenarları ve balkon saksılarını kaplayan alçak çiçek.","colors":[{"n":"Lavanta mavisi","hex":"#8A90D8","m":"huzur"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"},{"n":"Pembe","hex":"#E8A0C0","m":"incelik"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Verimli toprak","temp":"12–30 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Kenar dikimi","Solan kümeleri kesmek","Kelebek bahçesi"],"bad":["Kuruyan toprak","Don","Kızgın, kuru balkon"],"toxic":"Pirolizidin alkaloitleri içerir; yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"hydrangea","center":"#8A90D8"}},
 {"id":"olmezcicek","name":"Ölmez çiçek","latin":"Xerochrysum bracteatum","aliases":["ölmez çiçek","saman çiçeği","helichrysum","strawflower"],"kind":"Tek yıllık / kuru çiçek","blurb":"Saman gibi hışırdayan parlak taç yaprakları kuruyunca da yıllarca rengini koruyan çiçek.","colors":[{"n":"Sarı","hex":"#F2C21E","m":"sonsuz hatıra"},{"n":"Turuncu","hex":"#EE7A2A","m":"sıcaklık"},{"n":"Kırmızı","hex":"#B8282E","m":"tutku"},{"n":"Pembe","hex":"#EE95B0","m":"sevgi"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta"],"soil":"Kumlu, fakir toprak","temp":"12–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Tomurcuk açmadan kesip baş aşağı kurutmak","Kurak balkon","Kuru buket"],"bad":["Islak toprak","Gölge","Fazla gübre"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#F2C21E"}},
 {"id":"sisliask","name":"Sisli aşk","latin":"Nigella damascena","aliases":["sisli aşk","nigella","çörek otu çiçeği","love-in-a-mist"],"kind":"Tek yıllık / bahçe","blurb":"Tüy gibi yeşil bir sis içinde açan açık mavi çiçekler; ardından balon gibi şişkin tohum kapsülleri.","colors":[{"n":"Açık mavi","hex":"#8AB0E0","m":"kafa karışıklığı ve zarif aşk"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"},{"n":"Pembe","hex":"#EEA8C8","m":"incelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan toprak","temp":"5–28 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu doğrudan yerine ekmek","Tohum kapsüllerini kurutup süslemek","Kendi kendine çoğalmasına izin vermek"],"bad":["Yer değiştirmek","Gölge","Mutfak çörek otuyla (Nigella sativa) karıştırmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#6A9A4A"}},
 {"id":"gaillardia","name":"Battaniye çiçeği","latin":"Gaillardia","aliases":["battaniye çiçeği","gaillardia","gayardiya"],"kind":"Çok yıllık / bahçe","blurb":"Kırmızı ortalı, sarı uçlu, Kızılderili battaniyesi desenli papatyalar; kurakta bile yaz boyu açar.","colors":[{"n":"Kırmızı sarı","hex":"#C8402A","m":"coşku ve sıcaklık"},{"n":"Sarı","hex":"#F2C21E","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Kumlu, fakir toprak","temp":"−20–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kurak, güneşli bahçe","Solanları kesmek","Kıyı bahçesi"],"bad":["Islak, ağır toprak","Fazla gübre","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"gerbera","center":"#6A2A1A"}},
 {"id":"koreopsis","name":"Koreopsis","latin":"Coreopsis","aliases":["koreopsis","coreopsis","kız gözü","tickseed"],"kind":"Çok yıllık / bahçe","blurb":"Altın sarısı papatyalarıyla yaz boyu açan, kuraklığa ve ihmale dayanıklı neşeli çiçek.","colors":[{"n":"Sarı","hex":"#F2C21E","m":"neşe"},{"n":"Bordo halkalı","hex":"#8A2A2A","m":"sıcaklık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta haftada bir"],"soil":"Sıradan, iyi drene olan toprak","temp":"−20–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Solanları kesmek","Toplu dikim","Kesme çiçek"],"bad":["Islak toprak","Gölge","Fazla gübre"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#C2861E"}},
 {"id":"civanpercemi","name":"Civanperçemi","latin":"Achillea millefolium","aliases":["civanperçemi","civanperçemi otu","achillea","yarrow","barsama"],"kind":"Çok yıllık / şifalı","blurb":"Tüy gibi ince yaprakları ve düz tabak gibi çiçek kümeleriyle kurak bahçelerin ve kır kenarlarının şifalı bitkisi.","colors":[{"n":"Beyaz","hex":"#F5F3EC","m":"iyileşme"},{"n":"Pembe","hex":"#EE95B8","m":"sevgi"},{"n":"Sarı","hex":"#F2CF3A","m":"neşe"},{"n":"Kırmızı","hex":"#C0303A","m":"cesaret"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Fakir, kuru toprak","temp":"−25–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kurak bahçe ve çayır","Kesip kurutmak","Kalabalıklaşınca bölmek"],"bad":["Islak toprak","Fazla gübre (yatar)","Gölge"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirli geçer; kusma, ishal ve fazla idrar yapabilir.","shape":{"t":"hydrangea","center":"#F5F3EC"}},
 {"id":"floks","name":"Floks","latin":"Phlox paniculata","aliases":["floks","phlox","alev çiçeği","yaz floksu"],"kind":"Çok yıllık / bahçe","blurb":"Yaz ortasında kubbe gibi iri, kokulu pembe, mor ve beyaz çiçek kümeleri açan eski bahçe çiçeği.","colors":[{"n":"Pembe","hex":"#EE8AB8","m":"uyum"},{"n":"Mor","hex":"#8A5AB8","m":"tutku"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Düzenli ve derin; dipten"],"soil":"Verimli, nemli toprak","temp":"−25–30 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Havadar dikim (külleme)","Solan kümeleri kesmek","3 yılda bir bölmek"],"bad":["Yapraklara su","Kuraklık","Sık dikim"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#EE8AB8"}},
 {"id":"liatris","name":"Liatris","latin":"Liatris spicata","aliases":["liatris","alev başağı","gay feather","horoz kuyruğu"],"kind":"Yumrulu / kesme çiçek","blurb":"Yukarıdan aşağı açan tüylü mor başaklar; kelebeklerin sevdiği, vazoda da uzun dayanan çiçek.","colors":[{"n":"Mor","hex":"#8A4AB0","m":"mutluluk"},{"n":"Beyaz","hex":"#F4F2EC","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan toprak","temp":"−25–32 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Yumruları baharda dikmek","Kesme çiçek","Kelebek bahçesi"],"bad":["Kışın ıslak toprak (yumru çürür)","Gölge","Ağır kil"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#8A4AB0"}},
 {"id":"mesalezambagi","name":"Meşale zambağı","latin":"Kniphofia","aliases":["meşale zambağı","kniphofia","fener zambağı","red hot poker"],"kind":"Çok yıllık / bahçe","blurb":"Uzun saplar ucunda alttan sarı, üstte turuncu kırmızı meşale gibi çiçek başakları; arıların ve kuşların gözdesi.","colors":[{"n":"Turuncu kırmızı","hex":"#E8582A","m":"tutku"},{"n":"Sarı","hex":"#F2CF3A","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Kurakta düzenli"],"soil":"Derin, iyi drene olan toprak","temp":"−15–32 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Güneşli, korunaklı köşe","Kışın yaprakları bağlayıp tepeyi korumak","Solan sapları dipten kesmek"],"bad":["Kışın ıslak toprak","Gölge","Sık yer değiştirmek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#E8582A"}},
 {"id":"krokosmia","name":"Krokosmia","latin":"Crocosmia","aliases":["krokosmia","crocosmia","montbretia","kıvılcım çiçeği"],"kind":"Soğanlı / bahçe","blurb":"Kılıç yaprakların arasından eğilen dallar boyunca dizilmiş ateş kırmızısı ve turuncu küçük huni çiçekler.","colors":[{"n":"Kırmızı","hex":"#D02A22","m":"ateşli tutku"},{"n":"Turuncu","hex":"#EE7A22","m":"coşku"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"}],"care":{"light":[3,"Tam güneş ya da yarı gölge"],"water":[2,"Büyürken düzenli"],"soil":"Verimli, iyi drene olan toprak","temp":"−10–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Toplu dikim","Kesme çiçek","Kalabalıklaşınca bölmek"],"bad":["Kışın ıslak soğan","Ağır gölge","Kuraklık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#D02A22"}},
 {"id":"alevzambagi","name":"Alev zambağı","latin":"Gloriosa superba","aliases":["alev zambağı","gloriosa","şan zambağı","flame lily"],"kind":"Yumrulu sarılıcı","blurb":"Geriye kıvrılan dalgalı taç yaprakları alev gibi kırmızı ve sarı, sülükleriyle tırmanan egzotik zambak.","colors":[{"n":"Kırmızı sarı","hex":"#D0302A","m":"şan ve tutku"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"}],"care":{"light":[3,"Bol ışık; sıcak"],"water":[2,"Büyürken düzenli; dinlenmede kuru"],"soil":"Verimli, kumlu toprak","temp":"18–32 °C","humidity":"Orta","feed":"Büyürken 2 haftada bir"},"good":["Tel ya da çubuk vermek","Yumruyu eldivenle tutmak","Kışın yumruyu kuru dinlendirmek"],"bad":["Çocuk ve evcil hayvanın ulaşabileceği yer","Soğuk","Yumruyu tatlı patatesle karıştırmak"],"toxic":"Çok zehirlidir: kolşisin içerir. Az miktarı bile kedi, köpek ve insanlarda ciddi organ hasarı ve ölüme yol açabilir.","shape":{"t":"lily","center":"#F2C93A"}},
 {"id":"akyildiz","name":"Akyıldız","latin":"Ornithogalum","aliases":["akyıldız","ornithogalum","Beytüllahim yıldızı","tükrük otu"],"kind":"Soğanlı çiçek","blurb":"Beyaz yıldız biçimli çiçek kümeleri; kesme çiçek olarak vazoda haftalarca açmaya devam eder.","colors":[{"n":"Beyaz","hex":"#F7F6F0","m":"saflık ve umut"},{"n":"Turuncu","hex":"#EE8A2A","m":"coşku"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Büyürken düzenli; yazın kuru"],"soil":"İyi drene olan toprak","temp":"−10–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Kesme çiçek","Toplu dikim","Yapraklar sararana kadar kesmemek"],"bad":["Evcil hayvanın ulaşabileceği saksı","Yazın ıslak toprak","Gölge"],"toxic":"Kalp glikozitleri içerir; kedi ve köpeklerde kusma, ishal ve kalp ritim bozukluğu yapabilir.","shape":{"t":"daisy","center":"#E8D24A"}},
 {"id":"maviyildiz","name":"Mavi yıldız","latin":"Scilla siberica","aliases":["mavi yıldız","scilla","orman sümbülü","Sibirya sümbülü"],"kind":"Soğanlı çiçek","blurb":"Kar kalkar kalkmaz ağaç diplerini gök mavisiyle kaplayan, başı eğik minik yıldız çiçekler.","colors":[{"n":"Mavi","hex":"#3F5FC8","m":"umut ve yenilenme"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Büyürken; yazın kuru"],"soil":"İyi drene olan her toprak","temp":"−30–22 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Çimen ve ağaç altına toplu dikim","Kendi kendine çoğalmaya bırakmak","Sonbaharda dikim"],"bad":["Yazın sulamak","Yaprakları erken kesmek","Çok derin dikim"],"toxic":"Soğanı yenirse kedi ve köpeklerde mide bulantısı, kusma ve ishal yapabilir.","shape":{"t":"violet","center":"#3F5FC8"}},
 {"id":"noelgulu","name":"Noel gülü","latin":"Helleborus niger","aliases":["Noel gülü","helleborus","çöpleme","karaca otu","kış gülü"],"kind":"Çok yıllık / kışın açan","blurb":"Kışın, kar altında bile açan beyaz ya da pembemsi çanak çiçekler; gölge bahçelerinin kış yıldızı.","colors":[{"n":"Beyaz","hex":"#F6F4EE","m":"huzur ve umut"},{"n":"Pembe","hex":"#E8B0C0","m":"şefkat"},{"n":"Bordo","hex":"#6A2A40","m":"derinlik"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Humuslu, kireçli, iyi drene olan toprak","temp":"−25–25 °C","humidity":"Orta","feed":"Sonbaharda kompost"},"good":["Ağaç altı","Çiçekten önce eski yaprakları kesmek","Eldivenle çalışmak"],"bad":["Sık yer değiştirmek","Kızgın yaz güneşi","Evcil hayvanın ulaşabileceği saksı"],"toxic":"Zehirlidir: kedi ve köpeklerde salya, kusma, ishal ve kalp ritim bozukluğu yapabilir.","shape":{"t":"daisy","center":"#E8D24A"}},
 {"id":"cadifindigi","name":"Cadı fındığı","latin":"Hamamelis","aliases":["cadı fındığı","hamamelis","witch hazel"],"kind":"Çalı / kışın açan","blurb":"Kışın yapraksız dallarında açan kurdele gibi ince, kokulu sarı ve turuncu çiçekler.","colors":[{"n":"Sarı","hex":"#F2C93A","m":"koruma ve şifa"},{"n":"Turuncu","hex":"#E8782A","m":"sıcaklık"},{"n":"Kırmızı","hex":"#B8402A","m":"tutku"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Toprağı nemli tut"],"soil":"Hafif asitli, humuslu toprak","temp":"−25–28 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Yol kenarı (kış kokusu)","Çiçekten sonra hafif budama","Malç"],"bad":["Kuraklık","Kireçli toprak","Kök sürgünlerini (aşı altı) bırakmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#E8782A"}},
 {"id":"funda","name":"Funda","latin":"Erica carnea","aliases":["funda","kış fundası","erika","süpürge çalısı","heather"],"kind":"Çalı / kışın açan","blurb":"İğne yapraklı alçak çalıları kıştan bahara kadar pembe, mor ve beyaz minik çanlarla kaplanır.","colors":[{"n":"Pembe","hex":"#E880B0","m":"koruma"},{"n":"Mor","hex":"#9A4A9A","m":"hayranlık"},{"n":"Beyaz","hex":"#F5F3EE","m":"şans"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Kumlu, humuslu toprak","temp":"−25–25 °C","humidity":"Orta","feed":"Baharda az"},"good":["Kaya bahçesi ve saksı","Çiçekten sonra hafifçe kırpmak","Kışlık balkon saksısı"],"bad":["Kuruyan toprak","Gölge","Yaşlı odundan sert budama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#E880B0"}},
 {"id":"fenercicegi","name":"Fener çiçeği","latin":"Abutilon","aliases":["fener çiçeği","abutilon","süs ebegümeci","çin feneri"],"kind":"Çalı / ev ve balkon","blurb":"Akçaağaç yapraklı dallarından sarkan kâğıt fener gibi çan çiçekler; içeride neredeyse bütün yıl açar.","colors":[{"n":"Turuncu","hex":"#EE7A2A","m":"sıcaklık"},{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Kırmızı","hex":"#C0283A","m":"tutku"},{"n":"Pembe","hex":"#EE95B0","m":"sevgi"}],"care":{"light":[3,"Bol ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli saksı toprağı","temp":"10–28 °C","humidity":"Orta","feed":"Baharda ve yazın 2 haftada bir"},"good":["Baharda budama","Yazı balkonda geçirmek","Aydınlık pencere"],"bad":["Soğuk cereyan","Kuruyan toprak","Beyaz sinek (yaprak altını kontrol)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#EE7A2A"}},
 {"id":"melekborusu","name":"Melek borusu","latin":"Brugmansia","aliases":["melek borusu","brugmansia","borazan çiçeği","angel's trumpet"],"kind":"Çalı / balkon","blurb":"Aşağı sarkan, bir karış uzunluğunda borazan çiçekleri akşamları güçlü koku yayar; çok güzel ama çok zehirli.","colors":[{"n":"Beyaz","hex":"#F6F4EC","m":"dikkat ve büyü"},{"n":"Şeftali","hex":"#F2B890","m":"sıcaklık"},{"n":"Sarı","hex":"#F2D25A","m":"neşe"},{"n":"Pembe","hex":"#EEA0B8","m":"zarafet"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[3,"Yazın bol; her gün kontrol"],"soil":"Verimli, iyi drene olan toprak","temp":"10–30 °C","humidity":"Orta","feed":"Yazın haftada bir"},"good":["Büyük saksı ve sıcak balkon","Kışı serin, aydınlık yerde az suyla geçirmek","Eldivenle budamak"],"bad":["Çocuk ve evcil hayvanın olduğu ev","Yatak odasında tutmak","Don"],"toxic":"Çok zehirlidir: skopolamin ve atropin içerir. Kedi, köpek ve insanlarda halüsinasyon, nöbet ve ölüme yol açabilir.","shape":{"t":"lily","center":"#F2B890"}},
 {"id":"madagaskaryasemini","name":"Madagaskar yasemini","latin":"Stephanotis floribunda","aliases":["Madagaskar yasemini","stephanotis","gelin yasemini","stefanotis"],"kind":"Sarılıcı / ev bitkisi","blurb":"Mumsu, beyaz yıldız çiçekleri gelin buketlerine giren, ağır ve tatlı kokulu tırmanıcı.","colors":[{"n":"Beyaz","hex":"#F7F6F0","m":"mutlu evlilik"},{"n":"Koyu yeşil","hex":"#2E5A34","m":"bağlılık"}],"care":{"light":[3,"Bol, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"15–28 °C","humidity":"Yüksek","feed":"Baharda ve yazın 2 haftada bir"},"good":["Çember ya da çubuğa sarmak","Tomurcuktayken yerini değiştirmemek","Kışın serin dinlendirmek"],"bad":["Tomurcuktayken saksı döndürmek","Soğuk cereyan","Kireçli su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2E7B0"}},
 {"id":"klivya","name":"Klivya","latin":"Clivia miniata","aliases":["klivya","clivia","kafir zambağı","kalvia"],"kind":"Ev bitkisi","blurb":"Koyu yeşil kayış yaprakların arasından kış sonunda yükselen turuncu çiçek kümeleri; yıllarca yaşayan ev bitkisi.","colors":[{"n":"Turuncu","hex":"#EE7A22","m":"asalet ve güç"},{"n":"Sarı","hex":"#F2CF4A","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan saksı toprağı","temp":"10–25 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Kasım–ocak arası serin ve kuru dinlendirmek (çiçek açtırır)","Saksıyı dar tutmak","Çiçek sapı 15 cm olunca ılık yere almak"],"bad":["Doğrudan güneş","Fazla su","Sık saksı değişimi"],"toxic":"Likorin içerir; kedi ve köpeklerde kusma, salya ve ishal yapar.","shape":{"t":"lily","center":"#F2CF4A"}},
 {"id":"sussogani","name":"Süs soğanı","latin":"Allium giganteum","aliases":["süs soğanı","allium","dev allium","giant onion"],"kind":"Soğanlı çiçek","blurb":"Uzun, çıplak saplar ucunda mor top gibi yüzlerce yıldızdan oluşan dev çiçek başları.","colors":[{"n":"Mor","hex":"#7A4AB8","m":"birlik ve sabır"},{"n":"Beyaz","hex":"#F5F4EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Büyürken; yazın kuru"],"soil":"İyi drene olan toprak","temp":"−20–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Sonbaharda derin dikim","Kuruyan başları süs olarak bırakmak","Alçak bitkilerin arasına dikmek (yaprak sararmasını gizler)"],"bad":["Islak toprak","Gölge","Rüzgârlı açık alan"],"toxic":"Allium türüdür: kedi ve köpeklerde kırmızı kan hücrelerine zarar vererek kansızlık yapabilir.","shape":{"t":"hydrangea","center":"#7A4AB8"}},
 {"id":"kokulubezelye","name":"Kokulu bezelye","latin":"Lathyrus odoratus","aliases":["kokulu bezelye","ıtır bezelyesi","lathyrus","sweet pea"],"kind":"Tek yıllık sarılıcı","blurb":"Kelebek kanadı gibi fırfırlı, pastel renkli ve çok kokulu çiçekleriyle tele tırmanan bahar çiçeği.","colors":[{"n":"Pembe","hex":"#EE9DC0","m":"mutluluk ve veda"},{"n":"Mor","hex":"#8A5AB8","m":"zarafet"},{"n":"Beyaz","hex":"#F6F4EE","m":"saflık"},{"n":"Bordo","hex":"#7A2040","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı nemli tut"],"soil":"Derin, verimli toprak","temp":"8–24 °C","humidity":"Orta","feed":"Çiçeklenirken 2 haftada bir"},"good":["Tohumu bir gece ıslatıp ekmek","Tel ya da ağ vermek","Çiçekleri kestikçe yenisi açar"],"bad":["Yaz sıcağı","Kuruyan toprak","Tohumu yemek (zehirli)"],"toxic":"Tohumları zehirlidir; kedi ve köpeklerde halsizlik, titreme ve kusma yapabilir.","shape":{"t":"violet","center":"#EE9DC0"}},
 {"id":"kelebekcalisi","name":"Kelebek çalısı","latin":"Buddleja davidii","aliases":["kelebek çalısı","buddleja","buddleia","yaz leylağı"],"kind":"Çalı","blurb":"Bal kokulu uzun mor başaklarıyla bahçeye kelebek yağdıran, hızlı büyüyen yaz çalısı.","colors":[{"n":"Mor","hex":"#7A4AB0","m":"çekicilik"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"},{"n":"Pembe","hex":"#E88AB8","m":"sevgi"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç bitkiyi düzenli, sonra kurakta"],"soil":"Her toprak","temp":"−20–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Baharda sert budama","Solan başakları kesmek (tohum saçmasın)","Kelebek bahçesi"],"bad":["Tohum dökmesine izin vermek (yayılır)","Gölge","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#F2A03A"}},
 {"id":"gelintaci","name":"Gelin tacı","latin":"Spiraea × vanhouttei","aliases":["gelin tacı","spiraea","keçi sakalı","bridal wreath"],"kind":"Çalı","blurb":"Baharda kemer gibi eğilen dalları baştan sona minik beyaz çiçek demetleriyle kaplanan çalı.","colors":[{"n":"Beyaz","hex":"#F7F6F0","m":"zafer ve saflık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Kurakta sula"],"soil":"Her toprak","temp":"−25–30 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Çiçekten hemen sonra budamak","Çit ya da tek başına","Kesme dallar vazoya"],"bad":["Yaz sonu budama (çiçek kaybı)","Ağır gölge","Kuraklık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F7F6F0"}},
 {"id":"mahonya","name":"Mahonya","latin":"Mahonia aquifolium","aliases":["mahonya","mahonia","Oregon üzümü"],"kind":"Çalı / kışın açan","blurb":"Çobanpüskülü gibi dikenli parlak yaprakları ve kış sonunda açan kokulu sarı salkımları olan her dem yeşil çalı.","colors":[{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Mavi meyve","hex":"#3A3A6A","m":"bereket"}],"care":{"light":[2,"Yarı gölge ya da gölge"],"water":[2,"Genç bitkiyi düzenli"],"soil":"Humuslu, nemli toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Gölge bahçesi","Çiçekten sonra hafif budama","Kuşlara meyve"],"bad":["Kızgın güneş","Kuraklık","Dikenli yaprakları çıplak elle tutmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#F2C93A"}},
 {"id":"torenya","name":"Torenya","latin":"Torenia fournieri","aliases":["torenya","torenia","lades kemiği çiçeği","wishbone flower"],"kind":"Tek yıllık / gölge balkonu","blurb":"Gölgeyi seven, içi lades kemiği biçiminde ercikli mor, mavi ve pembe küçük boru çiçekler.","colors":[{"n":"Mor","hex":"#6A4AB8","m":"sadakat"},{"n":"Mavi","hex":"#5A7AD0","m":"huzur"},{"n":"Pembe","hex":"#E880B0","m":"neşe"}],"care":{"light":[1,"Yarı gölge ya da gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"15–30 °C","humidity":"Yüksek","feed":"2 haftada bir"},"good":["Kuzey ya da doğu balkonu","Askılı saksı","Camgüzeli yerine gölgeye"],"bad":["Kızgın güneş","Kuruyan toprak","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"zebrabitkisi","name":"Zebra bitkisi","latin":"Aphelandra squarrosa","aliases":["zebra bitkisi","afelandra","aphelandra"],"kind":"Çiçekli ev bitkisi","blurb":"Beyaz damarlı koyu yeşil yaprakların üstünde sarı, kule gibi çiçek başakları; nemli ortamı seven tropik bitki.","colors":[{"n":"Sarı","hex":"#F2C21E","m":"neşe"},{"n":"Beyaz damarlı yeşil","hex":"#2E5A3A","m":"denge"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hafif nemli tut"],"soil":"Turbalı, havadar toprak","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın 2 haftada bir"},"good":["Nemli çakıl tabağı","Çiçek bitince başağı kesmek","Ilık, dinlenmiş su"],"bad":["Kuruyan toprak (yaprak döker)","Soğuk cereyan","Doğrudan güneş"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#F2C21E"}},
 {"id":"ripsalis","name":"Mercan kaktüsü","latin":"Rhipsalis baccifera","aliases":["mercan kaktüsü","ripsalis","rhipsalis","ökse otu kaktüsü"],"kind":"Sarkan kaktüs","blurb":"İnce, yeşil saç telleri gibi sarkan dikensiz gövdeleriyle askılı saksıların ormanda yaşayan kaktüsü.","colors":[{"n":"Yeşil","hex":"#6AA04A","m":"dayanıklılık"},{"n":"Beyaz meyve","hex":"#F2F0E6","m":"saflık"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Orkide kabuğu katkılı kaktüs toprağı","temp":"15–27 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Askılı saksı","Banyo ya da nemli oda","Çelikle çoğaltmak"],"bad":["Kızgın güneş","Tamamen kurutmak (çöl kaktüsü değildir)","Islak, ağır toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#6AA04A"}},
 {"id":"stromanthe","name":"Stromante","latin":"Stromanthe sanguinea","aliases":["stromante","stromanthe","triostar"],"kind":"Ev bitkisi","blurb":"Yeşil, krem ve pembe alacalı yapraklarının altı bordo; akşamları yapraklarını kaldıran renkli maranta akrabası.","colors":[{"n":"Pembe krem","hex":"#E8B0B8","m":"neşe"},{"n":"Bordo","hex":"#7A2040","m":"tutku"},{"n":"Yeşil","hex":"#3E7A45","m":"denge"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hafif nemli tut"],"soil":"Turbalı, havadar toprak","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Dinlenmiş ya da yağmur suyu","Nemli ortam","Kuru yaprakları dipten kesmek"],"bad":["Kuru hava (uçlar kurur)","Doğrudan güneş","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#E8B0B8"}},
 {"id":"kalpzinciri","name":"Kalp zinciri","latin":"Ceropegia woodii","aliases":["kalp zinciri","ceropegia","kalpler zinciri","string of hearts"],"kind":"Sarkan sukulent","blurb":"İnce mor saplar boyunca dizilmiş gümüş desenli küçük kalp yaprakları; askılı saksıdan metrelerce sarkar.","colors":[{"n":"Gümüş yeşil","hex":"#A8B8A0","m":"sevgi bağları"},{"n":"Mor","hex":"#7A4A6A","m":"bağlılık"}],"care":{"light":[3,"Parlak ışık; sabah güneşi"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı","temp":"15–27 °C","humidity":"Düşük","feed":"Yazın ayda bir yarım doz"},"good":["Askılı saksı","Çeliği toprağa yatırarak köklendirmek","Kışın az su"],"bad":["Fazla su","Karanlık (yapraklar seyrekleşir)","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#A8B8A0"}},
 {"id":"filayagi","name":"Fil ayağı","latin":"Beaucarnea recurvata","aliases":["fil ayağı","beaucarnea","at kuyruğu palmiyesi","ponytail palm"],"kind":"Ev bitkisi / sukulent ağaç","blurb":"Su depolayan şişkin gövdesi ve tepesinden at kuyruğu gibi dökülen ince yapraklarıyla sulamayı unutanların bitkisi.","colors":[{"n":"Yeşil","hex":"#5E8A4A","m":"sabır"},{"n":"Gri gövde","hex":"#9A8A70","m":"dayanıklılık"}],"care":{"light":[3,"Bol ışık; güneşe dayanır"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı","temp":"10–30 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir"},"good":["Güneşli pencere","Ağır, sığ saksı","Kışın ayda bir su"],"bad":["Fazla su (gövde çürür)","Karanlık","Büyük saksı"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#5E8A4A"}},
 {"id":"kusyuvasi","name":"Kuş yuvası eğreltisi","latin":"Asplenium nidus","aliases":["kuş yuvası eğreltisi","asplenium","kuş yuvası","bird's nest fern"],"kind":"Ev bitkisi","blurb":"Ortadaki yuvadan yükselen, dalgalı kenarlı parlak elmayeşili geniş yapraklarıyla bölünmemiş yapraklı eğrelti.","colors":[{"n":"Elmayeşili","hex":"#7AB04A","m":"tazelik"}],"care":{"light":[1,"Orta, dolaylı ışık"],"water":[2,"Toprağı hafif nemli tut; yuvaya su dökme"],"soil":"Turbalı, havadar toprak","temp":"16–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Banyo ya da mutfak","Toprağa kenardan su vermek","Yaprakları nemli bezle silmek"],"bad":["Ortadaki yuvada bekleyen su","Doğrudan güneş","Kuru hava"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#7AB04A"}},
 {"id":"venussaci","name":"Venüs saçı","latin":"Adiantum","aliases":["venüs saçı","baldırıkara","adiantum","maidenhair fern"],"kind":"Ev bitkisi","blurb":"Siyah, kıl gibi ince saplarda titreşen yelpaze biçimli minik yapraklar; nemi çok seven zarif eğrelti.","colors":[{"n":"Açık yeşil","hex":"#8ABA5A","m":"incelik"}],"care":{"light":[1,"Orta, dolaylı ışık"],"water":[3,"Toprağı hiç kurutma"],"soil":"Turbalı, nem tutan toprak","temp":"16–24 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir yarım doz"},"good":["Banyo penceresi","Nemli çakıl tabağı","Kuruyan yaprakları dipten kesip yenilemek"],"bad":["Tek seferlik kuruma","Kalorifer yanı","Doğrudan güneş"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#8ABA5A"}},
 {"id":"rujbitkisi","name":"Ruj bitkisi","latin":"Aeschynanthus radicans","aliases":["ruj bitkisi","aeschynanthus","lipstick plant"],"kind":"Sarkan çiçekli ev bitkisi","blurb":"Bordo kılıflarından ruj gibi çıkan kırmızı boru çiçekleriyle askılı saksıdan sarkan tropik bitki.","colors":[{"n":"Kırmızı","hex":"#C8283A","m":"tutku"},{"n":"Koyu yeşil","hex":"#2E5A34","m":"sadakat"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Orkide kabuğu katkılı hafif toprak","temp":"18–27 °C","humidity":"Yüksek","feed":"Baharda ve yazın 2 haftada bir"},"good":["Askılı saksı","Çiçekten sonra uçları kısaltmak","Kışın serin dinlenme (çiçek bağlar)"],"bad":["Soğuk cereyan","Fazla su","Karanlık"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tulip","center":"#C8283A"}},
 {"id":"aeonium","name":"Aeonium","latin":"Aeonium arboreum","aliases":["aeonium","eonyum","siyah gül sukulent","ağaç güllü"],"kind":"Sukulent","blurb":"Dal uçlarında gül gibi açılmış yeşil ya da neredeyse siyah yaprak rozetleri; kışın büyüyen sukulent.","colors":[{"n":"Bordo siyah","hex":"#3A1A2A","m":"gizem"},{"n":"Yeşil","hex":"#6A9A4A","m":"sabır"}],"care":{"light":[3,"Bol ışık; yazın öğle güneşinden koru"],"water":[1,"Kışın toprak kurudukça; yazın çok az"],"soil":"Kaktüs toprağı","temp":"5–28 °C","humidity":"Düşük","feed":"Kışın ayda bir yarım doz"},"good":["Güneşli balkon","Yaz dinlenmesinde az su","Rozeti kesip köklendirmek"],"bad":["Yazın bol su","Don","Gölge (renk solar)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"rose","center":"#3A1A2A"}},
 {"id":"gasteria","name":"Gasteria","latin":"Gasteria","aliases":["gasteria","dil sukulenti","öküz dili"],"kind":"Sukulent","blurb":"Dil biçimli, kalın, benekli yaprakları üst üste dizilen; az ışığa dayanıklı küçük sukulent.","colors":[{"n":"Koyu yeşil benekli","hex":"#3A5A3A","m":"dayanıklılık"},{"n":"Pembe çiçek","hex":"#E88A9A","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[1,"Toprak tamamen kuruyunca"],"soil":"Kaktüs toprağı","temp":"10–28 °C","humidity":"Düşük","feed":"Yazın 2 ayda bir"},"good":["Masa ve pencere önü","Yavruları ayırmak","Sığ saksı"],"bad":["Fazla su","Kızgın güneş","Kışın ıslak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#3A5A3A"}},
 {"id":"mamillarya","name":"Mamillarya","latin":"Mammillaria","aliases":["mamillarya","mammillaria","yastık kaktüsü","pin yastığı kaktüsü"],"kind":"Kaktüs","blurb":"Küçük, top biçimli gövdesinin çevresinde taç gibi dizilen minik pembe çiçekleriyle en sevimli kaktüslerden.","colors":[{"n":"Pembe","hex":"#E86AA0","m":"sabır ve sevgi"},{"n":"Beyaz diken","hex":"#F2F0E6","m":"koruma"}],"care":{"light":[3,"Bol ışık; güneşli pencere"],"water":[1,"Toprak tamamen kuruyunca; kışın hiç"],"soil":"Kumlu kaktüs toprağı","temp":"5–30 °C","humidity":"Düşük","feed":"Yazın ayda bir kaktüs gübresi"},"good":["Kışın serin ve kuru dinlenme (çiçek bağlar)","Güneşli pencere","Kâğıtla tutarak saksı değiştirmek"],"bad":["Kışın sulamak","Gölge","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; dikenleri ağız ve patilere batabilir.","shape":{"t":"daisy","center":"#E86AA0"}},
 {"id":"hintinciri","name":"Hint inciri","latin":"Opuntia ficus-indica","aliases":["Hint inciri","frenk inciri","kaynanadili kaktüs","opuntia","dikenli incir"],"kind":"Kaktüs / meyve","blurb":"Kulak gibi yassı gövdeleri, sarı çiçekleri ve yenebilen dikenli meyveleriyle Akdeniz kıyılarının kaktüsü.","colors":[{"n":"Sarı","hex":"#F2C93A","m":"neşe"},{"n":"Turuncu meyve","hex":"#E8782A","m":"bereket"},{"n":"Yeşil","hex":"#6A9A4A","m":"dayanıklılık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kurakta seyrek"],"soil":"Kumlu, çakıllı toprak","temp":"−5–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Güneşli, kurak bahçe","Meyveyi eldiven ve maşayla toplamak","Yassı gövdeyi kurutup dikerek çoğaltmak"],"bad":["İnce dikenlere (glokit) çıplak elle dokunmak","Islak toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; ince dikenleri ağız ve patilere batar.","shape":{"t":"daisy","center":"#F2C93A"}},
 {"id":"orkidekaktusu","name":"Orkide kaktüsü","latin":"Epiphyllum","aliases":["orkide kaktüsü","epiphyllum","yaprak kaktüsü","gece kraliçesi"],"kind":"Kaktüs / ev bitkisi","blurb":"Yassı yaprak gibi gövdelerinin kenarından açan, orkideye benzeyen dev ve kokulu çiçekler; bazıları tek gece açar.","colors":[{"n":"Beyaz","hex":"#F6F4EE","m":"gizem ve saflık"},{"n":"Pembe","hex":"#EE7AA8","m":"sevgi"},{"n":"Kırmızı","hex":"#C9303A","m":"tutku"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Orkide kabuğu katkılı kaktüs toprağı","temp":"10–28 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Askılı saksı","Kışın serin dinlendirmek","Tomurcuktayken yerini değiştirmemek"],"bad":["Kızgın güneş","Kışın sıcak oda","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#F2E7B0"}},
 {"id":"kahve","name":"Kahve bitkisi","latin":"Coffea arabica","aliases":["kahve bitkisi","kahve","coffea","arabika"],"kind":"Ev bitkisi / çalı","blurb":"Parlak dalgalı yaprakları, yasemin kokulu beyaz çiçekleri ve kırmızı meyveleriyle salonda yetişen kahve.","colors":[{"n":"Koyu yeşil","hex":"#2E5A34","m":"enerji"},{"n":"Beyaz çiçek","hex":"#F6F4EE","m":"saflık"},{"n":"Kırmızı meyve","hex":"#B8282E","m":"bereket"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Hafif asitli, humuslu toprak","temp":"16–26 °C","humidity":"Yüksek","feed":"Baharda ve yazın ayda bir"},"good":["Nemli, aydınlık oda","Dinlenmiş su","Uç alarak gürleştirmek"],"bad":["Doğrudan güneş","Kuru hava","Soğuk (12 °C altı)"],"toxic":"Yaprak ve çekirdekleri kafein içerir; kedi ve köpeklerde huzursuzluk, kusma ve çarpıntı yapabilir.","shape":{"t":"daisy","center":"#B8282E"}},
 {"id":"avokado","name":"Avokado","latin":"Persea americana","aliases":["avokado","avocado","persea"],"kind":"Meyve ağacı / ev bitkisi","blurb":"Çekirdeğinden kolayca filizlenen, saksıda parlak yapraklı bir ağaççığa dönen; sıcak bölgede meyve veren ağaç.","colors":[{"n":"Yeşil","hex":"#4E7A34","m":"bereket"},{"n":"Koyu meyve","hex":"#2E3A1E","m":"doygunluk"}],"care":{"light":[3,"Bol ışık"],"water":[2,"Toprak üstten kuruyunca"],"soil":"İyi drene olan verimli toprak","temp":"10–30 °C","humidity":"Orta","feed":"Baharda ve yazın ayda bir"},"good":["Çekirdeği kürdanla suya oturtup köklendirmek","Uç alarak dallandırmak","Yazı balkonda geçirmek"],"bad":["Islak toprak","Don","Tuzlu su"],"toxic":"Persin içerir; yaprak, kabuk ve çekirdeği kedi ve köpeklerde kusma ve ishal yapabilir. Çekirdek bağırsağı tıkayabilir.","shape":{"t":"tree","center":"#4E7A34"}},
 {"id":"muz","name":"Muz","latin":"Musa","aliases":["muz","muz ağacı","banana","musa"],"kind":"Tropik bitki","blurb":"Dev, kürek gibi yapraklarıyla odaya ve bahçeye tropik hava katan; sıcak kıyılarda meyve veren bitki.","colors":[{"n":"Açık yeşil","hex":"#7AAA4A","m":"bolluk"},{"n":"Sarı meyve","hex":"#F2D23A","m":"neşe"}],"care":{"light":[3,"Bol ışık"],"water":[3,"Yazın bol; toprağı nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"15–35 °C","humidity":"Yüksek","feed":"Yazın haftada bir"},"good":["Sıcak, rüzgârdan korunaklı köşe","Yazın bol su ve gübre","Yırtılan yaprakları kesmek"],"bad":["Sert rüzgâr (yapraklar yırtılır)","Don","Kuruyan toprak"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#F2D23A"}},
 {"id":"ananas","name":"Ananas","latin":"Ananas comosus","aliases":["ananas","pineapple"],"kind":"Ev bitkisi / meyve","blurb":"Marketten alınan ananasın tepesi köklendirilerek yetiştirilen, birkaç yılda ortasında yeni meyve veren bromelya.","colors":[{"n":"Gri yeşil","hex":"#7A9A7A","m":"misafirperverlik"},{"n":"Altın meyve","hex":"#E8B23A","m":"bereket"}],"care":{"light":[3,"Bol ışık; güneşli pencere"],"water":[1,"Toprak üstten kuruyunca"],"soil":"Kumlu, iyi drene olan toprak","temp":"18–32 °C","humidity":"Orta","feed":"Yazın ayda bir"},"good":["Tepeyi kurutup suda ya da toprakta köklendirmek","Sıcak, güneşli pencere","Ara sıra yaprak ortasına su"],"bad":["Soğuk","Islak toprak","Karanlık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#E8B23A"}},
 {"id":"uzum","name":"Asma","latin":"Vitis vinifera","aliases":["asma","üzüm","bağ","vitis"],"kind":"Sarılıcı / meyve","blurb":"Kameriye ve pergolaları gölgeleyen, yaprağı sarmaya, meyvesi sofraya giren Anadolu'nun binlerce yıllık bitkisi.","colors":[{"n":"Yeşil yaprak","hex":"#5E8A3A","m":"bereket"},{"n":"Mor üzüm","hex":"#4A2A5A","m":"bolluk"},{"n":"Yeşil üzüm","hex":"#B8C86A","m":"tazelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç bitkiyi düzenli; sonra kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−15–38 °C","humidity":"Düşük","feed":"Baharda bir kez"},"good":["Kışın budama","Sağlam kameriye ya da tel","Yaprakları taze toplamak (sarma)"],"bad":["Nemli, havasız yer (mantar)","Gölge","Budamasız bırakmak"],"toxic":"Üzüm ve kuru üzüm köpeklerde az miktarda bile böbrek yetmezliğine yol açabilir; kedilerde de önerilmez. Köpeğinin dökülen üzüme ulaşmasına izin verme.","shape":{"t":"tree","center":"#4A2A5A"}},
 {"id":"kivi","name":"Kivi","latin":"Actinidia deliciosa","aliases":["kivi","kiwi","actinidia"],"kind":"Sarılıcı / meyve","blurb":"Tüylü kahverengi kabuğun altında yeşil meyve veren güçlü sarmaşık; meyve için dişi ve erkek bitki birlikte dikilir.","colors":[{"n":"Yeşil","hex":"#6A9A3A","m":"tazelik"},{"n":"Krem çiçek","hex":"#F2E8C8","m":"sadelik"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[3,"Düzenli ve derin"],"soil":"Hafif asitli, verimli toprak","temp":"−10–32 °C","humidity":"Orta","feed":"Baharda bir kez"},"good":["Sağlam pergola","Bir erkek bitkiye 6–8 dişi","Kışın budama"],"bad":["Kireçli toprak","Kuraklık","Geç don (sürgünleri yakar)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2E8C8"}},
 {"id":"ahududu","name":"Ahududu","latin":"Rubus idaeus","aliases":["ahududu","frambuaz","raspberry","rubus"],"kind":"Çalı / meyve","blurb":"Yaz başından sonbahara kadar tatlı kırmızı meyve veren, saksıda da yetişebilen dikenli çalı.","colors":[{"n":"Kırmızı","hex":"#C8283A","m":"sevgi"},{"n":"Beyaz çiçek","hex":"#F5F3EE","m":"sadelik"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Hafif asitli, verimli toprak","temp":"−20–30 °C","humidity":"Orta","feed":"Baharda kompost"},"good":["Meyve vermiş dalları dipten kesmek","Tel ya da kazık","Malç"],"bad":["Su biriken toprak","Gölge","Kuraklık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"rose","center":"#C8283A"}},
 {"id":"yabanmersini","name":"Yaban mersini","latin":"Vaccinium corymbosum","aliases":["yaban mersini","maviyemiş","blueberry","vaccinium"],"kind":"Çalı / meyve","blurb":"Asitli toprakta yetişen, yazın mavi meyve, sonbaharda kırmızı yaprak veren saksıya uygun çalı.","colors":[{"n":"Mavi meyve","hex":"#3A4A8A","m":"sadakat"},{"n":"Kırmızı yaprak","hex":"#B8302E","m":"olgunluk"},{"n":"Beyaz çiçek","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı nemli tut; yağmur suyu ideal"],"soil":"Çok asitli (pH 4,5–5,5) toprak; turba","temp":"−20–30 °C","humidity":"Orta","feed":"Baharda asit seven bitki gübresi"},"good":["Orman gülü toprağı","İki farklı çeşit (daha çok meyve)","Kuşlara karşı file"],"bad":["Kireçli toprak ve musluk suyu","Kuruyan toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#3A4A8A"}},
 {"id":"elma","name":"Elma","latin":"Malus domestica","aliases":["elma","elma ağacı","apple","malus"],"kind":"Meyve ağacı","blurb":"Baharda pembe beyaz çiçeklerle kaplanan, sonbaharda dalları meyveyle eğilen serin iklim ağacı.","colors":[{"n":"Pembe beyaz çiçek","hex":"#F6D8DE","m":"umut"},{"n":"Kırmızı elma","hex":"#C02A2E","m":"sevgi ve bilgi"},{"n":"Yeşil elma","hex":"#9AC24A","m":"tazelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−25–32 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Kışın budama","Tozlaşma için ikinci bir çeşit","Saksı için bodur anaç"],"bad":["Sıcak ve kurak yer","Geç don","Hastalıklı meyveleri ağaçta bırakmak"],"toxic":"Çekirdek, sap ve yaprakları siyanür bileşikleri içerir; kedi ve köpeklere elmayı çekirdeksiz ve az ver.","shape":{"t":"rose","center":"#F6D8DE"}},
 {"id":"dut","name":"Dut","latin":"Morus alba","aliases":["dut","beyaz dut","dut ağacı","morus"],"kind":"Meyve ağacı","blurb":"Geniş gölgesi ve tatlı beyaz, mor ya da siyah meyveleriyle köy meydanlarının ve ipekböceğinin ağacı.","colors":[{"n":"Beyaz dut","hex":"#F0E8C8","m":"sabır"},{"n":"Mor dut","hex":"#4A1A3A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−20–38 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Geniş bahçe ve gölgelik","Meyve dökümü için çim alan","Kışın hafif budama"],"bad":["Araba ve yürüyüş yolu kenarı (meyve lekesi)","Dar alan","Sert budama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#4A1A3A"}},
 {"id":"trabzonhurmasi","name":"Trabzon hurması","latin":"Diospyros kaki","aliases":["Trabzon hurması","cennet elması","kaki","persimmon"],"kind":"Meyve ağacı","blurb":"Yapraklar döküldükten sonra çıplak dallarda fener gibi kalan turuncu meyveleriyle sonbaharın en renkli ağacı.","colors":[{"n":"Turuncu","hex":"#E8782A","m":"bereket"},{"n":"Kırmızı yaprak","hex":"#B8402A","m":"olgunluk"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−15–35 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Meyveyi sert iken toplayıp içeride yumuşatmak","Kışın hafif budama","Genç ağacı rüzgârdan korumak"],"bad":["Su biriken toprak","Fazla azot","Geç don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; ama çekirdekleri bağırsakta tıkanma yapabilir.","shape":{"t":"tree","center":"#E8782A"}},
 {"id":"ceviz","name":"Ceviz","latin":"Juglans regia","aliases":["ceviz","ceviz ağacı","walnut","juglans"],"kind":"Ağaç / meyve","blurb":"Geniş tacı ve kokulu yapraklarıyla köy avlularının gölge ağacı; sonbaharda yeşil kabuklu meyveleri olgunlaşır.","colors":[{"n":"Yeşil","hex":"#4E7A34","m":"bilgelik"},{"n":"Kahve","hex":"#7A5A3A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−20–35 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Geniş bahçe","Yeşil kabuğu eldivenle soymak (eli boyar)","Kurak yazda derin sulama"],"bad":["Bina ve sebze bahçesine yakın dikim (kökleri diğer bitkileri baskılar)","Islak toprak","Küflü cevizi bırakmak"],"toxic":"Küflenmiş cevizler köpeklerde titreme ve nöbet yapabilir; dökülen cevizleri topla.","shape":{"t":"tree","center":"#4E7A34"}},
 {"id":"marul","name":"Marul","latin":"Lactuca sativa","aliases":["marul","kıvırcık","göbek salata","lettuce"],"kind":"Sebze","blurb":"Serin havayı seven, balkon saksısında da bir ayda yaprak veren salata yeşili.","colors":[{"n":"Açık yeşil","hex":"#8AC24A","m":"tazelik"},{"n":"Kırmızı","hex":"#8A2A3A","m":"canlılık"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"8–22 °C","humidity":"Orta","feed":"Ayda bir az"},"good":["2–3 haftada bir yeni ekim","Dış yapraklardan toplamak","Yazın yarı gölge"],"bad":["Yaz sıcağı (acılaşır, tohuma kaçar)","Kuruyan toprak","Salyangoz"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"rose","center":"#8AC24A"}},
 {"id":"ispanak","name":"Ispanak","latin":"Spinacia oleracea","aliases":["ıspanak","ispanak","spinach"],"kind":"Sebze","blurb":"Serin mevsimde hızla yaprak veren, saksıda ve bahçede kolay yetişen kış sebzesi.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"tazelik ve büyüme"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Verimli, nem tutan toprak","temp":"5–22 °C","humidity":"Orta","feed":"Ayda bir az"},"good":["Sonbaharda ve erken baharda ekmek","Dış yaprakları toplamak","Tohumu ıslatıp ekmek"],"bad":["Uzun yaz günleri (tohuma kaçar)","Kuruyan toprak","Asitli toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#3E7A3A"}},
 {"id":"salatalik","name":"Salatalık","latin":"Cucumis sativus","aliases":["salatalık","hıyar","cucumber"],"kind":"Sebze","blurb":"Tele tırmanarak yazın bol meyve veren, sıcağı ve suyu seven sebze; balkonda da yetişir.","colors":[{"n":"Yeşil","hex":"#3E8A3A","m":"tazelik"},{"n":"Sarı çiçek","hex":"#F2D23A","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Verimli, kompostlu toprak","temp":"18–32 °C","humidity":"Orta","feed":"Çiçeklenince haftada bir"},"good":["Tel ya da ip vermek","Sabah dipten sulamak","Küçükken sık toplamak"],"bad":["Yaprakları ıslatmak (külleme)","Düzensiz sulama (acılaşır)","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F2D23A"}},
 {"id":"kabak","name":"Kabak","latin":"Cucurbita pepo","aliases":["kabak","sakız kabağı","dolmalık kabak","zucchini"],"kind":"Sebze","blurb":"İri yaprakları ve yenebilen sarı çiçekleriyle yaz boyu bol ürün veren sebze; çiçeğinin dolması yapılır.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"bereket"},{"n":"Sarı çiçek","hex":"#F2B21E","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Verimli, kompostlu toprak","temp":"18–32 °C","humidity":"Orta","feed":"Çiçeklenince haftada bir"},"good":["Bol yer (yayılır)","Kabakları küçükken toplamak","Dipten sulamak"],"bad":["Yaprakları ıslatmak (külleme)","Kuruyan toprak","Soğuk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#F2B21E"}},
 {"id":"patlican","name":"Patlıcan","latin":"Solanum melongena","aliases":["patlıcan","eggplant","aubergine"],"kind":"Sebze","blurb":"Mor yıldız çiçeklerinin ardından parlak mor meyveler; sıcağı en çok seven yaz sebzelerinden.","colors":[{"n":"Mor","hex":"#3A1A4A","m":"bolluk"},{"n":"Lila çiçek","hex":"#A88AC8","m":"zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"20–32 °C","humidity":"Orta","feed":"Çiçeklenince 2 haftada bir"},"good":["Sıcak, güneşli balkon","Ağır meyveli dala destek","Parlakken toplamak"],"bad":["Soğuk","Fazla su","Gölge"],"toxic":"Yaprak ve ham meyvesi solanin içerir; kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"violet","center":"#F2D23A"}},
 {"id":"fasulye","name":"Fasulye","latin":"Phaseolus vulgaris","aliases":["fasulye","taze fasulye","sırık fasulye","bean"],"kind":"Sebze","blurb":"Sırığa sarılarak ya da bodur yetişen, yazın taze fasulye veren kolay sebze; köklerindeki bakteriler toprağı zenginleştirir.","colors":[{"n":"Yeşil","hex":"#4E8A3A","m":"bereket"},{"n":"Beyaz çiçek","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"16–30 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Sırık ya da tel","Tohumu doğrudan yerine ekmek","Sık toplamak (daha çok verir)"],"bad":["Soğuk toprağa ekmek","Islak toprak","Çiğ fasulye yemek"],"toxic":"Çiğ fasulye lektin içerir; kedi ve köpeklerde kusma ve ishal yapabilir. Pişmiş sade fasulye zararsızdır.","shape":{"t":"violet","center":"#F5F3EE"}},
 {"id":"havuc","name":"Havuç","latin":"Daucus carota","aliases":["havuç","carrot"],"kind":"Sebze","blurb":"Tüylü yaprakları ve tatlı turuncu kökleriyle derin saksıda bile yetişen kök sebze.","colors":[{"n":"Turuncu","hex":"#E8782A","m":"sağlık"},{"n":"Mor","hex":"#5A2A5A","m":"farklılık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Taşsız, kumlu, derin toprak","temp":"8–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu kumla karıştırıp ekmek","Seyreltmek","Derin saksı"],"bad":["Taşlı toprak (kök çatallanır)","Taze gübre","Kuruyan toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F5F3EE"}},
 {"id":"turp","name":"Turp","latin":"Raphanus sativus","aliases":["turp","kırmızı turp","radish"],"kind":"Sebze","blurb":"Ekildikten bir ay sonra hasada gelen, çocuklarla ekmek için en hızlı sebze.","colors":[{"n":"Kırmızı","hex":"#C8283E","m":"neşe"},{"n":"Beyaz","hex":"#F5F3EE","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı eşit nemli tut"],"soil":"Verimli, hafif toprak","temp":"8–22 °C","humidity":"Orta","feed":"Gerekmez"},"good":["2 haftada bir yeni ekim","Seyreltmek","Serin mevsim"],"bad":["Yaz sıcağı (acılaşır, oduncu olur)","Kuruyan toprak","Geç hasat"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F5F3EE"}},
 {"id":"tere","name":"Tere","latin":"Lepidium sativum","aliases":["tere","bahçe teresi","cress"],"kind":"Sebze / mikro yeşillik","blurb":"Islak pamukta bile bir haftada yeşeren, acımsı tadıyla salatalara giren en hızlı yeşillik.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"tazelik ve büyüme"}],"care":{"light":[2,"Aydınlık pencere"],"water":[3,"Hep nemli tut"],"soil":"Islak pamuk ya da saksı toprağı","temp":"10–24 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Pencere önünde kapta yetiştirmek","Haftada bir yeni ekim","Makasla kesmek"],"bad":["Kuruyan kap","Karanlık","Yaz sıcağı"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#5E9A3A"}},
 {"id":"zencefil","name":"Zencefil","latin":"Zingiber officinale","aliases":["zencefil","ginger","zingiber"],"kind":"Mutfak / şifalı bitki","blurb":"Marketten alınan filizli kökten saksıda yetişen, kamış gibi yapraklı, kökü baharat ve çay olarak kullanılan bitki.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"tazelik ve büyüme"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprağı hafif nemli tut"],"soil":"Verimli, gevşek toprak","temp":"18–30 °C","humidity":"Yüksek","feed":"Yazın ayda bir"},"good":["Gözlü kök parçasını yatay dikmek","Sıcak, nemli yer","Sonbaharda kökü hasat etmek"],"bad":["Soğuk","Islak, ağır toprak","Doğrudan güneş"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#C8A45A"}},
 {"id":"zerdecal","name":"Zerdeçal","latin":"Curcuma longa","aliases":["zerdeçal","curcuma","turmeric","hint safranı"],"kind":"Mutfak / şifalı bitki","blurb":"Geniş yaprakları ve pembe beyaz çiçek başaklarıyla süs bitkisi gibi; turuncu kökü baharat olarak kullanılır.","colors":[{"n":"Turuncu kök","hex":"#E89A1E","m":"şifa"},{"n":"Pembe çiçek","hex":"#EEA0B8","m":"incelik"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Büyürken nemli; kışın kuru"],"soil":"Verimli, gevşek toprak","temp":"18–32 °C","humidity":"Yüksek","feed":"Yazın ayda bir"},"good":["Kök parçasını baharda dikmek","Kışın kökü kuru dinlendirmek","Sıcak, nemli yer"],"bad":["Soğuk","Kışın sulamak","Doğrudan güneş"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#EEA0B8"}},
 {"id":"mercankosk","name":"Mercanköşk","latin":"Origanum majorana","aliases":["mercanköşk","mercan köşk","marjoram","origanum"],"kind":"Mutfak bitkisi","blurb":"Kekiğe benzeyen ama daha tatlı ve yumuşak kokulu yapraklarıyla et ve çorbalara giren Akdeniz otu.","colors":[{"n":"Gri yeşil","hex":"#8AA88A","m":"mutluluk"},{"n":"Beyaz çiçek","hex":"#F5F3EE","m":"sadelik"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kurudukça"],"soil":"Kumlu, iyi drene olan toprak","temp":"8–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Çiçekten önce hasat","Güneşli balkon","Uç alarak sıklaştırmak"],"bad":["Islak toprak","Gölge","Don"],"toxic":"Kedi ve köpeklerde çok miktarda yenirse kusma ve ishal yapabilir.","shape":{"t":"hydrangea","center":"#F5F3EE"}},
 {"id":"tarhun","name":"Tarhun","latin":"Artemisia dracunculus","aliases":["tarhun","tarragon","estragon"],"kind":"Mutfak bitkisi","blurb":"Anason kokulu ince yaprakları Fransız mutfağında ve Ege'de turşu ve salatalarda kullanılan çok yıllık ot.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"tazelik ve büyüme"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Toprak kurudukça"],"soil":"Kumlu, iyi drene olan toprak","temp":"−15–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Fransız tarhununu çelikten almak (tohumlusu kokusuz)","Hasattan sonra kesmek","3 yılda bir bölmek"],"bad":["Islak toprak","Gölge","Fazla gübre"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirli geçer; kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#5E8A4A"}},
 {"id":"rezene","name":"Rezene","latin":"Foeniculum vulgare","aliases":["rezene","raziyane","fennel","foeniculum"],"kind":"Mutfak / şifalı bitki","blurb":"Tüy gibi yaprakları, sarı çiçek şemsiyeleri ve anason kokulu tohumlarıyla hem sebze hem baharat bitkisi.","colors":[{"n":"Yeşil","hex":"#6AAA4A","m":"güç"},{"n":"Sarı çiçek","hex":"#E8CF3A","m":"övgü"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Verimli, iyi drene olan toprak","temp":"5–30 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tohumu doğrudan yerine ekmek","Tohumları sararınca toplamak","Dereotundan uzak dikmek (melezleşir)"],"bad":["Yer değiştirmek","Dereotu yanına dikim","Islak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#E8CF3A"}},
 {"id":"anason","name":"Anason","latin":"Pimpinella anisum","aliases":["anason","anis","anise","pimpinella"],"kind":"Mutfak / şifalı bitki","blurb":"Beyaz çiçek şemsiyelerinden sonra olgunlaşan kokulu tohumları rakıya, şekerlemelere ve çaylara giren tek yıllık bitki.","colors":[{"n":"Beyaz çiçek","hex":"#F5F3EE","m":"sadelik"},{"n":"Yeşil","hex":"#6AA04A","m":"tazelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstten kuruyunca"],"soil":"Hafif, kireçli toprak","temp":"10–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Tohumu doğrudan ekmek","Tohum başları kahverengileşince kesip kurutmak","Rüzgârdan korunaklı yer"],"bad":["Yer değiştirmek","Islak toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F5F3EE"}},
 {"id":"isirgan","name":"Isırgan otu","latin":"Urtica dioica","aliases":["ısırgan","ısırgan otu","nettle","urtica"],"kind":"Şifalı bitki / sebze","blurb":"Tüyleri cildi yakan ama haşlanınca yemeği ve çayı yapılan, bahçede kelebekleri besleyen yabani ot.","colors":[{"n":"Yeşil","hex":"#3E7A3A","m":"tazelik ve büyüme"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Toprağı nemli tut"],"soil":"Azotlu, nemli toprak","temp":"−20–28 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Genç uç yaprakları eldivenle toplamak","Haşlayarak yemek","Saksıda sınırlamak (yayılır)"],"bad":["Çıplak elle tutmak","Çocukların oyun alanı","Bahçede sınırsız bırakmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; ama tüyleri ağızda ve patilerde yanma ve kaşıntı yapar.","shape":{"t":"tree","center":"#3E7A3A"}},
 {"id":"murver","name":"Mürver","latin":"Sambucus nigra","aliases":["mürver","kara mürver","elderberry","sambucus"],"kind":"Çalı / şifalı","blurb":"Haziranda tabak gibi krem renkli kokulu çiçek şemsiyeleri, sonbaharda siyah meyve salkımları veren çalı.","colors":[{"n":"Krem çiçek","hex":"#F2EEDC","m":"koruma"},{"n":"Siyah meyve","hex":"#2A1A2A","m":"bereket"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Kurakta sula"],"soil":"Her toprak","temp":"−25–30 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Çiçeklerden şerbet yapmak","Meyveleri pişirerek kullanmak","Kışın seyreltme budaması"],"bad":["Çiğ meyve ve yaprak yemek","Kuraklık","Dar alan"],"toxic":"Yaprak, gövde ve çiğ meyveleri siyanür bileşikleri içerir; kedi ve köpeklerde kusma ve ishal yapar.","shape":{"t":"hydrangea","center":"#F2EEDC"}},
 {"id":"cinar","name":"Çınar","latin":"Platanus orientalis","aliases":["çınar","doğu çınarı","plane tree","platanus"],"kind":"Ağaç","blurb":"Yüzlerce yıl yaşayan, alaca kabuklu gövdesi ve el gibi yapraklarıyla Anadolu meydanlarının ulu ağacı.","colors":[{"n":"Yeşil","hex":"#4E8A3A","m":"bilgelik ve uzun ömür"},{"n":"Alaca kabuk","hex":"#C2B8A0","m":"dayanıklılık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−20–40 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Geniş meydan ve bahçe","Genç ağacı düzenli sulamak","Kuru dalları kışın almak"],"bad":["Bina ve boruya yakın dikim","Dar alan","Kök bölgesini betonla kapatmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#4E8A3A"}},
 {"id":"mese","name":"Meşe","latin":"Quercus robur","aliases":["meşe","saplı meşe","oak","quercus"],"kind":"Ağaç","blurb":"Güçlü gövdesi, oyuklu yaprakları ve palamutlarıyla gücün ve sabrın simgesi uzun ömürlü ağaç.","colors":[{"n":"Yeşil","hex":"#3E6A34","m":"güç ve dayanıklılık"},{"n":"Kahve palamut","hex":"#8A6A3A","m":"sabır"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−30–35 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Geniş bahçe","Palamudu sonbaharda ekmek","Gençken kazık"],"bad":["Dar alan","Kök bölgesini kazmak","Taşınmak (kazık kök)"],"toxic":"Palamut ve genç yaprakları tanen içerir; köpeklerde kusma, ishal ve böbrek hasarı yapabilir.","shape":{"t":"tree","center":"#3E6A34"}},
 {"id":"fistikcami","name":"Fıstık çamı","latin":"Pinus pinea","aliases":["fıstık çamı","çam","şemsiye çamı","stone pine"],"kind":"İğne yapraklı ağaç","blurb":"Şemsiye gibi yayvan tacıyla Akdeniz kıyılarının simgesi; kozalaklarından çam fıstığı çıkar.","colors":[{"n":"Koyu yeşil","hex":"#2E5A34","m":"sonsuzluk"},{"n":"Kahve kozalak","hex":"#7A5A3A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç ağacı düzenli; sonra kurakta"],"soil":"Kumlu, iyi drene olan toprak","temp":"−10–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Geniş, güneşli bahçe","Kıyı ve kumlu toprak","Alt dalları yavaş yavaş almak"],"bad":["Islak, ağır toprak","Dar alan","Kök bölgesini doldurmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; iğneleri yenirse ağız ve mide tahrişi yapabilir.","shape":{"t":"tree","center":"#2E5A34"}},
 {"id":"servi","name":"Servi","latin":"Cupressus sempervirens","aliases":["servi","selvi","Akdeniz servisi","cypress"],"kind":"İğne yapraklı ağaç","blurb":"Mum gibi dar ve uzun boyuyla bahçelerin, yolların ve eski mezarlıkların zarif, her dem yeşil ağacı.","colors":[{"n":"Koyu yeşil","hex":"#2A4A2E","m":"sonsuzluk ve anma"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç ağacı düzenli; sonra kurakta"],"soil":"İyi drene olan her toprak","temp":"−10–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Sıralı dikim ve rüzgâr perdesi","Kurak, güneşli bahçe","Gençken düzenli su"],"bad":["Islak toprak","Gölge","Sert budama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#2A4A2E"}},
 {"id":"salkimsogut","name":"Salkım söğüt","latin":"Salix babylonica","aliases":["salkım söğüt","söğüt","ağlayan söğüt","weeping willow"],"kind":"Ağaç","blurb":"Yere kadar sarkan ince dallarıyla su kenarlarının hüzünlü ve zarif ağacı.","colors":[{"n":"Açık yeşil","hex":"#8ABA5A","m":"hüzün ve zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Bol; nemli toprak sever"],"soil":"Nemli, verimli toprak","temp":"−20–35 °C","humidity":"Yüksek","feed":"Gerekmez"},"good":["Havuz ve dere kenarı","Geniş bahçe","Kışın kuru dalları almak"],"bad":["Boru, kuyu ve binaya yakın dikim (kökleri suyu arar)","Kurak yer","Dar alan"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#8ABA5A"}},
 {"id":"ginkgo","name":"Ginkgo","latin":"Ginkgo biloba","aliases":["ginkgo","mabet ağacı","yelpaze ağacı","maidenhair tree"],"kind":"Ağaç","blurb":"Dinozorlardan beri değişmeden yaşayan, yelpaze yapraklı ve sonbaharda altın sarısına dönen ağaç.","colors":[{"n":"Yeşil","hex":"#6AA04A","m":"uzun ömür ve umut"},{"n":"Altın sarısı","hex":"#F2C21E","m":"dayanıklılık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağacı düzenli; yerleşince kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−30–35 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Erkek ağaç seçmek (dişinin meyvesi kötü kokar)","Sokak ve bahçe","Gençken düzenli su"],"bad":["Dişi ağaç (kokulu meyve)","Islak toprak","Ağır gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; dişi ağacın meyve etini ve çiğ tohumlarını yemesine izin verme.","shape":{"t":"tree","center":"#F2C21E"}},
 {"id":"sedir","name":"Sedir","latin":"Cedrus libani","aliases":["sedir","Toros sediri","Lübnan sediri","cedar"],"kind":"İğne yapraklı ağaç","blurb":"Kat kat yayılan yatay dallarıyla Toros dağlarının görkemli, kokulu ve dayanıklı ağacı.","colors":[{"n":"Mavi yeşil","hex":"#4A6A5A","m":"asalet ve güç"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Genç ağacı düzenli; sonra kurakta"],"soil":"Derin, iyi drene olan toprak","temp":"−25–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Geniş bahçe","Gençken kazık","Kurak yazda derin sulama"],"bad":["Dar alan","Islak toprak","Tepe sürgününü kesmek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#4A6A5A"}},
 {"id":"bahcebambusu","name":"Bahçe bambusu","latin":"Phyllostachys aurea","aliases":["bahçe bambusu","bambu","altın bambu","phyllostachys"],"kind":"Bahçe bitkisi","blurb":"Hışırdayan sık sapları ve ince yapraklarıyla perde oluşturan, çok hızlı büyüyen gerçek bambu.","colors":[{"n":"Yeşil","hex":"#6AAA4A","m":"esneklik ve güç"},{"n":"Altın sarısı sap","hex":"#D6B84A","m":"bereket"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[3,"Düzenli; kurutma"],"soil":"Verimli, nemli toprak","temp":"−15–35 °C","humidity":"Orta","feed":"Baharda azotlu gübre"},"good":["Kök engeli ile dikmek (yayılır)","Büyük saksıda perde","Yaşlı sapları dipten kesmek"],"bad":["Kök engelsiz bahçeye dikim","Kuruyan saksı","Sert rüzgâr"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#6AAA4A"}},
 {"id":"sogan","name":"Soğan","latin":"Allium cepa","aliases":["soğan","kuru soğan","taze soğan","onion"],"kind":"Sebze","blurb":"Arpacıktan kolayca yetişen mutfak sebzesi; saksıda taze soğan olarak birkaç haftada hazırdır.","colors":[{"n":"Sarı","hex":"#D9A441","m":"bereket"},{"n":"Kırmızı","hex":"#9B2F55","m":"güç"},{"n":"Beyaz","hex":"#F4F1E6","m":"sadelik"}],"care":{"light":[3,"Günde 6+ saat güneş"],"water":[2,"Toprak üstü kurudukça; hasada yakın kes"],"soil":"Gevşek, süzek, taşsız toprak","temp":"−5–28 °C","humidity":"Düşük–orta","feed":"Dikimde kompost yeter"},"good":["Arpacığı sivri ucu yukarı dikmek","Yabani otu sık temizlemek","Saksıda taze soğan için sık dikim"],"bad":["Su tutan toprak","Taze gübre","Hasada yakın sulamak"],"toxic":"Kedi ve köpekler için zehirlidir; çiğ de pişmiş de olsa kansızlığa yol açar.","shape":{"t":"tree","center":"#D9A441"}},
 {"id":"sarimsak","name":"Sarımsak","latin":"Allium sativum","aliases":["sarımsak","sarmısak","garlic"],"kind":"Sebze","blurb":"Sonbaharda dikilen tek dişten yazın koca bir baş veren, bakımı en kolay sebzelerden.","colors":[{"n":"Beyaz","hex":"#F3EFE4","m":"korunma"},{"n":"Mor","hex":"#9A7AA8","m":"güç"}],"care":{"light":[3,"Tam güneş"],"water":[2,"İlkbaharda düzenli; yapraklar sararınca kes"],"soil":"Süzek, verimli toprak","temp":"−10–28 °C","humidity":"Düşük–orta","feed":"İlkbahar başında kompost"},"good":["En iri dişleri dikmek","5 cm derine, sivri ucu yukarı","Malç"],"bad":["Su tutan toprak","Market sarımsağını dikmek; filizlenmesi engellenmiş olabilir","Aynı yere üst üste dikim"],"toxic":"Kedi ve köpekler için zehirlidir; soğandan da güçlüdür ve kansızlığa yol açar.","shape":{"t":"tree","center":"#F3EFE4"}},
 {"id":"patates","name":"Patates","latin":"Solanum tuberosum","aliases":["patates","potato","kumpir"],"kind":"Sebze","blurb":"Derin saksıda, hatta çuvalda bile yetişen yumrulu sebze; beyaz ve mor çiçekleri de güzeldir.","colors":[{"n":"Beyaz (çiçek)","hex":"#F2F0F4","m":"tokluk"},{"n":"Mor (çiçek)","hex":"#8C78BC","m":"bolluk"}],"care":{"light":[3,"Günde 6+ saat güneş"],"water":[2,"Düzenli; çiçeklenmede aksatma"],"soil":"Gevşek, hafif asidik, kompostlu","temp":"15–24 °C","humidity":"Orta","feed":"Dikimde kompost, boğaz doldurunca bir kez daha"},"good":["Boylandıkça gövdeye toprak doldurmak","Derin saksı ya da çuval","Sertifikalı tohumluk"],"bad":["Işık gören yumru yeşerir ve zehirlenir","Domatesle yan yana dikim","Göllenen su"],"toxic":"Yeşil kısımları, filizi ve yeşermiş yumrusu solanin içerir; insan, kedi ve köpek için zehirlidir.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"bezelye","name":"Bezelye","latin":"Pisum sativum","aliases":["bezelye","araka","pea"],"kind":"Sebze","blurb":"Serin havayı seven, filesine tırmanan tatlı sebze; çocuklarla yetiştirmek için de uygundur.","colors":[{"n":"Beyaz (çiçek)","hex":"#F5F4EE","m":"masumiyet"},{"n":"Yeşil","hex":"#7DB04A","m":"tazelik"}],"care":{"light":[3,"Tam güneş ya da hafif gölge"],"water":[2,"Düzenli; çiçekte ve bakla doldururken aksatma"],"soil":"Süzek, nötr toprak","temp":"−3–24 °C","humidity":"Orta","feed":"Az; kendi azotunu bağlar"},"good":["File ya da çalı destek","Erken ekim","Sık toplamak"],"bad":["Yaz sıcağı","Fazla azotlu gübre","Göllenen su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#F4E9A8"}},
 {"id":"bakla","name":"Bakla","latin":"Vicia faba","aliases":["bakla","iç bakla","fava","broad bean"],"kind":"Sebze","blurb":"Kışı dışarıda geçirip baharda siyah benekli beyaz çiçekler açan, toprağı zenginleştiren sebze.","colors":[{"n":"Beyaz-siyah","hex":"#EFEDEA","m":"sabır"},{"n":"Yeşil","hex":"#86B052","m":"tazelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Çiçekte ve bakla bağlarken düzenli"],"soil":"Ağırca, verimli toprak","temp":"−5–25 °C","humidity":"Orta","feed":"Az; azot bağlar"},"good":["Sonbahar ekimi","Tepeyi koparıp yaprak bitini azaltmak","Destek ipi"],"bad":["Yaz sıcağı","Kuraklık","Yaprak bitini görmezden gelmek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#2A2A2A"}},
 {"id":"bamya","name":"Bamya","latin":"Abelmoschus esculentus","aliases":["bamya","okra"],"kind":"Sebze","blurb":"Ebegümeciyle akraba, krem rengi iri çiçekler açan sıcak iklim sebzesi.","colors":[{"n":"Krem (çiçek)","hex":"#F5EBB8","m":"zarafet"},{"n":"Yeşil","hex":"#7CA84E","m":"tazelik"}],"care":{"light":[3,"Tam güneş, sıcak köşe"],"water":[2,"Haftada bir derin sulama"],"soil":"Süzek, verimli toprak","temp":"20–35 °C","humidity":"Orta","feed":"Ayda bir dengeli gübre"},"good":["Tohumu bir gece ıslatmak","İki günde bir küçükken toplamak","Eldivenle hasat"],"bad":["Soğuk toprak","Kök zedeleyen şaşırtma","İrileşip odunlaşan meyve"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#6B1F3A"}},
 {"id":"lahana","name":"Lahana","latin":"Brassica oleracea","aliases":["lahana","kara lahana","beyaz lahana","cabbage"],"kind":"Sebze","blurb":"Sonbahar ve kışın serininde lezzetlenen, soğuğa dayanıklı yaprak sebzesi.","colors":[{"n":"Yeşil","hex":"#8DB56B","m":"bereket"},{"n":"Mor","hex":"#6E3F78","m":"bolluk"}],"care":{"light":[3,"Günde 6 saat güneş"],"water":[3,"Toprağı hep nemli tut"],"soil":"Verimli, nötr, ağırca toprak","temp":"−8–24 °C","humidity":"Orta","feed":"3–4 haftada bir azotlu gübre"},"good":["Tül örterek kelebekten korumak","Geniş dikim aralığı","Her yıl yer değiştirmek"],"bad":["Kuruyup sonra bol sulamak (baş çatlar)","Kelebek tırtılı","Yaz sıcağı"],"toxic":"Kedi ve köpeklerde çok yenirse gaz ve mide rahatsızlığı yapabilir.","shape":{"t":"tree","center":"#8DB56B"}},
 {"id":"pirasa","name":"Pırasa","latin":"Allium porrum","aliases":["pırasa","leek"],"kind":"Sebze","blurb":"Kış ortasında bile topraktan taze sökülebilen, az sorunlu kış sebzesi.","colors":[{"n":"Yeşil-beyaz","hex":"#BFD8A8","m":"dayanıklılık"},{"n":"Mor (çiçek)","hex":"#A58BC0","m":"zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Düzenli, derin"],"soil":"Derin, kompostlu toprak","temp":"−10–25 °C","humidity":"Orta","feed":"Ayda bir azotlu gübre"},"good":["Derin çukura dikmek","Beyaz kısım için boğaz doldurmak","Kışa toprakta bırakmak"],"bad":["Taşlı toprak","Kuraklık","Soğanla aynı yere ekim"],"toxic":"Kedi ve köpekler için zehirlidir; kansızlığa yol açar.","shape":{"t":"tree","center":"#BFD8A8"}},
 {"id":"kereviz","name":"Kereviz","latin":"Apium graveolens","aliases":["kereviz","kök kereviz","sap kereviz","celery"],"kind":"Sebze","blurb":"Kökü, sapı ve yaprağı kullanılan, neme düşkün kokulu sebze.","colors":[{"n":"Yeşil","hex":"#86B45C","m":"tazelik"},{"n":"Krem (kök)","hex":"#EADFC4","m":"sadelik"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[3,"Hiç kurutma"],"soil":"Kompostu bol, nem tutan toprak","temp":"−2–24 °C","humidity":"Orta–yüksek","feed":"2–3 haftada bir"},"good":["Malç","Fideyle başlamak","Dış saplardan toplamak"],"bad":["Kuruluk (sap acılaşır)","Yaz sıcağı","Fakir toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#86B45C"}},
 {"id":"pancar","name":"Pancar","latin":"Beta vulgaris","aliases":["pancar","kırmızı pancar","pazı","beetroot"],"kind":"Sebze","blurb":"Hem kökü hem yaprağı yenen, saksıda da kolay sebze; pazı da aynı türdendir.","colors":[{"n":"Bordo","hex":"#7A1C3F","m":"canlılık"},{"n":"Sarı","hex":"#E0A92E","m":"neşe"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Düzenli"],"soil":"Gevşek, nötr toprak","temp":"−3–25 °C","humidity":"Orta","feed":"Ekimde kompost"},"good":["Fideleri 8–10 cm'ye seyreltmek","Tenis topu büyüklüğünde sökmek","Genç yaprağı salataya"],"bad":["Düzensiz sulama","Taşlı toprak","Asitli toprak"],"toxic":"Yaprağı çözünür oksalat içerir; kedi ve köpekler çok yerse böbreğe zarar verebilir.","shape":{"t":"tree","center":"#7A1C3F"}},
 {"id":"enginar","name":"Enginar","latin":"Cynara cardunculus","aliases":["enginar","artichoke","cynara"],"kind":"Sebze","blurb":"Gümüşi yaprakları ve mor devedikeni çiçeğiyle süs bitkisi kadar güzel, çok yıllık sebze.","colors":[{"n":"Mor","hex":"#7A5CC0","m":"umut"},{"n":"Yeşil","hex":"#8FA97E","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"İlkbaharda bol, yazın az"],"soil":"Derin, verimli, süzek","temp":"−5–28 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["1 metre aralık","Tomurcuğu açılmadan kesmek","Kışın kökü malçlamak"],"bad":["Kışın su tutan toprak","Dar saksı","Sert don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#7A5CC0"}},
 {"id":"misir","name":"Mısır","latin":"Zea mays","aliases":["mısır","tatlı mısır","süt mısır","corn"],"kind":"Sebze","blurb":"Rüzgârla tozlaşan, bu yüzden tek sıra değil küme hâlinde ekilen uzun boylu yaz bitkisi.","colors":[{"n":"Sarı","hex":"#F2C230","m":"bereket"},{"n":"Mor","hex":"#5A3A6E","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Püskül ve koçan döneminde bol"],"soil":"Verimli, derin toprak","temp":"18–33 °C","humidity":"Orta","feed":"3 haftada bir azotlu gübre"},"good":["En az 4×4 küme ekim","Püskül kahverengileşince toplamak","Dibine toprak doldurmak"],"bad":["Tek sıra ekim (boş koçan)","Susuzluk","Dar saksı"],"toxic":"Bitki kedi ve köpekler için zehirli bilinmez; ama koçanı yutan köpekte bağırsak tıkanır.","shape":{"t":"tree","center":"#F2C230"}},
 {"id":"karpuz","name":"Karpuz","latin":"Citrullus lanatus","aliases":["karpuz","watermelon"],"kind":"Meyve","blurb":"Geniş yer, bol güneş ve sıcak isteyen yazın simgesi; küçük çeşitleri filede de büyür.","colors":[{"n":"Kırmızı","hex":"#D9404F","m":"yaz sevinci"},{"n":"Sarı (çiçek)","hex":"#F2CF4A","m":"neşe"}],"care":{"light":[3,"Günde 8 saat güneş"],"water":[2,"Derin ve düzenli; olgunlaşırken azalt"],"soil":"Kumlu, sıcak, kompostlu","temp":"20–35 °C","humidity":"Düşük–orta","feed":"Meyve tutunca potasyumlu"},"good":["Arıların gelmesi için çiçekli komşu","Meyvenin altına saman","Bitki başına 2–3 meyve"],"bad":["Soğuk toprak","Yaprağı ıslatmak","Olgunlaşırken bol su (tatsızlaşır)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#F2CF4A"}},
 {"id":"kavun","name":"Kavun","latin":"Cucumis melo","aliases":["kavun","kırkağaç","melon"],"kind":"Meyve","blurb":"Olgunlaştığını kokusuyla haber veren, sıcak ve kuru havada tatlanan yaz meyvesi.","colors":[{"n":"Sarı","hex":"#EFC84A","m":"tatlılık"},{"n":"Turuncu","hex":"#F0A050","m":"sıcaklık"}],"care":{"light":[3,"Günde 8 saat güneş"],"water":[2,"Düzenli; olgunlaşırken azalt"],"soil":"Süzek, sıcak, kompostlu","temp":"20–34 °C","humidity":"Düşük","feed":"Meyve tutunca potasyumlu"},"good":["Uç alıp yan sürgün teşviki","Filede küçük çeşitler","Meyvenin altına karton ya da saman"],"bad":["Külleme","Soğuk gece","Fazla su"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#EFC84A"}},
 {"id":"semizotu","name":"Semizotu","latin":"Portulaca oleracea","aliases":["semizotu","pirpirim","temizlik otu","purslane"],"kind":"Sebze","blurb":"Etli yaprakları yoğurtla sevilen, sıcakta bile hızla büyüyen yaz yeşilliği.","colors":[{"n":"Yeşil","hex":"#76A850","m":"tazelik"},{"n":"Sarı (çiçek)","hex":"#F2D44A","m":"neşe"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak kurudukça"],"soil":"Her toprak; süzek","temp":"15–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Üç haftada bir yeniden ekmek","Çiçeklenmeden biçmek","Geniş, sığ saksı"],"bad":["Soğuk","Göllenen su","Geç hasat"],"toxic":"Çözünür oksalat içerir; kedi ve köpekler çok yerse salya, titreme ve böbrek sorunu yapabilir.","shape":{"t":"tree","center":"#F2D44A"}},
 {"id":"kiraz","name":"Kiraz","latin":"Prunus avium","aliases":["kiraz","napolyon kirazı","cherry"],"kind":"Ağaç / meyve","blurb":"Nisanda bembeyaz açan, haziranda ilk meyveleri veren ağaç; çoğu çeşit yanında tozlayıcı ister.","colors":[{"n":"Beyaz (çiçek)","hex":"#FBF6F4","m":"yenilenme"},{"n":"Kırmızı (meyve)","hex":"#A3152F","m":"tatlı başlangıç"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Meyve büyürken düzenli"],"soil":"Derin, süzek toprak","temp":"−20–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Uyumlu ikinci çeşit","Kuş ağı","Yaz sonunda kuru havada budama"],"bad":["Kışın yağışlı havada budama","Su tutan toprak","Tek başına kısır çeşit"],"toxic":"Meyve çekirdeği, yaprağı ve dalı siyanür açığa çıkarabilen maddeler içerir; kedi ve köpekler için zehirlidir. Olgun etli kısmı yenir.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"visne","name":"Vişne","latin":"Prunus cerasus","aliases":["vişne","sour cherry"],"kind":"Ağaç / meyve","blurb":"Kirazdan küçük ve dayanıklı; çoğu çeşidi tek başına meyve verir.","colors":[{"n":"Beyaz (çiçek)","hex":"#FBF7F4","m":"saflık"},{"n":"Koyu kırmızı (meyve)","hex":"#7E0F28","m":"canlılık"}],"care":{"light":[3,"Güneş; hafif gölgeye dayanır"],"water":[2,"Meyve döneminde düzenli"],"soil":"Süzek toprak","temp":"−25–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Küçük bahçeye uygun","Hasattan sonra budama","Kuş ağı"],"bad":["Su tutan toprak","Kış budaması","Monilya hastalığında kuru dalı bırakmak"],"toxic":"Meyve çekirdeği, yaprağı ve dalı siyanür açığa çıkarabilen maddeler içerir; kedi ve köpekler için zehirlidir. Olgun etli kısmı yenir.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"seftali","name":"Şeftali","latin":"Prunus persica","aliases":["şeftali","nektarin","peach"],"kind":"Ağaç / meyve","blurb":"Pembe çiçekleriyle baharı erken karşılayan, dikimden 2–3 yıl sonra meyve veren ağaç.","colors":[{"n":"Pembe (çiçek)","hex":"#F2A0B8","m":"uzun ömür"},{"n":"Turuncu (meyve)","hex":"#F0A15E","m":"tatlılık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Haftada bir derin sulama"],"soil":"Kumlu, süzek toprak","temp":"−15–35 °C","humidity":"Orta","feed":"İlkbahar ve haziranda"},"good":["Her yıl budama","Meyve seyreltme","Bodur çeşit büyük saksıda da olur"],"bad":["Yaprak kıvırcıklığını ilaçsız bırakmak","Su tutan toprak","Budamamak"],"toxic":"Meyve çekirdeği, yaprağı ve dalı siyanür açığa çıkarabilen maddeler içerir; kedi ve köpekler için zehirlidir. Olgun etli kısmı yenir.","shape":{"t":"tree","center":"#E05A7A"}},
 {"id":"kayisi","name":"Kayısı","latin":"Prunus armeniaca","aliases":["kayısı","zerdali","malatya kayısısı","apricot"],"kind":"Ağaç / meyve","blurb":"Malatya'nın simgesi; martta açtığı için geç dondan en çok etkilenen meyvelerden.","colors":[{"n":"Açık pembe (çiçek)","hex":"#F8DDE2","m":"umut"},{"n":"Turuncu (meyve)","hex":"#F0A03C","m":"bereket"}],"care":{"light":[3,"Tam güneş, rüzgârsız yer"],"water":[1,"Kuraklığa dayanır; meyvede birkaç derin sulama"],"soil":"Kireçli, süzek toprak","temp":"−20–38 °C","humidity":"Düşük","feed":"İlkbaharda kompost"},"good":["Yamaca dikim (don çukurundan uzak)","Yaz sonu budama","Kuru yaz"],"bad":["Don çukuru","Fazla su","Nemli ilkbahar"],"toxic":"Meyve çekirdeği, yaprağı ve dalı siyanür açığa çıkarabilen maddeler içerir; kedi ve köpekler için zehirlidir. Olgun etli kısmı yenir.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"erik","name":"Erik","latin":"Prunus domestica","aliases":["erik","mürdüm eriği","can eriği","plum"],"kind":"Ağaç / meyve","blurb":"Ekşi yeşilinden tatlı mürdümüne kadar çeşidi bol, bakımı kolay meyve ağacı.","colors":[{"n":"Beyaz (çiçek)","hex":"#FAF8F2","m":"dayanıklılık"},{"n":"Mor (meyve)","hex":"#5B3A7E","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın haftada bir"],"soil":"Çoğu toprak; süzek","temp":"−20–33 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Meyve seyreltme","Yaz budaması","Bazı çeşitlere tozlayıcı"],"bad":["Aşırı yükle dal kırılması","Su tutan toprak","Kış budaması"],"toxic":"Meyve çekirdeği, yaprağı ve dalı siyanür açığa çıkarabilen maddeler içerir; kedi ve köpekler için zehirlidir. Olgun etli kısmı yenir.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"armut","name":"Armut","latin":"Pyrus communis","aliases":["armut","deveci","pear"],"kind":"Ağaç / meyve","blurb":"Beyaz çiçekli, uzun ömürlü ağaç; meyvesi dalda değil toplandıktan sonra olgunlaşır.","colors":[{"n":"Beyaz (çiçek)","hex":"#FAF8F3","m":"rahatlık"},{"n":"Yeşil-sarı (meyve)","hex":"#C9C94E","m":"uzun ömür"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın derin sulama"],"soil":"Derin, nemli ama süzek","temp":"−25–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Uyumlu ikinci çeşit","Duvara yaslayarak yetiştirme","Meyveyi sert toplamak"],"bad":["Ateş yanıklığında hasta dalı bırakmak","Fazla azot","Dalda olgunlaştırmak (içi unlanır)"],"toxic":"Çekirdekleri az miktarda siyanür açığa çıkarabilir; meyve eti kedi ve köpek için tehlikeli değildir.","shape":{"t":"tree","center":"#B0304A"}},
 {"id":"ayva","name":"Ayva","latin":"Cydonia oblonga","aliases":["ayva","quince"],"kind":"Ağaç / meyve","blurb":"Mayısta iri açık pembe çiçekler, ekimde mis kokulu sarı meyveler veren küçük ağaç.","colors":[{"n":"Açık pembe (çiçek)","hex":"#F7DDE2","m":"sevgi"},{"n":"Sarı (meyve)","hex":"#E8C83A","m":"bereket"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın düzenli"],"soil":"Nem tutan, verimli","temp":"−20–33 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Tek ağaç yeter; kendine verimli","Küçük bahçeye uygun","Meyveyi serin yerde saklamak"],"bad":["Ateş yanıklığı","Kuraklıkta bırakmak","Sert rüzgâr"],"toxic":"Çekirdekleri siyanür açığa çıkarabilir; kedi ve köpeğe verme.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"portakal","name":"Portakal ağacı","latin":"Citrus sinensis","aliases":["portakal","finike","orange"],"kind":"Meyve ağacı (saksı)","blurb":"Kokulu beyaz çiçeği ve kış boyu dalda duran meyvesiyle ılık bölgelerin ağacı; saksıda da yaşar.","colors":[{"n":"Beyaz (çiçek)","hex":"#FBF9F1","m":"masumiyet ve evlilik"},{"n":"Turuncu (meyve)","hex":"#F08A1E","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kuruyunca derin"],"soil":"Hafif asidik, süzek","temp":"−2–35 °C","humidity":"Orta","feed":"Mart–eylül arası turunçgil gübresi"},"good":["Bodur anaçlı saksı fidanı","Rüzgârsız, güneye bakan duvar","Kışın aydınlık, serin oda"],"bad":["Don","Kireçli su (yaprak sararır)","Göllenen su"],"toxic":"Kabuk ve yapraktaki yağlar kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"tree","center":"#F2C230"}},
 {"id":"mandalina","name":"Mandalina ağacı","latin":"Citrus reticulata","aliases":["mandalina","satsuma","bodrum mandalinası","mandarin"],"kind":"Meyve ağacı (saksı)","blurb":"Turunçgillerin soğuğa en dayanıklılarından; kompakt boyuyla saksıya da uygundur.","colors":[{"n":"Beyaz (çiçek)","hex":"#FBF9F1","m":"saflık"},{"n":"Turuncu (meyve)","hex":"#F29425","m":"şans"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kuruyunca"],"soil":"Hafif asidik, süzek","temp":"−4–34 °C","humidity":"Orta","feed":"Mart–eylül arası turunçgil gübresi"},"good":["Geniş saksı","Güneye bakan duvar","Meyveyi makasla kesmek"],"bad":["Sert don","Kireçli su","Kuru kalorifer havası"],"toxic":"Kabuk ve yapraktaki yağlar kedi ve köpeklerde mide rahatsızlığı yapabilir.","shape":{"t":"tree","center":"#F2C230"}},
 {"id":"bogurtlen","name":"Böğürtlen","latin":"Rubus fruticosus","aliases":["böğürtlen","blackberry"],"kind":"Çalı / meyve","blurb":"Çit boyunca uzanan dalları yaz sonunda siyah meyveyle dolan, çok kolay çalı.","colors":[{"n":"Beyaz-pembe (çiçek)","hex":"#F6E4EA","m":"koruma"},{"n":"Siyah (meyve)","hex":"#2E1A33","m":"bolluk"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[2,"Meyve döneminde düzenli"],"soil":"Nem tutan, hafif asidik","temp":"−20–30 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Dikensiz çeşit","Tele bağlamak","Meyve veren dalı hasattan sonra kesmek"],"bad":["Başıboş bırakmak (yayılır)","Kireçli toprak","Kuraklık"],"toxic":"Meyvesi kedi ve köpekler için zehirsiz kabul edilir; dikenlere dikkat.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"findik","name":"Fındık","latin":"Corylus avellana","aliases":["fındık","hazelnut"],"kind":"Çalı / meyve","blurb":"Karadeniz'in simgesi; kışın sarı püsküller sarkıtan, çok gövdeli büyük çalı.","colors":[{"n":"Sarı (püskül)","hex":"#DDC45A","m":"bilgelik"},{"n":"Kahverengi (meyve)","hex":"#A8713F","m":"bereket"}],"care":{"light":[2,"Güneş ya da yarı gölge"],"water":[2,"Yazın düzenli"],"soil":"Verimli, süzek","temp":"−20–30 °C","humidity":"Orta–yüksek","feed":"İlkbaharda kompost"},"good":["İki farklı çeşit (tozlaşma)","Dip sürgünlerini temizlemek","Nemli ılıman iklim"],"bad":["Kuru sıcak","Tek çeşit dikim","Göllenen su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#DDC45A"}},
 {"id":"antepfistigi","name":"Antep fıstığı","latin":"Pistacia vera","aliases":["antep fıstığı","şam fıstığı","pistachio"],"kind":"Ağaç / meyve","blurb":"Kurak ve sıcak yazın ağacı; meyve için bir erkek ve bir dişi ağaç gerekir.","colors":[{"n":"Yeşil (iç)","hex":"#9BB24A","m":"bolluk"},{"n":"Pembe (salkım)","hex":"#D98A96","m":"bereket"}],"care":{"light":[3,"Tam güneş, uzun sıcak yaz"],"water":[1,"Kuraklığa çok dayanıklı"],"soil":"Kireçli, derin, süzek","temp":"−15–42 °C","humidity":"Düşük","feed":"İlkbaharda az"},"good":["Erkek ve dişi ağaç","Sabır: 6–8 yıl","Kuru iklim"],"bad":["Nemli bölge","Su tutan toprak","Fazla sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#D98A96"}},
 {"id":"kestane","name":"Kestane","latin":"Castanea sativa","aliases":["kestane","chestnut"],"kind":"Ağaç / meyve","blurb":"Haziranda krem püsküller, sonbaharda dikenli kabuklar içinde meyve veren görkemli orman ağacı.","colors":[{"n":"Krem (çiçek)","hex":"#EFE6BE","m":"adalet"},{"n":"Kahverengi (meyve)","hex":"#7A4527","m":"bolluk"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Genç ağaca yazın düzenli"],"soil":"Asidik, derin, süzek","temp":"−20–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Geniş alan","İki ağaç","Kireçsiz toprak"],"bad":["Kireçli toprak","Su tutan toprak","Kestane kanseri olan dalı bırakmak"],"toxic":"ASPCA, yakın akrabası Amerikan kestanesini kedi ve köpekler için zehirsiz sayar. Benzeyen atkestanesi ise zehirlidir; karıştırma.","shape":{"t":"tree","center":"#EFE6BE"}},
 {"id":"yenidunya","name":"Yeni dünya","latin":"Eriobotrya japonica","aliases":["yeni dünya","malta eriği","loquat"],"kind":"Ağaç / meyve","blurb":"Sonbaharda açıp ilkbaharda ilk meyveyi veren, iri yapraklı her dem yeşil Akdeniz ağacı.","colors":[{"n":"Krem (çiçek)","hex":"#F1E9CF","m":"tatlı bekleyiş"},{"n":"Turuncu (meyve)","hex":"#F0A848","m":"bereket"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Meyve büyürken düzenli"],"soil":"Süzek, verimli","temp":"−6–35 °C","humidity":"Orta","feed":"İlkbahar ve sonbaharda"},"good":["Kışı ılık bölge","Hasattan sonra budama","Meyve seyreltme"],"bad":["Çiçekte don","Su tutan toprak","Soğuk rüzgâr"],"toxic":"Çekirdekleri siyanür açığa çıkarabilir; kedi ve köpeğe verme.","shape":{"t":"tree","center":"#F1E9CF"}},
 {"id":"kizilcik","name":"Kızılcık","latin":"Cornus mas","aliases":["kızılcık","cornelian cherry"],"kind":"Ağaç / meyve","blurb":"Şubat sonunda yapraksız dallarda sarı açan, yaz sonunda ekşi kırmızı meyve veren dayanıklı ağaççık.","colors":[{"n":"Sarı (çiçek)","hex":"#EBCB3C","m":"dayanıklılık"},{"n":"Kırmızı (meyve)","hex":"#B3202E","m":"sağlık dileği"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[1,"Yerleşince az"],"soil":"Kireçli dahil çoğu toprak","temp":"−25–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["İki ağaçla bol meyve","Çit olarak","Meyveyi dökülünce toplamak"],"bad":["Su tutan toprak","Sert budama","Sabırsızlık: meyve 4–5 yılda"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#EBCB3C"}},
 {"id":"kusburnu","name":"Kuşburnu","latin":"Rosa canina","aliases":["kuşburnu","yabani gül","itburnu","dog rose","rosehip"],"kind":"Çalı / şifalı","blurb":"Haziranda açık pembe yalınkat güller, sonbaharda kırmızı meyveler veren yabani gül.","colors":[{"n":"Açık pembe (çiçek)","hex":"#F6C9D6","m":"sade sevgi"},{"n":"Kırmızı (meyve)","hex":"#C2311F","m":"canlılık"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[1,"Yerleşince az"],"soil":"Her toprak; süzek","temp":"−25–32 °C","humidity":"Düşük–orta","feed":"Gerekmez"},"good":["Yaban hayatı çiti","Meyveyi ilk ayazdan sonra toplamak","Eldiven"],"bad":["Dar alan","Çiçekten sonra budama (meyve olmaz)","Gölge"],"toxic":"Evcil hayvanlar için zehirsiz kabul edilir; dikenlere ve meyvenin içindeki tüylere dikkat.","shape":{"t":"rose","center":"#F2D04A"}},
 {"id":"mango","name":"Mango","latin":"Mangifera indica","aliases":["mango"],"kind":"Meyve ağacı / ev bitkisi","blurb":"Çekirdekten kolay çimlenen tropik ağaç; evde yaprak bitkisi olarak yaşar, meyve vermesi zordur.","colors":[{"n":"Kızıl yeşil","hex":"#8A7A3C","m":"bolluk"},{"n":"Turuncu (meyve)","hex":"#F0A030","m":"sevgi"}],"care":{"light":[3,"En aydınlık pencere, yazın balkon"],"water":[2,"Toprak üstü kuruyunca"],"soil":"Süzek, kompostlu","temp":"15–35 °C","humidity":"Orta–yüksek","feed":"İlkbahar–yaz ayda bir"},"good":["Çekirdeği kabuğundan çıkarıp dikmek","Uç alarak dallandırmak","Alanya–Gazipaşa'da bahçe"],"bad":["10 °C altı","Soğuk ıslak toprak","Kuru kalorifer havası"],"toxic":"Özsuyu cildi ve ağzı tahriş edebilir; çekirdeği köpekte bağırsak tıkar.","shape":{"t":"tree","center":"#F0A030"}},
 {"id":"ejdermeyvesi","name":"Ejder meyvesi","latin":"Selenicereus undatus","aliases":["ejder meyvesi","pitaya","dragon fruit"],"kind":"Kaktüs / meyve","blurb":"Gece açan dev beyaz çiçekleri ve pembe meyvesiyle tırmanıcı kaktüs; Akdeniz seralarında yetişir.","colors":[{"n":"Beyaz (çiçek)","hex":"#FAF7EA","m":"gece güzelliği"},{"n":"Pembe (meyve)","hex":"#E0367E","m":"cesaret"}],"care":{"light":[3,"Bol ışık; yakıcı öğlede hafif gölge"],"water":[2,"Yazın düzenli, kışın çok az"],"soil":"Kaktüs toprağı + kompost","temp":"10–35 °C","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Sağlam direk","Çelikle kolay çoğaltma","Çiçek gecesi elle tozlama"],"bad":["Don","Göllenen su","Küçük, devrilen saksı"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; dikenlere dikkat.","shape":{"t":"tree","center":"#F2E27A"}},
 {"id":"akasya","name":"Yalancı akasya","latin":"Robinia pseudoacacia","aliases":["yalancı akasya","akasya","ak akasya","black locust"],"kind":"Ağaç","blurb":"Mayısta bal kokulu beyaz salkımlarla dolan, akasya balının kaynağı hızlı büyüyen ağaç.","colors":[{"n":"Beyaz","hex":"#FAF8EE","m":"gizli sevgi"},{"n":"Pembe","hex":"#E8A8C0","m":"zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kuraklığa dayanıklı"],"soil":"Fakir toprakta bile","temp":"−25–38 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Erozyonlu yamaç","Arılar için","Geniş alan"],"bad":["Küçük bahçe (kök sürgünü verir)","Rüzgâr altında gevrek dal","Hayvan otlağı yanı"],"toxic":"Kabuğu, yaprağı ve tohumu insan, at, kedi ve köpek için zehirlidir.","shape":{"t":"tree","center":"#F2E9B0"}},
 {"id":"atkestanesi","name":"At kestanesi","latin":"Aesculus hippocastanum","aliases":["at kestanesi","atkestanesi","horse chestnut"],"kind":"Ağaç","blurb":"Mayısta mum gibi dikilen beyaz çiçekleriyle parkların büyük gölge ağacı; meyvesi yenmez.","colors":[{"n":"Beyaz","hex":"#F8F3E8","m":"görkem"},{"n":"Pembe","hex":"#D9718A","m":"canlılık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Yazın kuraklıkta sula"],"soil":"Derin, nem tutan","temp":"−25–32 °C","humidity":"Orta","feed":"Genç ağaca kompost"},"good":["Büyük bahçe ve park","Sonbaharda dökülen yaprağı toplamak","Serin yaz"],"bad":["Küçük bahçe","Sıcak kaldırım","Meyvesini yemek"],"toxic":"Tohumu, yaprağı ve kabuğu zehirlidir; insan, kedi ve köpekte kusma ve titreme yapar.","shape":{"t":"tree","center":"#E8C04A"}},
 {"id":"hus","name":"Huş ağacı","latin":"Betula pendula","aliases":["huş","huş ağacı","ak huş","birch"],"kind":"Ağaç","blurb":"Beyaz gövdesi ve titreyen ince yapraklarıyla kışın bile güzel, zarif bir ağaç.","colors":[{"n":"Beyaz (gövde)","hex":"#F1EEE6","m":"yeni başlangıç"},{"n":"Sarı (sonbahar)","hex":"#E6BE3E","m":"ışık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Yazın düzenli; kuraklığı sevmez"],"soil":"Hafif asidik, nemli","temp":"−35–28 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Üçlü grup dikimi","Serin iklim","Yaz sonu budama"],"bad":["Sıcak, kuru bölge","İlkbaharda budama (özsuyu akar)","Bina dibi"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#DDC45A"}},
 {"id":"karacam","name":"Karaçam","latin":"Pinus nigra","aliases":["karaçam","kara çam","black pine"],"kind":"İğne yapraklı ağaç","blurb":"Anadolu dağlarının koyu yeşil çamı; soğuğa, kuraklığa ve rüzgâra dayanıklıdır.","colors":[{"n":"Koyu yeşil","hex":"#2F5238","m":"dayanıklılık"},{"n":"Kahverengi (kozalak)","hex":"#8A6142","m":"kalıcılık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Yerleşince gerekmez"],"soil":"Kireçli dahil süzek toprak","temp":"−30–35 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Rüzgâr perdesi","Tüplü genç fidan","Geniş alan"],"bad":["Gölge","Su tutan toprak","Çam kese böceğini elle tutmak"],"toxic":"İğneleri kedi ve köpekte mideyi tahriş edebilir. Çam kese böceği tırtılı ise köpekler için çok tehlikelidir.","shape":{"t":"tree","center":"#8A6142"}},
 {"id":"ladin","name":"Ladin","latin":"Picea abies","aliases":["ladin","avrupa ladini","yılbaşı ağacı","spruce"],"kind":"İğne yapraklı ağaç","blurb":"Koni biçimli, serin iklim ağacı; saksılısı yılbaşında kısa süre içeride durabilir.","colors":[{"n":"Yeşil","hex":"#3E6B45","m":"umut"},{"n":"Mavi-gri","hex":"#8FA9A8","m":"huzur"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Kuraklıkta sula"],"soil":"Hafif asidik, nemli","temp":"−35–28 °C","humidity":"Orta","feed":"İlkbaharda az"},"good":["Serin ve nemli bölge","Bodur çeşit saksıya","İçeride en çok 7–10 gün"],"bad":["Sıcak, kuru yaz","Kaloriferli oda","Göllenen su"],"toxic":"İğneleri yutulursa kedi ve köpekte ağız ve mide tahrişi yapabilir.","shape":{"t":"tree","center":"#8A6142"}},
 {"id":"igde","name":"İğde","latin":"Elaeagnus angustifolia","aliases":["iğde","kuş iğdesi","russian olive"],"kind":"Ağaç / meyve","blurb":"Gümüşi yaprağı ve mayıs sonunda bütün sokağı saran kokusuyla İç Anadolu'nun ağacı.","colors":[{"n":"Sarı (çiçek)","hex":"#E9CF62","m":"özlem"},{"n":"Gümüşi","hex":"#B9C4B4","m":"dayanıklılık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Kuraklığa çok dayanıklı"],"soil":"Tuzlu ve fakir toprakta bile","temp":"−30–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Rüzgâr perdesi","Kurak bahçe","Gümüşi yaprak kontrastı"],"bad":["Su tutan toprak","Dere kıyısı (yayılır)","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#E9CF62"}},
 {"id":"alic","name":"Alıç","latin":"Crataegus monogyna","aliases":["alıç","hawthorn"],"kind":"Ağaç / meyve","blurb":"Mayısta bembeyaz açan, sonbaharda küçük kırmızı meyveler veren dikenli ağaççık.","colors":[{"n":"Beyaz (çiçek)","hex":"#FAF6EF","m":"umut"},{"n":"Kırmızı (meyve)","hex":"#B8272F","m":"kalp"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[1,"Yerleşince az"],"soil":"Her toprak","temp":"−25–33 °C","humidity":"Düşük–orta","feed":"Gerekmez"},"good":["Kuş dostu çit","Rüzgârlı alan","Tek ağaç olarak"],"bad":["Oyun alanı (diken)","Su tutan toprak","Ateş yanıklığını bırakmak"],"toxic":"Çekirdekleri az miktarda siyanür açığa çıkarabilir; dikenleri yaralar. Kedi ve köpeğe meyve verme.","shape":{"t":"tree","center":"#D98A96"}},
 {"id":"oyaagaci","name":"Oya ağacı","latin":"Lagerstroemia indica","aliases":["oya ağacı","hint leylağı","crape myrtle"],"kind":"Ağaç / bahçe","blurb":"Yazın en sıcağında krep gibi buruşuk pembe salkımlar açan, küçük bahçeye uygun ağaç.","colors":[{"n":"Pembe","hex":"#E0548A","m":"zarafet"},{"n":"Mor","hex":"#9A62B4","m":"incelik"},{"n":"Beyaz","hex":"#FAF7F5","m":"saflık"},{"n":"Kırmızı","hex":"#C42A48","m":"tutku"}],"care":{"light":[3,"Tam güneş, sıcak yer"],"water":[2,"Çiçekte haftada bir"],"soil":"Süzek, hafif asidik","temp":"−10–38 °C","humidity":"Orta","feed":"İlkbaharda bir kez"},"good":["Kış sonu budama","Güneye bakan duvar","Büyük saksı da olur"],"bad":["Gölge (külleme)","Aşırı sert budama","Soğuk rüzgâr"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#F2D04A"}},
 {"id":"gulibrisim","name":"Gülibrişim","latin":"Albizia julibrissin","aliases":["gülibrişim","ipek ağacı","silk tree"],"kind":"Ağaç / bahçe","blurb":"Haziran–ağustosta pembe ipek püskülü gibi açan, yaprakları gece kapanan gölge ağacı.","colors":[{"n":"Pembe","hex":"#EE8FAE","m":"mutlu yuva"},{"n":"Krem","hex":"#F5EBD8","m":"huzur"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Yerleşince az"],"soil":"Süzek; fakir toprak olur","temp":"−12–38 °C","humidity":"Düşük–orta","feed":"Gerekmez"},"good":["Şemsiye gibi gölge","Arı ve kelebek","Geniş alan"],"bad":["Havuz kenarı (çok dökülür)","Sert kış","Su tutan toprak"],"toxic":"Tohum baklaları köpek ve otlayan hayvanlarda titreme ve kasılma yapar; zehirlidir.","shape":{"t":"tree","center":"#F6D8E0"}},
 {"id":"forsitya","name":"Forsitya","latin":"Forsythia × intermedia","aliases":["forsitya","altın çanak","altın çan","forsythia"],"kind":"Çalı / bahçe","blurb":"Mart başında yapraktan önce sapsarı açan, baharı ilk haber veren çalı.","colors":[{"n":"Sarı","hex":"#F4CE1E","m":"beklenti ve bahar"},{"n":"Açık sarı","hex":"#F7E27A","m":"neşe"}],"care":{"light":[3,"Tam güneş; yarı gölgede az açar"],"water":[2,"Yazın kuraklıkta"],"soil":"Çoğu toprak","temp":"−25–32 °C","humidity":"Orta","feed":"Çiçekten sonra"},"good":["Çiçekten hemen sonra budama","Kışın kesilen dal vazoda açar","Çit olarak"],"bad":["Sonbahar ya da kış budaması (tomurcuk gider)","Gölge","Dar yer"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#E8B81E"}},
 {"id":"karayemis","name":"Karayemiş","latin":"Prunus laurocerasus","aliases":["karayemiş","taflan","laz kirazı","cherry laurel"],"kind":"Çalı / çit","blurb":"Parlak, her dem yeşil yapraklarıyla sık çit yapan; Karadeniz'de olgun meyvesi yenen çalı.","colors":[{"n":"Beyaz (çiçek)","hex":"#F8F5EA","m":"zafer"},{"n":"Siyah (meyve)","hex":"#2B1A26","m":"bereket"}],"care":{"light":[2,"Güneşten gölgeye her yer"],"water":[2,"Yazın düzenli"],"soil":"Süzek, verimli","temp":"−15–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Gölge çiti","Elle makasla budama","Kent kirliliği"],"bad":["Su tutan toprak","Hayvan otlağı yanı","Çit makinesiyle yaprağı parçalamak"],"toxic":"Yaprağı, dalı ve çekirdeği siyanür açığa çıkarır; insan, kedi, köpek ve otlayan hayvanlar için çok zehirlidir.","shape":{"t":"tree","center":"#F2E9B0"}},
 {"id":"agachatmi","name":"Ağaç hatmi","latin":"Hibiscus syriacus","aliases":["ağaç hatmi","suriye hatmisi","rose of sharon"],"kind":"Çalı / bahçe","blurb":"Temmuzdan ekime kadar durmadan açan, Çin gülünün soğuğa dayanıklı akrabası.","colors":[{"n":"Mor","hex":"#9B7CC4","m":"incelik"},{"n":"Beyaz","hex":"#FAF7F4","m":"saflık"},{"n":"Pembe","hex":"#E9A0BC","m":"kalıcı güzellik"},{"n":"Mavi","hex":"#7F93CF","m":"dinginlik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Çiçekte haftada bir"],"soil":"Süzek, verimli","temp":"−20–35 °C","humidity":"Orta","feed":"İlkbahar ve haziranda"},"good":["Kış sonu budama","Çit ya da tek gövdeli ağaççık","Büyük saksı"],"bad":["Gölge","Kuruyunca tomurcuk dökmesi","Su tutan toprak"],"toxic":"Kedi ve köpeklerde kusma ve ishal yapabilir.","shape":{"t":"gerbera","center":"#F2E27A"}},
 {"id":"kapari","name":"Kapari","latin":"Capparis spinosa","aliases":["kapari","kebere","gebre otu","caper"],"kind":"Çalı / Akdeniz","blurb":"Taş duvarlarda, susuz toprakta büyüyen; uzun mor ercikli beyaz çiçekleri bir gün açan çalı.","colors":[{"n":"Beyaz-mor","hex":"#F4EEF4","m":"direnç"},{"n":"Yeşil","hex":"#8FA86A","m":"sadelik"}],"care":{"light":[3,"Yakıcı tam güneş"],"water":[1,"Yerleşince gerekmez"],"soil":"Taşlı, kireçli, çok süzek","temp":"−8–40 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Duvar ve yamaç","Tomurcuğu sabah toplamak","Derin saksı"],"bad":["Göllenen su","Gölge","Ağır kil toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tree","center":"#8C5AA8"}},
 {"id":"safran","name":"Safran","latin":"Crocus sativus","aliases":["safran","safranbolu safranı","saffron crocus"],"kind":"Soğanlı / bahçe","blurb":"Ekim sonunda açan mor çiçeğinin üç kırmızı tepeciği dünyanın en pahalı baharatı olan çiğdem.","colors":[{"n":"Mor","hex":"#8A6BB8","m":"neşe ve değer"},{"n":"Kırmızı (tepecik)","hex":"#B8281E","m":"kıymet"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Yazın hiç; sonbaharda hafif"],"soil":"Kumlu, kireçli, çok süzek","temp":"−15–35 °C","humidity":"Düşük","feed":"Sonbaharda az"},"good":["Ağustosta dikim","Yazın kupkuru toprak","Çiçeği sabah toplamak"],"bad":["Yaz sulaması (çürür)","Ağır toprak","Tarla faresi"],"toxic":"Kedi ve köpeklerde mide rahatsızlığı yapabilir. Benzeyen acı çiğdem (Colchicum) ise ölümcül zehirlidir; karıştırma.","shape":{"t":"tulip","center":"#B8281E"}},
 {"id":"karahindiba","name":"Karahindiba","latin":"Taraxacum officinale","aliases":["karahindiba","radika","aslan dişi","dandelion"],"kind":"Şifalı bitki","blurb":"Baharda çayırları sarıya boyayan, üflenince uçuşan tohumlarıyla bilinen yenebilir yabani ot.","colors":[{"n":"Sarı","hex":"#F4C81E","m":"dilek ve umut"},{"n":"Beyaz (tohum)","hex":"#F1F0EC","m":"dileğin gerçekleşmesi"}],"care":{"light":[3,"Güneş ya da yarı gölge"],"water":[1,"Az"],"soil":"Her toprak","temp":"−25–30 °C","humidity":"Düşük–orta","feed":"Gerekmez"},"good":["Arılar için erken çiçek","Genç yaprak salatası","Derin saksı"],"bad":["İlaçlanmış çim ya da yol kenarından toplamak","Tohuma bırakmak (yayılır)","Yaşlı yaprak (acı)"],"toxic":"Kedi ve köpekler için zehirsiz kabul edilir; ilaçlanmış alandakine dikkat.","shape":{"t":"mum","center":"#F4C81E"}},
 {"id":"corekotu","name":"Çörek otu","latin":"Nigella sativa","aliases":["çörek otu","çörekotu","black cumin"],"kind":"Tek yıllık / şifalı","blurb":"İnce yaprakları arasında açık mavi çiçekler açan, siyah tohumları çöreklere serpilen bitki.","colors":[{"n":"Açık mavi","hex":"#B9CCE4","m":"şifa dileği"},{"n":"Beyaz","hex":"#F6F6F4","m":"sadelik"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; çimlenirken düzenli"],"soil":"Süzek, hafif","temp":"−3–30 °C","humidity":"Düşük–orta","feed":"Gerekmez"},"good":["Doğrudan yerine ekim","Kapsül kahverengileşince toplamak","Kısa aralıklarla ekim"],"bad":["Şaşırtma","Su tutan toprak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#5A7A8C"}},
 {"id":"pasira","name":"Örgü para ağacı","latin":"Pachira aquatica","aliases":["pasira","pakira","örgü gövdeli para ağacı","pachira","money tree"],"kind":"İç mekân ağacı","blurb":"Örülmüş gövdesi ve el biçimli yapraklarıyla şans getirdiğine inanılan kolay ev ağacı.","colors":[{"n":"Yeşil","hex":"#5C9A4A","m":"şans ve bereket"},{"n":"Krem (çiçek)","hex":"#F3ECCB","m":"bolluk"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstten 3–4 cm kuruyunca"],"soil":"Süzek saksı toprağı","temp":"16–28 °C","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Haftada bir çevirmek","Drenaj delikli saksı","Uç alarak formda tutmak"],"bad":["Saksı tabağında su","Cereyan","Sık yer değiştirme"],"toxic":"ASPCA listesinde kedi ve köpekler için zehirsiz olarak geçer.","shape":{"t":"tree","center":"#5C9A4A"}},
 {"id":"hasekikupesi","name":"Haseki küpesi","latin":"Aquilegia vulgaris","aliases":["haseki küpesi","akuilegya","columbine"],"kind":"Çok yıllık","blurb":"Mahmuzlu, sarkık çiçekleriyle ilkbahar sonunun en zarif gölge çiçeği; tohumunu kendi döker.","colors":[{"n":"Mor","hex":"#6B4FA0","m":"kararlılık"},{"n":"Pembe","hex":"#E39AB8","m":"sevgi"},{"n":"Beyaz","hex":"#F6F4F2","m":"saflık"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kompostlu, süzek","temp":"−25–28 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Ağaç altına dikmek","Tohum dökmesine izin vermek","Solan sapı kesmek"],"bad":["Kavurucu güneş","Yerinden sökmek; kazık köklüdür","Göllenen su"],"toxic":"Tohumu ve kökü siyanürlü maddeler içerir; yutulursa kedi, köpek ve insan için zararlıdır.","shape":{"t":"tulip","center":"#F2D04A"}},
 {"id":"kizkalbi","name":"Kız kalbi","latin":"Lamprocapnos spectabilis","aliases":["kız kalbi","kanayan kalp","dicentra","bleeding heart"],"kind":"Çok yıllık","blurb":"Eğik dallara dizilmiş pembe kalplerle açan, yazın uykuya çekilen gölge çiçeği.","colors":[{"n":"Pembe","hex":"#E2678F","m":"içten sevgi"},{"n":"Beyaz","hex":"#F8F5F3","m":"masum aşk"}],"care":{"light":[2,"Yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Kompostlu, nemli ama süzek","temp":"−30–26 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Eğrelti ve hostayla yan yana","Kök üstünü malçlamak","Yazın sararmasını doğal karşılamak"],"bad":["Öğle güneşi","Kuruluk","Uykudayken kökü kazmak"],"toxic":"Bütün kısımları kedi, köpek ve insan için zehirlidir; özsuyu cildi tahriş edebilir.","shape":{"t":"tulip","center":"#F8F5F3"}},
 {"id":"kaliforniyahashhasi","name":"Kaliforniya haşhaşı","latin":"Eschscholzia californica","aliases":["kaliforniya haşhaşı","kaliforniya gelinciği","california poppy"],"kind":"Tek yıllık","blurb":"Güneşte açılıp akşam kapanan ipeksi turuncu çiçekler; kurak toprakta kendi kendine yayılır.","colors":[{"n":"Turuncu","hex":"#F28A1C","m":"neşe"},{"n":"Sarı","hex":"#F6C93A","m":"ışık"},{"n":"Krem","hex":"#F7EBCB","m":"huzur"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Fakir, kumlu, süzek","temp":"−5–32 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Tohumu yerine ekmek","Kurak bahçe","Tohum dökmesine izin vermek"],"bad":["Şaşırtma","Zengin, ıslak toprak","Gölge"],"toxic":"Kedi ve köpekte uyuşukluk yapabilen alkaloitler içerir; yedirme.","shape":{"t":"tulip","center":"#E07A14"}},
 {"id":"nemofila","name":"Nemofila","latin":"Nemophila menziesii","aliases":["nemofila","bebek mavisi gözler","baby blue eyes"],"kind":"Tek yıllık","blurb":"Japonya'daki ünlü mavi tepelerin çiçeği; serin baharda gök mavisi bir halı serer.","colors":[{"n":"Gök mavisi","hex":"#7DB4E6","m":"huzur"},{"n":"Beyaz","hex":"#F7F8FA","m":"saflık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Hafif, süzek","temp":"−3–24 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Sık ekim","Saksı kenarından sarkıtmak","Serin mevsim"],"bad":["Yaz sıcağı","Şaşırtma","Kuruluk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F7F8FA"}},
 {"id":"karagozlusuzan","name":"Kara gözlü Suzan","latin":"Thunbergia alata","aliases":["kara gözlü suzan","karagözlü suzan","tunbergia","black eyed susan vine"],"kind":"Sarılıcı / tek yıllık","blurb":"Ortası simsiyah turuncu çiçekleriyle bir yazda çiti saran hızlı sarmaşık.","colors":[{"n":"Turuncu","hex":"#F39A2B","m":"neşe"},{"n":"Sarı","hex":"#F6CF4A","m":"dostluk"},{"n":"Beyaz","hex":"#F8F6F0","m":"açıklık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Verimli, süzek","temp":"10–32 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Tel ya da file","Askılı saksı","Solanları koparmak"],"bad":["Don","Kuruyan saksı","Dondan önce ekim"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#1F1712"}},
 {"id":"solanumyasemini","name":"Patates yasemini","latin":"Solanum laxum","aliases":["patates yasemini","solanum yasemini","yalancı yasemin sarmaşığı","potato vine"],"kind":"Sarılıcı","blurb":"Yazdan kışa beyaz yıldız salkımlarıyla açan, çok hızlı büyüyen Akdeniz sarmaşığı.","colors":[{"n":"Beyaz","hex":"#F8F7F4","m":"saflık"},{"n":"Açık mavi","hex":"#C3CDEB","m":"dinginlik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, verimli","temp":"−5–35 °C","humidity":"Orta","feed":"İlkbahar–yaz ayda bir"},"good":["Pergola","İlkbahar budaması","Rüzgârsız yer"],"bad":["Sert don","Çocuk oyun alanı","Gölge"],"toxic":"Patlıcangillerdendir; yaprağı ve meyvesi insan, kedi ve köpek için zehirlidir.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"kalibrahoa","name":"Kalibrahoa","latin":"Calibrachoa","aliases":["kalibrahoa","mini petunya","milyon çan","million bells"],"kind":"Tek yıllık / sarkan","blurb":"Petunyanın minyatürü; solanı koparmadan bütün yaz yüzlerce küçük çanla dolar.","colors":[{"n":"Pembe","hex":"#E6508F","m":"neşe"},{"n":"Mor","hex":"#6A3FA0","m":"zarafet"},{"n":"Sarı","hex":"#F5CF3C","m":"sıcaklık"},{"n":"Turuncu","hex":"#EE7A32","m":"coşku"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Hafif asidik saksı toprağı","temp":"5–32 °C","humidity":"Orta","feed":"Haftada bir sıvı gübre"},"good":["Askılı saksı","Demirli gübre","Yaz ortası kısaltma"],"bad":["Kireçli su (yaprak sararır)","Göllenen su","Don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"angelonya","name":"Angelonya","latin":"Angelonia angustifolia","aliases":["angelonya","yaz aslanağzı","summer snapdragon"],"kind":"Tek yıllık","blurb":"Sıcağa ve kısa kuraklığa aldırmayan, küçük orkideleri andıran dik başaklı yaz çiçeği.","colors":[{"n":"Mor","hex":"#7B52A8","m":"incelik"},{"n":"Pembe","hex":"#EBA0C0","m":"sevgi"},{"n":"Beyaz","hex":"#F8F6F8","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, verimli","temp":"15–38 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Kavurucu balkon","Solan başağı kesmek","Vazo için kesmek"],"bad":["Serin toprak","Gölge","Göllenen su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#F2E27A"}},
 {"id":"skaevola","name":"Yelpaze çiçeği","latin":"Scaevola aemula","aliases":["yelpaze çiçeği","skaevola","fan flower"],"kind":"Tek yıllık / sarkan","blurb":"Yarısı kesilmiş gibi duran mor yelpazeleriyle sıcak balkonların dayanıklı sarkanı.","colors":[{"n":"Mor-mavi","hex":"#7F6CC4","m":"özgünlük"},{"n":"Beyaz","hex":"#F7F6F8","m":"sadelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Hafif, süzek","temp":"5–35 °C","humidity":"Orta","feed":"Fosforu düşük gübre, 2 haftada bir"},"good":["Askılı saksı","Rüzgârlı balkon","Uç almak"],"bad":["Yüksek fosforlu gübre","Göllenen su","Don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2E27A"}},
 {"id":"pentas","name":"Pentas","latin":"Pentas lanceolata","aliases":["pentas","mısır yıldızı","egyptian starcluster"],"kind":"Tek yıllık / çok yıllık","blurb":"Yıldız demetleriyle kelebekleri çağıran, sıcak seven saksı ve bahçe çiçeği.","colors":[{"n":"Kırmızı","hex":"#D7263D","m":"tutku"},{"n":"Pembe","hex":"#F08CB0","m":"sevgi"},{"n":"Beyaz","hex":"#F9F7F5","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Verimli, süzek","temp":"13–35 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Kelebek bahçesi","Solan demeti kesmek","Kışın içeri almak"],"bad":["10 °C altı","Gölge","Susuzluk"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F9F7F5"}},
 {"id":"iksora","name":"İksora","latin":"Ixora coccinea","aliases":["iksora","orman alevi","jungle flame"],"kind":"Ev / kış bahçesi","blurb":"Parlak yapraklar üstünde top top kırmızı-turuncu çiçekler açan tropik çalı.","colors":[{"n":"Kırmızı","hex":"#DB3A2A","m":"tutku"},{"n":"Turuncu","hex":"#F08A3A","m":"coşku"},{"n":"Sarı","hex":"#F3C74A","m":"neşe"}],"care":{"light":[3,"Bol ışık; yakıcı öğlede perde"],"water":[3,"Toprağı hep nemli tut"],"soil":"Asidik, süzek","temp":"16–32 °C","humidity":"Yüksek","feed":"Mart–eylül 2 haftada bir asit seven gübresi"},"good":["Kireçsiz su","Çiçekten sonra budama","Nemli köşe"],"bad":["Kireçli su","Soğuk cereyan","Yer değiştirme (tomurcuk döker)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F3C74A"}},
 {"id":"medinilla","name":"Medinilla","latin":"Medinilla magnifica","aliases":["medinilla","pembe avize","rose grape"],"kind":"Ev bitkisi / hediye","blurb":"Pembe avize gibi sarkan salkımlarıyla en gösterişli ev çiçeklerinden; nem ister.","colors":[{"n":"Pembe","hex":"#E88BA8","m":"hayranlık"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kaba, süzek; orkide harcı karışık","temp":"17–27 °C","humidity":"Yüksek","feed":"Tomurcukta 2 haftada bir"},"good":["Yüksek ayaklı saksı","Kışın serin dinlenme","Nemlendirici"],"bad":["Doğrudan güneş","Tabakta su","Çiçekliyken döndürmek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#8A5AA0"}},
 {"id":"streptokarpus","name":"Streptokarpus","latin":"Streptocarpus","aliases":["streptokarpus","burgu çiçeği","cape primrose"],"kind":"Ev bitkisi","blurb":"Afrika menekşesinin iri çiçekli akrabası; serin ve aydınlık pencerede aylarca açar.","colors":[{"n":"Mor","hex":"#6A4BB0","m":"sadakat"},{"n":"Pembe","hex":"#EB97BC","m":"şefkat"},{"n":"Beyaz","hex":"#F8F6F9","m":"saflık"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstü kurudukça"],"soil":"Hafif, torflu","temp":"12–24 °C","humidity":"Orta","feed":"2 haftada bir potasyumlu"},"good":["Alttan sulama","Yaprak çeliği","Kuzey ya da doğu penceresi"],"bad":["Yaprağa su","25 °C üstü","Fazla sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2E27A"}},
 {"id":"ahimenes","name":"Ahimenes","latin":"Achimenes","aliases":["ahimenes","sıcak su bitkisi","magic flower"],"kind":"Ev / balkon","blurb":"Küçük pul gibi yumrulardan çıkıp yaz boyu boru biçimli çiçeklerle taşan askılı saksı bitkisi.","colors":[{"n":"Mor","hex":"#7A3FA0","m":"büyü"},{"n":"Pembe","hex":"#EA6FA0","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hep nemli tut"],"soil":"Hafif, torflu","temp":"15–28 °C","humidity":"Orta–yüksek","feed":"2 haftada bir"},"good":["Askılı saksı","Uç almak","Yumruları kışın kuru saklamak"],"bad":["Kuruyup kalmak (uykuya girer)","Yakıcı güneş","Soğuk su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"sinerarya","name":"Sinerarya","latin":"Pericallis hybrida","aliases":["sinerarya","çiçekçi sineraryası","florist's cineraria"],"kind":"Mevsimlik saksı","blurb":"Kış sonunda papatya biçimli, göz alıcı mavi ve mor çiçeklerle kubbe olan serin mevsim bitkisi.","colors":[{"n":"Mavi","hex":"#3F5FC0","m":"canlılık"},{"n":"Mor","hex":"#8A3FA8","m":"sevinç"},{"n":"Pembe","hex":"#E8559A","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hep nemli tut"],"soil":"Hafif, kompostlu","temp":"5–18 °C","humidity":"Orta","feed":"Tomurcukta 2 haftada bir"},"good":["Serin oda","Alttan sulama","Aydınlık kuzey penceresi"],"bad":["Kalorifer yanı","Göllenen su","Yaprak biti"],"toxic":"Karaciğere zararlı alkaloitler içerebilir; kedi ve köpeğe yedirme.","shape":{"t":"daisy","center":"#2A2A55"}},
 {"id":"kalseolarya","name":"Çanta çiçeği","latin":"Calceolaria","aliases":["çanta çiçeği","kalseolarya","terlik çiçeği","slipper flower"],"kind":"Mevsimlik saksı","blurb":"Minik şişkin keselere benzeyen benekli sarı çiçekleriyle baharın en şaşırtıcı saksısı.","colors":[{"n":"Sarı","hex":"#F4C52A","m":"neşe"},{"n":"Kırmızı","hex":"#D1392B","m":"canlılık"},{"n":"Turuncu","hex":"#F08A32","m":"coşku"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hep nemli tut"],"soil":"Hafif, süzek","temp":"7–18 °C","humidity":"Orta","feed":"Çiçekte 2 haftada bir"},"good":["Serin pencere","Alttan sulama","Solanı koparmak"],"bad":["Sıcak oda","Yaprağa su","Öğle güneşi"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#B8371F"}},
 {"id":"ekzakum","name":"Ekzakum","latin":"Exacum affine","aliases":["ekzakum","iran menekşesi","persian violet"],"kind":"Mevsimlik saksı","blurb":"Ortası parlak sarı, hafif kokulu mor çiçeklerle dolu küçücük bir top.","colors":[{"n":"Mor","hex":"#7B78CC","m":"incelik"},{"n":"Beyaz","hex":"#F7F6FA","m":"saflık"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hep nemli tut"],"soil":"Hafif, süzek","temp":"15–25 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Solanı koparmak","Aydınlık masa","Nemli toprak"],"bad":["Cereyan","Yakıcı güneş","Kuruma"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F6CF2A"}},
 {"id":"krosandra","name":"Krosandra","latin":"Crossandra infundibuliformis","aliases":["krosandra","firecracker flower"],"kind":"Ev bitkisi","blurb":"Koyu parlak yapraklar üstünde aylarca açan somon-turuncu yelpaze çiçekler.","colors":[{"n":"Somon","hex":"#F5945A","m":"sıcaklık"},{"n":"Sarı","hex":"#F4CB4E","m":"neşe"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[3,"Toprağı hep nemli tut"],"soil":"Kompostlu, süzek","temp":"16–30 °C","humidity":"Yüksek","feed":"2 haftada bir"},"good":["Ilık su","Solan başağı kesmek","Çakıllı su tepsisi"],"bad":["15 °C altı","Kuru hava","Kuruma"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#F4CB4E"}},
 {"id":"altinkarides","name":"Altın karides","latin":"Pachystachys lutea","aliases":["altın karides","pakistaki","lolipop bitkisi","lollipop plant"],"kind":"Ev / balkon","blurb":"Altın sarısı dik başaklardan çıkan beyaz dillerle yazdan güze renk veren çalımsı bitki.","colors":[{"n":"Sarı","hex":"#F3BE1E","m":"sevinç"}],"care":{"light":[3,"Bol, dolaylı ışık"],"water":[2,"Toprak üstü kurudukça"],"soil":"Verimli, süzek","temp":"13–30 °C","humidity":"Orta–yüksek","feed":"2 haftada bir"},"good":["İlkbahar budaması","Uç almak","Yazın gölge balkon"],"bad":["10 °C altı","Kuruyup yaprak dökmesi","Karanlık köşe"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#F8F6F0"}},
 {"id":"karidescicegi","name":"Karides çiçeği","latin":"Justicia brandegeeana","aliases":["karides çiçeği","karides bitkisi","shrimp plant"],"kind":"Ev / balkon","blurb":"Karidesi andıran bakır-pembe pullu başaklarla neredeyse bütün yıl süslenen çalı.","colors":[{"n":"Bakır-pembe","hex":"#C8674E","m":"özgünlük"},{"n":"Sarı-yeşil","hex":"#D8CC5A","m":"tazelik"}],"care":{"light":[3,"Bol ışık; öğlede hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, verimli","temp":"7–32 °C","humidity":"Orta","feed":"2 haftada bir"},"good":["Kış sonu sert budama","Uç almak","Ilık bölgede bahçe"],"bad":["Don","Karanlık","Göllenen su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#F8F2EA"}},
 {"id":"helikonya","name":"Helikonya","latin":"Heliconia psittacorum","aliases":["helikonya","papağan gagası","parrot's beak"],"kind":"Tropik / kesme çiçek","blurb":"Papağan gagası gibi turuncu bürgüleriyle vazoda haftalarca duran tropik çiçek.","colors":[{"n":"Turuncu","hex":"#F0782A","m":"coşku"},{"n":"Kırmızı","hex":"#D8342F","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı hep nemli tut"],"soil":"Zengin, nemli ama süzek","temp":"18–34 °C","humidity":"Yüksek","feed":"İlkbahar–yaz 2 haftada bir"},"good":["Sera ya da kış bahçesi","Geniş saksı","Vazoda sık su değiştirmek"],"bad":["15 °C altı","Kuru hava","Kısa süreli bile kuraklık"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#2F6B3A"}},
 {"id":"okaris","name":"Amazon zambağı","latin":"Eucharis amazonica","aliases":["amazon zambağı","ökaris","eucharis","amazon lily"],"kind":"Soğanlı / ev","blurb":"Gölgeye yakın köşede bile bembeyaz, limon kokulu, nergis gibi sarkık çiçekler açar.","colors":[{"n":"Beyaz","hex":"#FAF9F5","m":"saflık ve zarafet"}],"care":{"light":[2,"Parlak, dolaylı ışık"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kompostlu, süzek","temp":"16–28 °C","humidity":"Yüksek","feed":"Büyürken 2 haftada bir"},"good":["Saksıda sıkışık kök","Dört haftalık kuru dinlenme","Yaprağı silmek"],"bad":["Doğrudan güneş","15 °C altı","Sık saksı değişimi"],"toxic":"Soğanı likorin içerir; kedi, köpek ve insan için zehirlidir.","shape":{"t":"narcissus","center":"#CFE0A8"}},
 {"id":"nerin","name":"Nerin","latin":"Nerine bowdenii","aliases":["nerin","guernsey zambağı","bowden zambağı"],"kind":"Soğanlı / bahçe","blurb":"Bahçe solarken, ekim–kasımda kıvrık pembe taçlarla açan sürpriz soğanlı.","colors":[{"n":"Pembe","hex":"#EC6FA6","m":"özgürlük"},{"n":"Beyaz","hex":"#FAF6F8","m":"zarafet"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Çok süzek","temp":"−10–30 °C","humidity":"Düşük","feed":"İlkbaharda az"},"good":["Soğanın boynu toprak üstünde dikim","Duvar dibi","Yerini değiştirmemek"],"bad":["Derin dikim","Yazın ıslak toprak","Gölge"],"toxic":"Soğanı likorin içerir; kedi, köpek ve insan için zehirlidir.","shape":{"t":"lily","center":"#C23A78"}},
 {"id":"iksia","name":"İksia","latin":"Ixia","aliases":["iksia","afrika mısır zambağı","asa çiçeği","african corn lily"],"kind":"Soğanlı / bahçe","blurb":"Tel gibi ince saplarda güneşle açılan parlak yıldızlar; ılık kıyı bahçelerinin soğanlısı.","colors":[{"n":"Pembe","hex":"#E8508A","m":"mutluluk"},{"n":"Sarı","hex":"#F4CC3E","m":"neşe"},{"n":"Krem","hex":"#F7F0DC","m":"incelik"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kumlu, süzek","temp":"−4–28 °C","humidity":"Düşük","feed":"Yaprakta bir kez"},"good":["Sonbahar dikimi","Vazo için kesmek","Yazın kuru toprak"],"bad":["Kışın ıslak toprak","Gölge","Sert don"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lily","center":"#5A1A3A"}},
 {"id":"kamasya","name":"Kamasya","latin":"Camassia leichtlinii","aliases":["kamasya","kuamaş","camas"],"kind":"Soğanlı / bahçe","blurb":"Laleler biterken mavi yıldız kuleleri yükselten, nemli çayırları seven soğanlı.","colors":[{"n":"Mavi","hex":"#6C82CC","m":"dinginlik"},{"n":"Krem","hex":"#F5F1DE","m":"sadelik"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Nemli, ağırca toprak da olur","temp":"−25–28 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Çim içine doğal dikim","15 cm derine dikmek","Yıllarca yerinde bırakmak"],"bad":["İlkbaharda kuraklık","Sık sökmek","Koyu gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme. Benzeyen “ölüm kaması” (Toxicoscordion) çok zehirlidir; soğanını yeme.","shape":{"t":"hyacinth","center":"#F2E27A"}},
 {"id":"tilkikuyrugu","name":"Tilki kuyruğu zambağı","latin":"Eremurus","aliases":["tilki kuyruğu zambağı","eremurus","çöl mumu","foxtail lily"],"kind":"Yumrulu / bahçe","blurb":"İki metreye varan mum gibi çiçek kuleleriyle haziranın en görkemli bitkisi.","colors":[{"n":"Sarı","hex":"#F2C744","m":"gurur"},{"n":"Somon","hex":"#F4A988","m":"sıcaklık"},{"n":"Beyaz","hex":"#F8F5EE","m":"asalet"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Çok süzek, verimli","temp":"−25–32 °C","humidity":"Düşük","feed":"İlkbaharda kompost"},"good":["Denizyıldızı kökü kum yatağına oturtmak","Arka plana dikim","Rüzgârda destek"],"bad":["Kışın ıslak toprak","Kökü kırmak","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#E07A2A"}},
 {"id":"kisakoniti","name":"Kış akoniti","latin":"Eranthis hyemalis","aliases":["kış akoniti","kış düğünçiçeği","eranthis","winter aconite"],"kind":"Yumrulu / bahçe","blurb":"Karların arasından ocak–şubatta yeşil yakalı altın düğmeler gibi çıkan erken çiçek.","colors":[{"n":"Sarı","hex":"#F6CE1E","m":"umut"}],"care":{"light":[2,"Yarı gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kompostlu, yaprak çürüntülü","temp":"−30–25 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Yaprak döken ağaç altı","Dikimden önce yumruyu ıslatmak","Kardelenle yan yana"],"bad":["Yazın tamamen kuruması","Kazmak","Tam yaz güneşi"],"toxic":"Bütün kısımları kalbi etkileyen maddeler içerir; insan, kedi ve köpek için zehirlidir.","shape":{"t":"violet","center":"#E0B010"}},
 {"id":"pulsatilla","name":"Pulsatilla","latin":"Pulsatilla vulgaris","aliases":["pulsatilla","tüylü anemon","pasque flower"],"kind":"Çok yıllık / kaya bahçesi","blurb":"Tüylü tomurcuklarından mor çanlar açan, sonra gümüş tüylü tohum topları bırakan bahar çiçeği.","colors":[{"n":"Mor","hex":"#6E4AA2","m":"yenilenme"},{"n":"Kırmızı","hex":"#A82A3E","m":"canlılık"},{"n":"Beyaz","hex":"#F7F5F2","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kireçli, çok süzek","temp":"−30–28 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kaya bahçesi","Tohum toplarını bırakmak","Yerinden oynatmamak"],"bad":["Islak kış toprağı","Şaşırtma","Gölge"],"toxic":"Taze bitki protoanemonin içerir; insan, kedi ve köpek için zehirlidir, cildi yakar.","shape":{"t":"tulip","center":"#F2C61E"}},
 {"id":"helenyum","name":"Helenyum","latin":"Helenium autumnale","aliases":["helenyum","sonbahar papatyası","sneezeweed"],"kind":"Çok yıllık","blurb":"Yaz sonunda bakır, kızıl ve sarı papatyalarla sınır bahçelerini ısıtan dayanıklı çiçek.","colors":[{"n":"Kızıl","hex":"#B5421F","m":"sıcaklık"},{"n":"Sarı","hex":"#F2BC1E","m":"neşe"},{"n":"Turuncu","hex":"#E87A22","m":"coşku"}],"care":{"light":[3,"Tam güneş"],"water":[3,"Toprağı hep nemli tut"],"soil":"Nem tutan, verimli","temp":"−30–30 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Haziranda uçtan kısaltmak","Üç yılda bir bölmek","Arı bahçesi"],"bad":["Kuraklık","Gölge","Fazla azot"],"toxic":"Laktonlar içerir; hayvanlar için zehirlidir, insanda mideyi ve cildi tahriş eder.","shape":{"t":"sunflower","center":"#5A2E16"}},
 {"id":"monarda","name":"Monarda","latin":"Monarda didyma","aliases":["monarda","arı balsamı","bergamot çiçeği","bee balm"],"kind":"Çok yıllık / kokulu","blurb":"Havai fişek gibi kırmızı çiçekleri ve bergamot kokan yapraklarıyla arıların gözdesi.","colors":[{"n":"Kırmızı","hex":"#CF2A3C","m":"coşku"},{"n":"Pembe","hex":"#E77BA8","m":"şefkat"},{"n":"Mor","hex":"#8A5AAE","m":"zarafet"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Nem tutan, kompostlu","temp":"−30–30 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Seyrek dikim","Solanı kesmek","Üç yılda bir bölmek"],"bad":["Külleme: sıkışık dikim","Kuraklık","Akşam yaprağı ıslatmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#8A1A2A"}},
 {"id":"penstemon","name":"Penstemon","latin":"Penstemon","aliases":["penstemon","sakal dili","beardtongue"],"kind":"Çok yıllık","blurb":"Yüksük otunu andıran, içi benekli boru çiçekleriyle hazirandan ekime açan bahçe bitkisi.","colors":[{"n":"Pembe","hex":"#D9477F","m":"cesaret"},{"n":"Mor","hex":"#7A4FB0","m":"zarafet"},{"n":"Kırmızı","hex":"#C4263A","m":"tutku"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Çok süzek","temp":"−12–32 °C","humidity":"Düşük–orta","feed":"İlkbaharda az"},"good":["Solan sapı kesmek","Çelikle yedeklemek","İlkbaharda budama"],"bad":["Islak kış toprağı","Sonbaharda sert budama","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#F8F2F4"}},
 {"id":"gaura","name":"Gaura","latin":"Oenothera lindheimeri","aliases":["gaura","kelebek gaurası","beeblossom"],"kind":"Çok yıllık","blurb":"İnce dallarda uçuşan beyaz-pembe kelebekler; kuraklıkta bile sonbahara kadar açar.","colors":[{"n":"Beyaz","hex":"#FAF6F7","m":"hafiflik"},{"n":"Pembe","hex":"#E88BAE","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kumlu, süzek","temp":"−15–36 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Süs otlarıyla dikim","Yaz ortası yarıya kısaltmak","Kurak bahçe"],"bad":["Islak kış toprağı","Zengin toprak (devrilir)","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"orchid","center":"#F2E27A"}},
 {"id":"bergenya","name":"Bergenya","latin":"Bergenia cordifolia","aliases":["bergenya","fil kulağı bergenya","elephant's ears"],"kind":"Çok yıllık / yer örtücü","blurb":"İri deri gibi yaprakları kışın kızaran, mart–nisanda pembe salkımlar açan sorunsuz bitki.","colors":[{"n":"Pembe","hex":"#DE5C92","m":"sevgi"},{"n":"Beyaz","hex":"#F8F4F6","m":"saflık"}],"care":{"light":[2,"Güneşten gölgeye her yer"],"water":[2,"Toprak üstü kurudukça"],"soil":"Her toprak","temp":"−35–30 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Ağaç altı örtü","Eski yaprağı ayıklamak","Kök parçasıyla çoğaltma"],"bad":["Kavurucu kuru güneş","Göllenen su","Sıkışık kalmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hyacinth","center":"#B03A6A"}},
 {"id":"turnagagasi","name":"Turnagagası","latin":"Geranium sanguineum","aliases":["turnagagası","turna gagası","bahçe geranyumu","cranesbill"],"kind":"Çok yıllık / yer örtücü","blurb":"Gerçek geranyum budur: kışa dayanıklı, alçak, macenta çiçekli bir yer örtücü.","colors":[{"n":"Macenta","hex":"#C93A8C","m":"dostluk"},{"n":"Açık pembe","hex":"#F2B8CE","m":"şefkat"},{"n":"Beyaz","hex":"#F9F7F8","m":"saflık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, her toprak","temp":"−30–32 °C","humidity":"Düşük–orta","feed":"İlkbaharda kompost"},"good":["Gül dibi örtüsü","İlk çiçekten sonra kısaltmak","Üç yılda bir bölmek"],"bad":["Göllenen su","Koyu gölge","Fazla azot"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme. Balkondaki sardunyayla (Pelargonium) karıştırma; o zehirlidir.","shape":{"t":"violet","center":"#F4E6EE"}},
 {"id":"platikodon","name":"Balon çiçeği","latin":"Platycodon grandiflorus","aliases":["balon çiçeği","platikodon","çin çanı","balloon flower"],"kind":"Çok yıllık","blurb":"Tomurcukları balon gibi şişip mavi yıldız olarak patlayan uzun ömürlü bahçe çiçeği.","colors":[{"n":"Mavi","hex":"#5F6CC4","m":"sonsuz sevgi"},{"n":"Beyaz","hex":"#F8F8FA","m":"saflık"},{"n":"Pembe","hex":"#EDB4CC","m":"incelik"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Derin, süzek","temp":"−30–30 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Yerini işaretlemek; geç uyanır","Solanı koparmak","Boylu türü desteklemek"],"bad":["Kökü oynatmak","Islak kış toprağı","Erken çapalama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#F4F0D8"}},
 {"id":"cigerotu","name":"Ciğerotu","latin":"Pulmonaria officinalis","aliases":["ciğerotu","ciğer otu","pulmonarya","lungwort"],"kind":"Çok yıllık / gölge","blurb":"Pembe açıp maviye dönen çiçekleri ve gümüş benekli yapraklarıyla gölgenin erken neşesi.","colors":[{"n":"Pembe-mavi","hex":"#8C7CC8","m":"bağlılık"},{"n":"Mavi","hex":"#5A78C8","m":"huzur"}],"care":{"light":[1,"Gölge ya da yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Kompostlu, nemli","temp":"−30–25 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Ağaç altı","Çiçekten sonra yaprağı kesmek","Arılar için erken çiçek"],"bad":["Kuru yaz güneşi","Külleme","Kuruma"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#E890B0"}},
 {"id":"brunnera","name":"Brunnera","latin":"Brunnera macrophylla","aliases":["brunnera","kafkas unutmabenisi","siberian bugloss"],"kind":"Çok yıllık / gölge","blurb":"Unutmabeniye benzeyen minik mavi çiçekler ve gümüş damarlı yürek yapraklar; anavatanı Kafkasya ve Anadolu.","colors":[{"n":"Mavi","hex":"#6C9AE0","m":"hatırlanma"},{"n":"Beyaz","hex":"#F7F8FA","m":"saflık"}],"care":{"light":[1,"Gölge ya da yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Kompostlu, nemli","temp":"−35–25 °C","humidity":"Orta–yüksek","feed":"İlkbaharda kompost"},"good":["Hosta ve eğreltiyle dikim","Malç","Yanan yaprağı kesmek"],"bad":["Öğle güneşi","Kuruma","Sümüklü böcek"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F7F8FA"}},
 {"id":"veronika","name":"Veronika","latin":"Veronica spicata","aliases":["veronika","yavşan otu","speedwell"],"kind":"Çok yıllık","blurb":"İnce uzun mavi başaklarıyla arı çeken, bakımı kolay sınır bitkisi.","colors":[{"n":"Mavi","hex":"#4F62BE","m":"sadakat"},{"n":"Pembe","hex":"#DE6FA4","m":"sevgi"},{"n":"Beyaz","hex":"#F8F7F9","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, orta verimli","temp":"−30–32 °C","humidity":"Düşük–orta","feed":"İlkbaharda kompost"},"good":["Solan başağı kesmek","Üç yılda bir bölmek","Ön sıra dikimi"],"bad":["Islak kış toprağı","Gölge","Sıkışık dikim"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#E8E4F4"}},
 {"id":"maviadacayi","name":"Mavi salvia","latin":"Salvia farinacea","aliases":["mavi salvia","mavi adaçayı","unlu adaçayı","mealycup sage"],"kind":"Tek yıllık / çok yıllık","blurb":"Lavantayı andıran koyu mavi başaklarla hazirandan dona kadar açan sıcak sever.","colors":[{"n":"Mavi","hex":"#4A4FB0","m":"bilgelik"},{"n":"Beyaz","hex":"#F6F6F8","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, orta verimli","temp":"−3–36 °C","humidity":"Düşük–orta","feed":"Ayda bir"},"good":["Toplu dikim","Solan başağı kesmek","Kuru buket"],"bad":["Göllenen su","Gölge","Fazla gübre"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#D8D8F0"}},
 {"id":"kedinanesi","name":"Süs kedinanesi","latin":"Nepeta racemosa","aliases":["süs kedinanesi","kedi nanesi","nepeta","catmint"],"kind":"Çok yıllık / kokulu","blurb":"Gri-yeşil kokulu yapraklar üstünde lavanta mavisi bir bulut; kediler bayılır.","colors":[{"n":"Lavanta mavisi","hex":"#8C86CE","m":"neşe"},{"n":"Beyaz","hex":"#F6F5F9","m":"sadelik"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Süzek, fakir de olur","temp":"−30–34 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Yol kenarı","İlk çiçekten sonra yarıya kısaltmak","Gül dibi"],"bad":["Islak toprak","Gölge","Fazla gübre"],"toxic":"Kedileri keyiflendirir; çok yerlerse kusma ve ishal yapabilir.","shape":{"t":"lavender","center":"#E6E2F6"}},
 {"id":"mahmuzcicegi","name":"Mahmuz çiçeği","latin":"Centranthus ruber","aliases":["mahmuz çiçeği","kırmızı kediotu","red valerian"],"kind":"Çok yıllık","blurb":"Taş duvar çatlaklarında bile büyüyen, mayıstan güze açan Akdeniz çiçeği.","colors":[{"n":"Koyu pembe","hex":"#CF3D6E","m":"canlılık"},{"n":"Beyaz","hex":"#F8F5F6","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kireçli, taşlı, süzek","temp":"−15–36 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kuru duvar","Solanı kesmek","Kelebek bahçesi"],"bad":["Ağır ıslak toprak","Gölge","Tohumunu her yere bırakmak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F4C8D6"}},
 {"id":"armerya","name":"Armerya","latin":"Armeria maritima","aliases":["armerya","deniz karanfili","deniz çimi","sea thrift"],"kind":"Çok yıllık / kaya bahçesi","blurb":"Çim yastığı üstünde pembe ponponlar; tuza, rüzgâra ve kuraklığa dayanır.","colors":[{"n":"Pembe","hex":"#E77FAA","m":"sevecenlik"},{"n":"Beyaz","hex":"#F9F7F8","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kumlu, fakir, süzek","temp":"−30–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Deniz kıyısı bahçesi","Çatı saksısı","Solan başı kesmek"],"bad":["Islak toprak","Zengin gübre","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"mum","center":"#C95A8A"}},
 {"id":"obriyeta","name":"Obriyeta","latin":"Aubrieta deltoidea","aliases":["obriyeta","aubrieta","mor halı çiçeği","rock cress"],"kind":"Çok yıllık / yer örtücü","blurb":"Nisanda duvarlardan mor şelale gibi dökülen, alçak ve sık yer örtücü.","colors":[{"n":"Mor","hex":"#8A4FB0","m":"zarafet"},{"n":"Pembe","hex":"#DB6AA8","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kireçli, süzek","temp":"−25–30 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Duvar üstü","Çiçekten sonra kırpmak","Kaya bahçesi"],"bad":["Islak kış toprağı","Gölge","Kırpmamak (ortası açılır)"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2E27A"}},
 {"id":"iberis","name":"İberis","latin":"Iberis sempervirens","aliases":["iberis","süt çiçeği","şeker çiçeği","candytuft"],"kind":"Çok yıllık / yer örtücü","blurb":"İlkbaharda koyu yeşil yaprakları kar yağmış gibi bembeyaz örten alçak çalımsı bitki.","colors":[{"n":"Beyaz","hex":"#FBFAF7","m":"saflık"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Süzek, kireçli olur","temp":"−25–32 °C","humidity":"Düşük","feed":"İlkbaharda az"},"good":["Bordür","Çiçekten sonra üçte bir budama","Duvar kenarı"],"bad":["Islak toprak","Gölge","Budamamak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F2E9A0"}},
 {"id":"alisum","name":"Alisum","latin":"Lobularia maritima","aliases":["alisum","bal çiçeği","deniz kuduzotu","sweet alyssum"],"kind":"Tek yıllık / yer örtücü","blurb":"Bal kokan minik beyaz çiçeklerle saksı kenarlarından taşan, tohumdan kolay bitki.","colors":[{"n":"Beyaz","hex":"#FAF9F6","m":"iç güzellik"},{"n":"Mor","hex":"#8A62B4","m":"zarafet"},{"n":"Pembe","hex":"#E8A6C4","m":"tatlılık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, her toprak","temp":"−5–28 °C","humidity":"Orta","feed":"Ayda bir"},"good":["Saksı kenarı","Yazın yarıya kırpmak","Faydalı böcekleri çekmek"],"bad":["Kavurucu sıcakta susuzluk","Göllenen su","Koyu gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#F2E9A0"}},
 {"id":"damkorugu","name":"Güz damkoruğu","latin":"Hylotelephium spectabile","aliases":["güz damkoruğu","dam koruğu","kaya koruğu","showy stonecrop"],"kind":"Çok yıllık / sukulent","blurb":"Etli yaprakları ve eylülde pembeden bakıra dönen şemsiyeleriyle kelebek durağı.","colors":[{"n":"Pembe","hex":"#D66A94","m":"huzur"},{"n":"Bakır","hex":"#9C4A3C","m":"olgunluk"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Fakir, süzek","temp":"−30–34 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Mayısta yarıya kısaltmak (devrilmez)","Kuru başları kışın bırakmak","Kolay çelik"],"bad":["Zengin, ıslak toprak","Gölge","Sık sulama"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"hydrangea","center":"#C24A78"}},
 {"id":"buzcicegi","name":"Buz çiçeği","latin":"Delosperma cooperi","aliases":["buz çiçeği","delosperma","mor buz çiçeği","ice plant"],"kind":"Sukulent / yer örtücü","blurb":"Güneşte ışıldayan mor papatyalarla yamacı kaplayan, soğuğa dayanıklı etli yapraklı bitki.","colors":[{"n":"Mor-pembe","hex":"#CC3FA0","m":"ışıltı"},{"n":"Sarı","hex":"#F4CE3A","m":"neşe"},{"n":"Turuncu","hex":"#F0803A","m":"coşku"}],"care":{"light":[3,"Tam güneş"],"water":[1,"Az; toprak iyice kuruyunca"],"soil":"Kumlu, çok süzek","temp":"−20–38 °C","humidity":"Düşük","feed":"Gerekmez"},"good":["Kaya bahçesi","Eğimli toprak","Sığ saksı"],"bad":["Islak kış toprağı","Gölge","Yağlı toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"daisy","center":"#F6EFC0"}},
 {"id":"filbahri","name":"Filbahri","latin":"Philadelphus coronarius","aliases":["filbahri","ful çalısı","yalancı portakal çiçeği","mock orange"],"kind":"Çalı / kokulu","blurb":"Haziranda portakal çiçeği gibi kokan bembeyaz çiçeklerle dolan eski bahçelerin çalısı.","colors":[{"n":"Beyaz","hex":"#FBFAF4","m":"anı ve özlem"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Her süzek toprak","temp":"−30–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Çiçekten hemen sonra budama","Pencere önü","Eski dalı dipten çıkarmak"],"bad":["Kış budaması (çiçek gider)","Koyu gölge","Göllenen su"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"violet","center":"#F2D04A"}},
 {"id":"vegela","name":"Vegela","latin":"Weigela florida","aliases":["vegela","gelin tacı vegela","weigela"],"kind":"Çalı / bahçe","blurb":"Mayıs–haziranda boru biçimli pembe çiçeklerle eğilen, yetiştirmesi kolay çalı.","colors":[{"n":"Pembe","hex":"#DB5C8C","m":"içten sevgi"},{"n":"Kırmızı","hex":"#B52A48","m":"tutku"},{"n":"Beyaz","hex":"#F8F4F5","m":"saflık"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, verimli","temp":"−28–32 °C","humidity":"Orta","feed":"İlkbaharda kompost"},"good":["Çiçekten sonra budama","Alacalı yapraklı çeşit","Büyük saksı"],"bad":["Kış budaması","Kuraklık","Koyu gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#F8E6EC"}},
 {"id":"fircacalisi","name":"Fırça çalısı","latin":"Melaleuca citrina","aliases":["fırça çalısı","şişe fırçası","kalistemon","callistemon","bottlebrush"],"kind":"Çalı / Akdeniz","blurb":"Şişe fırçasını andıran kıpkırmızı çiçekleriyle sıcak kıyıların her dem yeşil çalısı.","colors":[{"n":"Kırmızı","hex":"#D21F34","m":"canlılık"},{"n":"Pembe","hex":"#E86A98","m":"neşe"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Hafif asidik, süzek","temp":"−6–38 °C","humidity":"Düşük–orta","feed":"İlkbaharda fosforu düşük gübre"},"good":["Çiçekten sonra budama","Çit","Büyük saksı"],"bad":["Kireçli toprak","Sert don","Gölge"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"lavender","center":"#F4D03A"}},
 {"id":"jakaranda","name":"Jakaranda","latin":"Jacaranda mimosifolia","aliases":["jakaranda","jacaranda"],"kind":"Ağaç / süs","blurb":"Mayıs–haziranda yapraksız dallarda mor bir bulut; Antalya ve İzmir sokaklarının gözdesi.","colors":[{"n":"Mor-mavi","hex":"#7C6CC8","m":"bilgelik ve yeniden doğuş"}],"care":{"light":[3,"Tam güneş"],"water":[2,"Toprak üstü kurudukça"],"soil":"Kumlu, süzek","temp":"−3–38 °C","humidity":"Orta","feed":"Genç ağaca ilkbaharda"},"good":["Ilık kıyı bölgesi","Geniş alan","Gençken kışın koruma"],"bad":["Don","Havuz kenarı (çok dökülür)","Ağır ıslak toprak"],"toxic":"Kedi ve köpekler için zehirli olduğuna dair bir kayıt bulunmuyor; yine de yemesine izin verme.","shape":{"t":"tulip","center":"#F4F0FA"}},
 {"id":"sarisalkim","name":"Sarısalkım","latin":"Laburnum anagyroides","aliases":["sarısalkım","sarı salkım","altın yağmuru","laburnum","golden chain"],"kind":"Ağaç / süs","blurb":"Mayısta altın yağmuru gibi sarkan sarı salkımlarıyla küçük ama çok zehirli bir ağaç.","colors":[{"n":"Sarı","hex":"#F2CC1E","m":"düşünceli güzellik"}],"care":{"light":[3,"Güneş ya da hafif gölge"],"water":[2,"Toprak üstü kurudukça"],"soil":"Süzek, kireçli olur","temp":"−25–30 °C","humidity":"Orta","feed":"Gerekmez"},"good":["Tünel ve kemer","Eldivenle budama","Tohum baklalarını toplamak"],"bad":["Çocuk ve hayvan olan bahçe","Göllenen su","İlkbahar budaması"],"toxic":"Bütün kısımları, en çok da tohumları sitizin içerir; insan, kedi ve köpek için çok zehirlidir.","shape":{"t":"tulip","center":"#E0B010"}},
 {"id":"ormangulu","name":"Orman gülü","latin":"Rhododendron ponticum","aliases":["orman gülü","kumar","komar","rododendron","rhododendron"],"kind":"Çalı / bahçe","blurb":"Karadeniz yamaçlarını mayısta mora boyayan, her dem yeşil iri çiçekli çalı.","colors":[{"n":"Mor","hex":"#9A5CB4","m":"dikkat ve ihtişam"},{"n":"Pembe","hex":"#E08AB4","m":"incelik"},{"n":"Beyaz","hex":"#F8F5F8","m":"saflık"}],"care":{"light":[2,"Yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Asidik, kompostlu","temp":"−20–27 °C","humidity":"Yüksek","feed":"İlkbaharda asit seven gübresi"},"good":["Çam kabuğu malçı","Yağmur suyu","Solan başı koparmak"],"bad":["Kireçli toprak ve su","Kuru sıcak","Derin dikim"],"toxic":"Bütün kısımları grayanotoksin içerir; insan, kedi ve köpek için çok zehirlidir. “Deli bal” bu çiçekten gelir.","shape":{"t":"hydrangea","center":"#E8D8A0"}},
 {"id":"piyeris","name":"Piyeris","latin":"Pieris japonica","aliases":["piyeris","inci çalısı","andromeda çalısı","lily of the valley shrub"],"kind":"Çalı / bahçe","blurb":"İnci dizisi gibi sarkan beyaz çiçekler ve kıpkırmızı taze yapraklarla baharı açan gölge çalısı.","colors":[{"n":"Beyaz","hex":"#FAF8F4","m":"saflık"},{"n":"Pembe","hex":"#E9A0B4","m":"şefkat"}],"care":{"light":[2,"Yarı gölge"],"water":[3,"Toprağı hep nemli tut"],"soil":"Asidik, kompostlu","temp":"−20–28 °C","humidity":"Orta–yüksek","feed":"İlkbaharda asit seven gübresi"},"good":["Açelyayla dikim","Kireçsiz su","Malç"],"bad":["Kireçli toprak","Kuru rüzgâr","Öğle güneşi"],"toxic":"Grayanotoksin içerir; insan, kedi ve köpek için çok zehirlidir.","shape":{"t":"tulip","center":"#F2E9C0"}}
];
/* Mevsim notları (Türkiye, kuzey yarımküre): ilkbahar mart–mayıs, yaz haziran–ağustos, sonbahar eylül–kasım, kış aralık–şubat */
const SEASONS = {
  zambak:{ilkbahar:"Toprak ısınınca soğanları 15–20 cm derine dik; filizler çıkınca düzenli sula.",yaz:"Çiçekler solunca yalnızca çiçek başını kes; yaprakları bırak ki soğan güç toplasın.",sonbahar:"Gövde sararınca yerden 5 cm yukarıdan kes. Yeni soğan dikimi için de uygun zaman.",kis:"Soğuk bölgelerde toprağı malçla ört; saksıdakileri donmayan, serin bir yere al."},
  gul:{ilkbahar:"Gözler kabarınca buda: kurumuş, zayıf ve çapraz dalları al, ardından gübre ver.",yaz:"Solan çiçekleri ilk beş yapraklı yaprağın üstünden kes; sıcakta sabah erken derin sula.",sonbahar:"Gübrelemeyi bırak ki dallar kışa odunlaşsın; dökülen hastalıklı yaprakları topla.",kis:"Soğuk bölgelerde aşı noktasının çevresine toprak ya da malç doldur."},
  lale:{ilkbahar:"Çiçek solunca tohum başını kopar; yaprakları kendiliğinden sararana kadar kesme.",yaz:"Yapraklar kuruyunca soğanları sökebilirsin; serin, kuru ve havadar bir yerde sakla.",sonbahar:"Ekim–kasım dikim zamanı: soğanları 15 cm derine, sivri ucu yukarı gelecek şekilde dik.",kis:"Soğuk dönem çiçeklenme için gerekli; saksıdaki soğanları sıcak eve alma."},
  orkide:{ilkbahar:"Çiçeklenme bittiyse ve kökler saksıyı doldurduysa kabuk harcıyla saksı değiştir.",yaz:"Öğle güneşinden koru; sıcak günlerde nemi artır ama yaprak arasında su bırakma.",sonbahar:"Gece sıcaklığının birkaç hafta 15–18 °C'ye düşmesi yeni çiçek dalını tetikler.",kis:"Kaloriferin üstünden ve soğuk camdan uzak tut; sulamayı biraz seyrelt."},
  papatya:{ilkbahar:"Kalabalıklaşan öbekleri bölerek çoğalt; tohum ekimi için de uygun dönem.",yaz:"Solan çiçekleri kestikçe yenisi gelir; kuraklıkta derin sula.",sonbahar:"Çiçeklenme bitince gövdeleri yere yakın kes.",kis:"Soğuğa dayanıklıdır; yalnızca su tutan toprakta çürümemesine dikkat et."},
  aycicegi:{ilkbahar:"Don tehlikesi geçince tohumları doğrudan yerine, 2–3 cm derine ek.",yaz:"Uzun boylu çeşitleri desteğe bağla; çiçeklenirken bol su ister.",sonbahar:"Tablanın arkası sararınca tablayı kes ve kurut; tohumları kuşlardan böyle korursun.",kis:"Tek yıllıktır; kurumuş bitkiyi sök, gelecek yıl başka bir yere ek."},
  lavanta:{ilkbahar:"Yeni sürgünler görününce hafif buda; odunlaşmış kısma kesme.",yaz:"Kurutmak için çiçekleri yarı açıkken kes; çiçeklenme sonrası şekil budaması yap.",sonbahar:"Gübre verme; toprağın süzek olduğundan, su birikmediğinden emin ol.",kis:"Asıl düşmanı soğuk değil ıslaklıktır; saksıdakileri yağmurdan koru, az sula."},
  karanfil:{ilkbahar:"Tepe uçlarını çimdikle; daha gür ve çok dallı olur.",yaz:"Solan çiçekleri kes; kökü sula, yaprakları kuru tut.",sonbahar:"Çelikle çoğaltmak için uygun zaman.",kis:"Saksıdakileri serin ve aydınlık bir yerde tut, az sula."},
  sumbul:{ilkbahar:"Çiçek solunca sapı kes; yaprakları kendiliğinden sararana kadar bırak.",yaz:"Soğanlar dinlenmede; sulamaya gerek yok.",sonbahar:"Soğanları 10–15 cm derine dik. İçeride çiçek açtırmak için saksıya alıp serin ve karanlık yerde köklendir.",kis:"Köklenen saksıları filizler 5 cm olunca aydınlığa al."},
  nergis:{ilkbahar:"Çiçek solunca baş kısmını kopar; yaprakları en az altı hafta kesme.",yaz:"Kalabalık öbekleri yapraklar kuruyunca söküp ayırabilirsin.",sonbahar:"Eylül–ekim dikim zamanı: soğan boyunun 2–3 katı derine.",kis:"Soğuğa dayanıklıdır; ek bir şey gerekmez."},
  kasimpati:{ilkbahar:"Eski öbekleri böl ya da çelikle çoğalt.",yaz:"Temmuz ortasına kadar uçları çimdikle; daha toplu ve çok çiçekli olur.",sonbahar:"Asıl çiçeklenme zamanı: solan çiçekleri temizle, toprağı nemli tut.",kis:"Çiçek bitince gövdeleri 10 cm'ye kes; soğukta kökü malçla koru."},
  ortanca:{ilkbahar:"Yalnızca kurumuş dalları ve eski çiçek başlarını al; çoğu çeşit geçen yılın dalında çiçek açar.",yaz:"Sabah güneşi, öğleden sonra gölge; sıcakta her gün sulamak gerekebilir.",sonbahar:"Gübrelemeyi bırak. Mavi renk istiyorsan toprağı asidik tut.",kis:"Kuru çiçek başlarını bahara kadar bırak; altındaki tomurcukları dondan korur."},
  menekse:{ilkbahar:"Saksı değiştirme ve yaprak çeliğiyle çoğaltma zamanı.",yaz:"Doğrudan güneşten koru; oda sıcaklığındaki suyla alttan sula.",sonbahar:"Günler kısalınca daha aydınlık bir pencereye taşı.",kis:"Soğuk camdan uzak tut; 16 °C'nin altına düşmesin."},
  gerbera:{ilkbahar:"Daha büyük saksıya alırken kök boğazını gömme.",yaz:"Bol ışık ister; solan çiçekleri sapıyla birlikte dibinden çek.",sonbahar:"Sulamayı azalt; yaprakların üstüne su gelmesin.",kis:"İçeride serin ve aydınlık bir yerde dinlendir, az sula."},
  sakayik:{ilkbahar:"Ağır çiçekler eğilmesin diye filizlenirken destek halkası koy.",yaz:"Çiçek solunca baş kısmını kes; yaprakları sonbahara kadar bırak.",sonbahar:"Dikim ve bölme zamanı. Gözler toprağın en fazla 5 cm altında kalsın; daha derine gömülürse çiçek vermez.",kis:"Yaprakları yerden kes; soğuk dönem çiçeklenme için gerekli."},
  zeytin:{ilkbahar:"Budama zamanı: ağacın içini havalandır, kurumuş dalları al.",yaz:"Kuraklığa dayanıklıdır; saksıdakileri toprak tamamen kuruyunca derin sula.",sonbahar:"Hasat zamanı (ekim–aralık); gübrelemeyi bırak.",kis:"Genç ağaçlar −7 °C'nin altında zarar görebilir; saksıdakileri korunaklı bir yere al."},
  monstera:{"ilkbahar":"Saksı değiştirme ve gübrelemeye başlama zamanı; yeni yapraklar açılır.","yaz":"Hızlı büyür: düzenli sula, ayda bir gübrele, öğle güneşinden koru.","sonbahar":"Sulamayı seyrelt, gübreyi bırak; soğuk camdan uzaklaştır.","kis":"Büyüme yavaşlar; toprak iyice kuruyunca sula, kaloriferden uzak tut."},
  pothos:{"ilkbahar":"Uzayan dalları kesip suda köklendirerek çoğalt.","yaz":"Toprak yarısına kadar kuruyunca sula; 4–6 haftada bir gübre ver.","sonbahar":"Işık azalınca daha aydınlık bir yere taşı.","kis":"Sulamayı azalt; yaprak sararması çoğunlukla fazla sudandır."},
  pasakilici:{"ilkbahar":"Kalabalıklaşan saksıyı bölerek çoğalt.","yaz":"Ayda bir sulama genellikle yeter; yarım dozda gübre verebilirsin.","sonbahar":"Sulamayı azaltmaya başla.","kis":"Ayda bir ya da daha az sula; 10 °C altında bırakma."},
  zz:{"ilkbahar":"Gerekirse bir boy büyük saksıya al; yumrular saksıyı zorlayabilir.","yaz":"Toprak kuruyunca derin sula; parlak dolaylı ışıkta yeni sürgün verir.","sonbahar":"Sulamayı seyrelt.","kis":"3–4 haftada bir sulama yeter."},
  aloe:{"ilkbahar":"Yavruları ana bitkiden ayırıp ayrı saksılara dik.","yaz":"Balkona çıkarabilirsin; doğrudan güneşe yavaş yavaş alıştır.","sonbahar":"Gece 10 °C'nin altına düşmeden içeri al.","kis":"Ayda bir sula; aydınlık bir pencerede tut."},
  kaktus:{"ilkbahar":"Sulamaya yavaş yavaş yeniden başla; saksı değiştirme zamanı.","yaz":"Toprak tamamen kuruyunca sula, ayda bir kaktüs gübresi ver.","sonbahar":"Sulamayı azalt, gübreyi kes.","kis":"Serin ve aydınlık yerde neredeyse susuz dinlendir; bu dönem çiçeklenmeyi sağlar."},
  sukulent:{"ilkbahar":"Yapraktan ve yavrudan çoğaltma zamanı.","yaz":"Kızgın öğle güneşinde yanabilir; sıcakta toprağa sula, rozete değil.","sonbahar":"Sulamayı azalt; gece soğumadan içeri al.","kis":"En aydınlık pencere; çok az su."},
  barisicegi:{"ilkbahar":"Gerekirse saksı değiştir; gübrelemeye başla.","yaz":"Toprak kurumasın; sıcakta sık kontrol et.","sonbahar":"Gübreyi azalt; ışık azalınca pencereye yaklaştır.","kis":"Kalorifer havasına karşı nemi artır; sulamayı biraz seyrelt."},
  ataturkcicegi:{"ilkbahar":"Renkli yapraklar dökülünce dalları 10–15 cm'ye kadar kısalt.","yaz":"Balkonda yarı gölgede büyütebilirsin; ayda bir gübrele.","sonbahar":"Yeniden renklenmesi için ekimden itibaren her gece 14 saat tam karanlık ver.","kis":"Renklenme zamanı: sabit sıcaklık, aydınlık ve cereyansız oda."},
  sardunya:{"ilkbahar":"Kışlattığın bitkileri buda; balkona çıkarmadan önce dona dikkat et.","yaz":"Asıl çiçeklenme: solan çiçekleri kopar, 2 haftada bir gübrele.","sonbahar":"Çelik al; ilk donlardan önce saksıları içeri al.","kis":"Serin, aydınlık odada az suyla dinlendir."},
  begonya:{"ilkbahar":"Yumrulu türleri yeniden saksıla, sulamaya başla.","yaz":"Yarı gölgede tut; yaprakları ıslatmadan sula.","sonbahar":"Yumrulu türlerde yapraklar sararınca sulamayı kes, yumruyu kurut.","kis":"Saksıdakileri aydınlık, ılık odada tut; az sula."},
  kaucuk:{"ilkbahar":"Budama ve saksı değiştirme zamanı.","yaz":"Düzenli sula, ayda bir gübrele; yaprakları sil.","sonbahar":"Sulamayı azalt, yerini değiştirme.","kis":"Kalorifer yanından uzak tut; toprak üstten kuruyunca sula."},
  benjamin:{"ilkbahar":"Hafif budama yap; gübrelemeye başla.","yaz":"Düzenli sula; sabah güneşi iyi gelir.","sonbahar":"Işık azalınca yaprak dökebilir; yerini değiştirmeden en aydınlık noktada tut.","kis":"Cereyandan ve kaloriferden koru; sulamayı azalt."},
  paraagaci:{"ilkbahar":"Çelikle çoğalt; gerekirse saksı değiştir.","yaz":"Balkonda yarı gölgede tutabilirsin; toprak kuruyunca sula.","sonbahar":"Sulamayı azalt; serin geceler çiçek tomurcuğunu tetikler.","kis":"Serin, aydınlık yerde çok az suyla dinlendir; bu dönemde çiçek açabilir."},
  yukka:{"ilkbahar":"Saksı değiştirme zamanı; kuruyan alt yaprakları al.","yaz":"Balkonda yarı gölgeye çıkarabilirsin.","sonbahar":"Gece 10 °C altına düşmeden içeri al.","kis":"En aydınlık yerde, seyrek sula."},
  difenbahya:{"ilkbahar":"Boylanan gövdeyi eldivenle kısaltabilirsin; kesilen parça köklenir.","yaz":"Düzenli sula, nemi yüksek tut.","sonbahar":"Gübreyi bırak, sulamayı azalt.","kis":"16 °C altına düşmesin; soğuk camdan uzak tut."},
  antoryum:{"ilkbahar":"Kabuklu, havadar toprakla saksı değiştir.","yaz":"Nemi yüksek tut; ayda bir fosforlu gübre ver.","sonbahar":"Işık azalınca pencereye yaklaştır.","kis":"Kuru kalorifer havasına karşı nemli çakıl tabağı kullan."},
  kalanso:{"ilkbahar":"Çiçek bitince solan demetleri kes; gerekirse saksı değiştir.","yaz":"Az sula; balkonda yarı gölgede tutabilirsin.","sonbahar":"Yeniden çiçek için 6 hafta uzun gece ver (günde 14 saat karanlık).","kis":"Çiçeklenme dönemi: aydınlık pencere, az su."},
  siklamen:{"ilkbahar":"Çiçeklenme biter; yapraklar sararınca sulamayı azalt.","yaz":"Yumruyu kuru ve serin dinlendir.","sonbahar":"Yeni yapraklar çıkınca alttan sulamaya başla.","kis":"Çiçeklenme dönemi: serin oda (10–18 °C), alttan sulama."},
  feslegen:{"ilkbahar":"Don geçince tohum ek ya da fide dik.","yaz":"Uçlarından hasat et, çiçek tomurcuklarını kopar, sık sula.","sonbahar":"Soğuk gelmeden son hasadı yap; yaprakları kurut ya da dondur.","kis":"Tek yıllık gibi yetişir; içeride güneşli pencerede bir süre yaşatılabilir."},
  nane:{"ilkbahar":"Yeni sürgünler gelir; saksıyı böl ve toprağı tazele.","yaz":"Sık hasat et, toprak kurumasın.","sonbahar":"Dalları yere yakın kes.","kis":"Toprak altında dinlenir; saksıyı dondan koru."},
  biberiye:{"ilkbahar":"Çiçekten sonra hafif buda; çelik al.","yaz":"Sıcağı sever, az sula.","sonbahar":"Saksıdakini sert soğuklardan önce korunaklı bir yere hazırla.","kis":"Islak ve soğuk toprak kökünü çürütür; seyrek sula."},
  yasemin:{"ilkbahar":"Yeni sürgünleri tele yönlendir; gübrelemeye başla.","yaz":"Çiçeklenme ve koku dönemi; düzenli sula.","sonbahar":"Çiçeklenme bitince buda.","kis":"Saksıdakini sert soğuktan koru; az sula."},
  begonvil:{"ilkbahar":"Hafif budama yap; çiçek gübresine başla.","yaz":"Asıl çiçeklenme; biraz susuz kalması daha çok çiçek açtırır.","sonbahar":"Çiçek bitince şekil budaması yap.","kis":"5 °C altında saksıdakini içeri ya da korunaklı yere al; çok az sula."},
  frezya:{"ilkbahar":"Çiçekte: serin ve aydınlık tut, solan çiçekleri al.","yaz":"Yapraklar sararınca suyu kes, soğanı dinlendir.","sonbahar":"Soğanları dik (ılık bölgede dışarıda, soğukta saksıda).","kis":"Saksıdakileri serin, aydınlık yerde büyüt."},
  sebboy:{"ilkbahar":"Çiçekte: solan başakları kes, toprak kurudukça sula.","yaz":"Sıcakta biter; tohum topla.","sonbahar":"Fideleri balkona ya da bahçeye dik.","kis":"Ilık bölgede kışın da açar; donda örtü."},
  lisyantus:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: dipten sula, solan çiçekleri al.","sonbahar":"Kesme dalları vazoya al.","kis":"Genellikle tek yıllık; saksıdakini serin, aydınlıkta dene."},
  kardelen:{"ilkbahar":"Yapraklar sararana kadar bırak.","yaz":"Soğan dinlenir; sulama.","sonbahar":"Soğanları dik; ağaç altı idealdir.","kis":"Ocak–martta açar; hiçbir şey yapma, seyret."},
  gelincik:{"ilkbahar":"Tohumu erken baharda serp; seyreltme yap.","yaz":"Çiçek: mayıs–haziran; tohum kapsüllerini bırak.","sonbahar":"Tohumu sonbaharda doğrudan toprağa serp.","kis":"Fideler kışı toprakta geçirir."},
  petunya:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Bol sula, haftada bir gübrele, solanları kopar.","sonbahar":"Ilk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  kadife:{"ilkbahar":"Tohumu nisan–mayısta ek.","yaz":"Çiçek: solanları al, dipten sula.","sonbahar":"İlk dona kadar açar; tohum topla.","kis":"Tek yıllık; toprakta kalmaz."},
  hercai:{"ilkbahar":"Çiçek doruğu: solanları kopar, ayda bir gübrele.","yaz":"Sıcakta biter; yerine yaz çiçeği dik.","sonbahar":"Ekim–kasımda dik.","kis":"Soğukta da açar; kar altında kalsa da toparlanır."},
  aslanagzi:{"ilkbahar":"Fideleri dik; uzunlara destek.","yaz":"İlk başak bitince kes; sıcakta yarı gölge iyi gelir.","sonbahar":"İkinci çiçek dönemi.","kis":"Ilık bölgede kışı geçirebilir."},
  zinya:{"ilkbahar":"Toprak ısınınca (mayıs) tohum ek.","yaz":"Çiçek: kestikçe yenisini açar; dipten sula.","sonbahar":"Tohum topla.","kis":"Tek yıllık; toprakta kalmaz."},
  kozmos:{"ilkbahar":"Mayısta tohumu doğrudan ek.","yaz":"Çiçek: uzunlara destek, solanları al.","sonbahar":"Kendi tohumunu döker; bırak.","kis":"Tek yıllık."},
  gazanya:{"ilkbahar":"Fideleri güneşli yere dik.","yaz":"Çiçek: az sula, solanları al.","sonbahar":"Açmaya devam eder.","kis":"Ilık bölgede dışarıda kalır; donda örtü."},
  portulaka:{"ilkbahar":"Don bitince tohum ya da fide dik.","yaz":"Çiçek: en sıcakta bile az su.","sonbahar":"Soğukla biter; tohum döker.","kis":"Tek yıllık."},
  glayol:{"ilkbahar":"Nisandan itibaren 2 haftada bir soğan dik.","yaz":"Çiçek: destek, haftada bir derin sulama.","sonbahar":"Yapraklar sararınca soğanları sök, kurut.","kis":"Soğanları serin, kuru ve karanlıkta sakla."},
  susen:{"ilkbahar":"Çiçek: nisan–mayıs; solan sapları kes.","yaz":"Ağustosta kalabalık öbekleri böl, yeniden dik.","sonbahar":"Kuru yaprakları temizle.","kis":"Dinlenir; su gerekmez."},
  dalya:{"ilkbahar":"Yumruları don bitince dik; az sula.","yaz":"Kazık çak, bol sula, potasyumlu gübre.","sonbahar":"Çiçek doruğu; ilk dondan sonra yumruları sök.","kis":"Yumruları kuru talaşta, donmayan serin yerde sakla."},
  camguzeli:{"ilkbahar":"Fideleri gölgeye dik.","yaz":"Toprağı hep nemli tut; 2 haftada bir gübre.","sonbahar":"Çelik alıp içeride kışlat.","kis":"İçeride aydınlık pencere önünde yaşatılabilir."},
  kamelya:{"ilkbahar":"Çiçekten sonra hafif budama, asit seven bitki gübresi.","yaz":"Gelecek yılın tomurcukları oluşur; kuruluğa izin verme.","sonbahar":"Tomurcuklar şişer; saksıyı yerinden oynatma.","kis":"Çiçek dönemi; donda saksıyı korunaklı yere al."},
  acelya:{"ilkbahar":"Çiçekten sonra budama ve saksı değişimi (asitli toprak).","yaz":"Yarı gölgede dışarıda tutabilirsin.","sonbahar":"Serin havada tomurcuk bağlar.","kis":"Serin, aydınlık odada çiçekte; toprağı kurutma."},
  gardenya:{"ilkbahar":"Saksı değişimi, gübreye başla.","yaz":"Tomurcuk ve çiçek; nemi yüksek tut.","sonbahar":"Gübreyi azalt.","kis":"Aydınlık, serin (16 °C) oda; az su."},
  leylak:{"ilkbahar":"Çiçek: nisan–mayıs; biter bitmez buda.","yaz":"Yeni dallar gelecek yılın çiçeğini hazırlar; kurakta sula.","sonbahar":"Yaprak dökümü.","kis":"Soğuk dinlenme çiçek için gereklidir; budama yapma."},
  manolya:{"ilkbahar":"Kompost ver; genç ağacı düzenli sula.","yaz":"Çiçek: mayıs–temmuz.","sonbahar":"Kozalak gibi meyveleri olgunlaşır.","kis":"Her dem yeşildir; sert donda genç ağacı koru."},
  erguvan:{"ilkbahar":"Nisan: yapraklardan önce çiçek açar.","yaz":"Kurakta genç ağacı sula.","sonbahar":"Mor bakla meyveleri olgunlaşır.","kis":"Kuru dalları temizle."},
  hanimeli:{"ilkbahar":"Yeni sürgünleri tele yönlendir.","yaz":"Çiçek: akşam kokusu; kurakta sula.","sonbahar":"Çiçekten sonra seyrelt.","kis":"Dinlenir; budamayı bahara bırak."},
  morsalkim:{"ilkbahar":"Nisan: salkımlar açar.","yaz":"Uzun sürgünleri 5–6 yaprak bırakarak kısalt.","sonbahar":"Yaprak dökümü.","kis":"Kısa dalları 2–3 göz bırakarak buda."},
  cuhacicegi:{"ilkbahar":"Çiçek bitince bahçede gölgeye dik.","yaz":"Dinlenir; gölgede nemli tut.","sonbahar":"Yeniden yaprak verir.","kis":"Çiçek dönemi: serin, aydınlık yer."},
  gala:{"ilkbahar":"Yumruları dik; filiz çıkınca sulamayı artır.","yaz":"Çiçek; renkli çeşitleri çiçekten sonra az sula.","sonbahar":"Renkli çeşitlerde yumruyu dinlendir.","kis":"Yumruları donmayan yerde sakla."},
  amarilis:{"ilkbahar":"Çiçekten sonra yaprakları büyüt, gübrele.","yaz":"Dışarıda yarı gölgede büyüt.","sonbahar":"Suyu kes, 8–10 hafta serin ve kuru dinlendir.","kis":"Sulamaya başla; 6–8 haftada çiçek."},
  kurdele:{"ilkbahar":"Saksı değiştir, yavruları köklendir.","yaz":"Dolaylı ışık, düzenli su.","sonbahar":"Gübreyi azalt.","kis":"Kalorifer yanından uzak tut."},
  kalatea:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Nemi yüksek tut; güneşten koru.","sonbahar":"Gübreyi azalt.","kis":"Kuru havaya karşı nemli çakıl tabağı."},
  bambu:{"ilkbahar":"Suyu tazele; kabı temizle.","yaz":"Doğrudan güneşten koru.","sonbahar":"Seyreltik gübre (2 ayda bir).","kis":"Soğuk pencere camından uzak tut."},
  sarmasik:{"ilkbahar":"Uç alarak sıklaştır; saksı değiştir.","yaz":"Serin, gölgeli yer; kurutma.","sonbahar":"Çelik al.","kis":"Serin oda; kalorifer yanında örümcek akarına dikkat."},
  egrelti:{"ilkbahar":"Saksı değiştir, kalabalığı böl.","yaz":"Nemli tut; askıda gölgede dışarıda olabilir.","sonbahar":"Kuru yaprakları temizle.","kis":"Kuru havaya karşı nem."},
  kekik:{"ilkbahar":"Hafif buda; yeni fideleri dik.","yaz":"Çiçekten önce hasat; az su.","sonbahar":"Kuru dalları temizle.","kis":"Saksıdakini ıslak kalmayacak yerde tut."},
  adacayi:{"ilkbahar":"Yaşlı dalları üçte bir kısalt.","yaz":"Hasat; az su.","sonbahar":"Yaprak topla, gölgede kurut.","kis":"Kuruda bırak; tabakta su olmasın."},
  limon:{"ilkbahar":"Dışarı çıkar (don bitince); gübreye başla.","yaz":"Güneşte, derin sulama; meyve tutar.","sonbahar":"Gübreyi azalt; ilk soğukta içeri al.","kis":"8–12 °C aydınlık oda; az su."},
  ranunkulus:{"ilkbahar":"Çiçek dönemi; kesme çiçek için tomurcukta kes.","yaz":"Yapraklar sararınca yumruyu sök, kurut.","sonbahar":"Yumruları ıslatıp dik.","kis":"Fideleri dondan koru."},
  anemon:{"ilkbahar":"Çiçek: mart–nisan.","yaz":"Yumru dinlenir; sulama.","sonbahar":"Yumruları ıslatıp dik.","kis":"Ilık bölgede kışın da açar."},
  fusya:{"ilkbahar":"Uç alarak gürleştir; dışarı çıkar.","yaz":"Yarı gölge, düzenli su, haftalık gübre.","sonbahar":"Çiçek sürer; soğukta içeri al.","kis":"5–10 °C aydınlık yerde az suyla kışlat."},
  yilbasikaktusu:{"ilkbahar":"Saksı değişimi; gübreye başla.","yaz":"Gölgeli balkonda yaz geçirebilir.","sonbahar":"Eylül–ekim: serin ve uzun gece (tomurcuk bağlar).","kis":"Çiçek: yerini değiştirme; toprak kurudukça sula."},
  filodendron:{"ilkbahar":"Saksı değiştir, çelik al, gübreye başla.","yaz":"Dolaylı ışık, düzenli su, ayda bir gübre.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  kemanyaprak:{"ilkbahar":"Saksı değişimi ve hafif budama.","yaz":"En parlak dolaylı ışık; derin ve seyrek sula.","sonbahar":"Yer değiştirmeden ışığa yakın tut.","kis":"Az su; soğuk camdan ve kaloriferden uzak."},
  dracena:{"ilkbahar":"Saksı değiştir; uzun gövdeyi kesip dallandır.","yaz":"Dolaylı ışık; toprak yarıya kadar kuruyunca sula.","sonbahar":"Gübreyi kes.","kis":"Ayda 1–2 kez su yeter."},
  kentia:{"ilkbahar":"Gübreye başla; gerekiyorsa saksı değiştir.","yaz":"Ilık duşla yaprakları yıka.","sonbahar":"Gübreyi azalt.","kis":"Az su; ışığa yakın tut."},
  areka:{"ilkbahar":"Saksı değişimi; gübreye başla.","yaz":"Nemi yüksek tut, bol dolaylı ışık.","sonbahar":"Gübreyi azalt.","kis":"Kuru havaya karşı nemlendirici."},
  sikas:{"ilkbahar":"Yeni yaprak dönemi: saksıyı oynatma.","yaz":"Balkonda güneşte; toprak kurudukça sula.","sonbahar":"İçeri al; suyu azalt.","kis":"Aydınlık, serin oda; çok az su."},
  aglaonema:{"ilkbahar":"Saksı değiştir, yavruları ayır.","yaz":"Dolaylı ışık, düzenli su.","sonbahar":"Gübreyi azalt.","kis":"15 °C üstünde, az su."},
  singonyum:{"ilkbahar":"Uç al, saksı değiştir.","yaz":"Nemi yüksek tut; hızlı büyür.","sonbahar":"Gübreyi azalt.","kis":"Az su; soğuk camdan uzak."},
  peperomya:{"ilkbahar":"Yaprak çeliği al.","yaz":"Dolaylı ışık; az su.","sonbahar":"Gübreyi kes.","kis":"Toprak tamamen kurumadan sulama."},
  pilea:{"ilkbahar":"Yavruları ayır, saksı değiştir.","yaz":"Haftada bir döndür; dolaylı ışık.","sonbahar":"Gübreyi azalt.","kis":"Serin olabilir; az su."},
  fitonya:{"ilkbahar":"Uç al, çelik köklendir.","yaz":"Nemli tut; güneşten koru.","sonbahar":"Gübreyi azalt.","kis":"Kuru havaya karşı fanus ya da nemli tabak."},
  maranta:{"ilkbahar":"Saksı değişimi, gübreye başla.","yaz":"Nemli tut; dolaylı ışık.","sonbahar":"Gübreyi azalt.","kis":"Kalorifer yanından uzak; ılık su."},
  aspidistra:{"ilkbahar":"Kalabalığı böl.","yaz":"Gölgede tut; ara sıra sula.","sonbahar":"Bir şey yapma.","kis":"Serin koridor uygundur; çok az su."},
  sefleria:{"ilkbahar":"Budayıp şekil ver; saksı değiştir.","yaz":"Dolaylı ışık, düzenli su.","sonbahar":"Gübreyi azalt.","kis":"Aydınlık yer; az su."},
  krotan:{"ilkbahar":"Saksı değişimi, gübre.","yaz":"Bol ışık; yaprakları nemlendir.","sonbahar":"Gübreyi azalt.","kis":"Sıcak ve aydınlık tut; cereyandan koru."},
  kolius:{"ilkbahar":"Fideleri don bitince dışarı çıkar.","yaz":"Uç al, çiçek başaklarını kopar, bol su.","sonbahar":"Çelik alıp içeri al.","kis":"Çelikleri aydınlık pencerede kışlat."},
  hoya:{"ilkbahar":"Gübreye başla.","yaz":"Bol ışık; toprak kurudukça sula.","sonbahar":"Çiçek sapları kalsın.","kis":"Serin ve kuru tut; az su çiçek bağlatır."},
  guzmanya:{"ilkbahar":"Yavruları ayırıp dik.","yaz":"Hazne suyunu tazele; nemli tut.","sonbahar":"Renk aylarca sürer.","kis":"Ilık oda; az su."},
  tillandsia:{"ilkbahar":"Haftada bir ıslat.","yaz":"Haftada iki kez ıslat; havadar tut.","sonbahar":"Haftada bir ıslat.","kis":"İki haftada bir ıslat; çabuk kurut."},
  telgraf:{"ilkbahar":"Uzayanları kes, saksıya geri dik.","yaz":"Bol ışık, düzenli su.","sonbahar":"Gübreyi azalt.","kis":"Az su; ışığa yakın."},
  alokasya:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Nemli, sıcak ve aydınlık tut.","sonbahar":"Gübreyi kes.","kis":"Dinlenebilir; suyu azalt, yaprak düşerse paniğe kapılma."},
  cennetkusu:{"ilkbahar":"Gübreye başla; dışarı çıkar.","yaz":"Güneş ve düzenli su.","sonbahar":"İçeri al.","kis":"Serin (12–15 °C) ve aydınlık; az su."},
  kuskonmaz:{"ilkbahar":"Kalabalığı böl, saksı değiştir.","yaz":"Dolaylı ışık; düzenli su.","sonbahar":"Kuru dalları kes.","kis":"Kuru havaya karşı nem."},
  salonpalmiyesi:{"ilkbahar":"Gübreye başla.","yaz":"Dolaylı ışık, düzenli su.","sonbahar":"Gübreyi azalt.","kis":"Az su; nemli hava."},
  gloksinya:{"ilkbahar":"Yumruyu dik; sulamaya başla.","yaz":"Çiçek dönemi: dipten sula.","sonbahar":"Suyu azalt, yapraklar kurusun.","kis":"Yumruyu kuru ve serin yerde dinlendir."},
  litops:{"ilkbahar":"Eski yapraklar kuruyunca çok az sula.","yaz":"Dinlenir; sulama.","sonbahar":"Çiçek dönemi; az su.","kis":"Sulama; yeni yapraklar eskilerden beslenir."},
  havortiya:{"ilkbahar":"Yavruları ayır.","yaz":"Hafif gölge; az su.","sonbahar":"Büyüme dönemi; kurudukça sula.","kis":"Çok az su."},
  esekkuyrugu:{"ilkbahar":"Saksı değişimi gerekiyorsa şimdi.","yaz":"Sabah güneşi; kurudukça sula.","sonbahar":"Suyu azalt.","kis":"Serin ve aydınlık; ayda bir su."},
  incidizisi:{"ilkbahar":"Çelik al.","yaz":"Parlak ışık; boncuklar buruşunca sula.","sonbahar":"Küçük beyaz çiçekler açabilir.","kis":"Serin ve kuru tut."},
  sinekkapan:{"ilkbahar":"Saksı değişimi (gübresiz turba).","yaz":"Güneşte, tabakta saf su.","sonbahar":"Yavaşlar; suyu azalt.","kis":"5–10 °C'de dinlendir; toprak nemli kalsın."},
  agav:{"ilkbahar":"Yavruları ayır.","yaz":"Güneşte; ayda bir derin su.","sonbahar":"Suyu kes.","kis":"Donda saksıyı içeri al ya da örtü."},
  dikenlertaci:{"ilkbahar":"Eldivenle buda; gübreye başla.","yaz":"Güneşte açar; kurudukça sula.","sonbahar":"Gübreyi azalt.","kis":"Az su; 13 °C üstünde tut."},
  atescicegi:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  lobelya:{"ilkbahar":"Fideleri nisan sonunda dik.","yaz":"Nemli tut; yaz ortasında yarıya kadar kes.","sonbahar":"Serin havada yeniden açar.","kis":"Tek yıllık; yenisini baharda al."},
  mine:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  bakopa:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Her gün kontrol et; kurutma.","sonbahar":"Açmaya devam eder.","kis":"Aydınlık, serin yerde kışlatılabilir."},
  lantana:{"ilkbahar":"Sert buda; gübreye başla.","yaz":"Güneşte açar; kurudukça sula.","sonbahar":"Çiçek sürer.","kis":"Saksıdakini 8–10 °C'de az suyla kışlat."},
  zakkum:{"ilkbahar":"Hafif budama ve gübre.","yaz":"Çiçek; kurakta derin sula.","sonbahar":"Solmuş salkımları al.","kis":"Soğuk bölgede saksıyı korunaklı yere al."},
  hibiskus:{"ilkbahar":"Buda, dışarı çıkar, gübreye başla.","yaz":"Güneşli balkon, bol su, haftalık gübre.","sonbahar":"İçeri al.","kis":"Aydınlık, 15 °C civarı; az su."},
  mercancani:{"ilkbahar":"Kuru yaprakları temizle; kompost.","yaz":"Gölgede tut; kurutma.","sonbahar":"Renkler koyulaşır.","kis":"Her dem kalır; yükselen gövdeyi toprakla ört."},
  gulhatmi:{"ilkbahar":"Fideleri yerine dik; destek koy.","yaz":"Çiçek; dipten sula.","sonbahar":"Tohum topla; sapları kes.","kis":"Rozet halinde kışlar."},
  latincicegi:{"ilkbahar":"Nisan–mayısta tohumu doğrudan ek.","yaz":"Çiçek ve hasat; gübre verme.","sonbahar":"Tohum topla.","kis":"Tek yıllık; donla biter."},
  aynisefa:{"ilkbahar":"Tohum ek ya da fide dik.","yaz":"Sıcakta dinlenir; solanları kopar.","sonbahar":"Tohumu yeniden ek; serinde açar.","kis":"Ilık bölgede kışın da açar."},
  husnuyusuf:{"ilkbahar":"Çiçek tomurcukları oluşur.","yaz":"Haziranda açar; solanları kes. Gelecek yıl için tohum ek.","sonbahar":"Fideleri yerine dik.","kis":"Kışı dışarıda geçirir."},
  unutmabeni:{"ilkbahar":"Çiçek doruğu; nemli tut.","yaz":"Biter; tohum dökmesine izin ver.","sonbahar":"Fideleri yerine dik.","kis":"Kışı dışarıda geçirir."},
  ekinezya:{"ilkbahar":"Öbekleri böl; yeni fide dik.","yaz":"Çiçek; kurakta derin sula.","sonbahar":"Tohum başlarını kuşlara bırak.","kis":"Kuru sapları bahara kadar kesme."},
  rudbekya:{"ilkbahar":"Böl ya da tohum ek.","yaz":"Çiçek; solanları kes.","sonbahar":"Çiçek sürer; tohum topla.","kis":"Toprak üstü kurur; kökler kışlar."},
  lupen:{"ilkbahar":"Genç sürgünleri salyangozdan koru.","yaz":"Çiçek; solan başakları kes.","sonbahar":"Tohum topla.","kis":"Kışı dışarıda geçirir."},
  hezaren:{"ilkbahar":"Destek koy; salyangoza dikkat.","yaz":"Çiçek; sonra kesip ikinci çiçeği bekle.","sonbahar":"Sapları kes.","kis":"Kışı toprakta geçirir."},
  yuksukotu:{"ilkbahar":"İkinci yıl: çiçek sapı yükselir.","yaz":"Haziranda açar; tohum dökmesine izin ver.","sonbahar":"Fideleri yerine dik.","kis":"Rozet halinde kışlar."},
  hosta:{"ilkbahar":"Salyangoz önlemi; öbekleri böl.","yaz":"Gölge ve nem; çiçek sapları yükselir.","sonbahar":"Yapraklar sararır.","kis":"Toprak altında dinlenir."},
  agapantus:{"ilkbahar":"Gübreye başla.","yaz":"Çiçek; düzenli sula.","sonbahar":"Suyu azalt.","kis":"Saksıyı serin, aydınlık ve donsuz yerde tut."},
  gunguzeli:{"ilkbahar":"Böl, dik, gübrele.","yaz":"Çiçek; solanları kopar.","sonbahar":"Kuru yaprakları temizle.","kis":"Dinlenir."},
  kana:{"ilkbahar":"Rizomları don bitince dik.","yaz":"Bol su ve gübre; çiçek.","sonbahar":"İlk dondan sonra rizomları sök.","kis":"Rizomları donmayan, kuru yerde sakla."},
  terslale:{"ilkbahar":"Mart–nisan: çiçek.","yaz":"Soğan dinlenir; sulama.","sonbahar":"Soğanları yan yatırarak dik.","kis":"Toprakta kışlar."},
  muskari:{"ilkbahar":"Çiçek: mart–nisan.","yaz":"Soğan dinlenir.","sonbahar":"Soğanları dik; yapraklar sonbaharda çıkar.","kis":"Toprakta kışlar."},
  cigdem:{"ilkbahar":"Çiçek; yaprakları sararana kadar kesme.","yaz":"Soğan dinlenir.","sonbahar":"Soğanları dik.","kis":"Kış sonu ilk çiçekler."},
  simbidyum:{"ilkbahar":"Saksı değişimi ve bölme.","yaz":"Yarı gölgede dışarıda; düzenli su.","sonbahar":"Serin geceler tomurcuk bağlatır; ilk soğukta içeri al.","kis":"Çiçek: serin, aydınlık oda."},
  aster:{"ilkbahar":"Böl; gübre.","yaz":"Haziran başı uç al; kurakta sula.","sonbahar":"Çiçek doruğu.","kis":"Kuru sapları kes."},
  cipsofila:{"ilkbahar":"Fideleri güneşli yere dik.","yaz":"Çiçek; kesip kurut.","sonbahar":"Sapları kes.","kis":"Kışı toprakta geçirir; ıslak kalmasın."},
  limonyum:{"ilkbahar":"Fideleri dik.","yaz":"Çiçek; kurutmak için kes.","sonbahar":"Tohum topla.","kis":"Ilık bölgede kışlar."},
  nilufer:{"ilkbahar":"Sepeti gübrele; derine indir.","yaz":"Çiçek; sararan yaprakları al.","sonbahar":"Yapraklar azalır.","kis":"Donmayacak derinlikte kalsın."},
  saatcicegi:{"ilkbahar":"Seyreltme budaması.","yaz":"Çiçek; düzenli su.","sonbahar":"Meyveler turunculaşır.","kis":"Kökü malçla koru."},
  acemborusu:{"ilkbahar":"Yeni sürgünleri yönlendir.","yaz":"Çiçek; kurakta sula.","sonbahar":"Bakla meyveler.","kis":"Sert budama zamanı."},
  gunduzsefasi:{"ilkbahar":"Tohumu ıslatıp ek.","yaz":"Çiçek; tel ver.","sonbahar":"Tohum topla (çocuklardan uzak).","kis":"Tek yıllık; donla biter."},
  aksamsefasi:{"ilkbahar":"Tohum ek ya da yumruyu dik.","yaz":"Akşam açar; kurakta sula.","sonbahar":"Tohum toplanır.","kis":"Soğukta yumruyu sök, kuru sakla."},
  klematis:{"ilkbahar":"Budama grubuna göre buda; gübre.","yaz":"Çiçek; kök bölgesini serin tut.","sonbahar":"Tohum başları süs olur.","kis":"Malçla koru."},
  yildizyasemini:{"ilkbahar":"Gübre; yeni dalları yönlendir.","yaz":"Haziran: kokulu çiçek.","sonbahar":"Çiçekten sonra hafif budama.","kis":"Her dem yeşil; sert donda örtü."},
  domates:{"ilkbahar":"Fideleri mayısta, don bitince dik; kazık çak.","yaz":"Koltukları al, düzenli sula, haftalık gübre; hasat.","sonbahar":"Son meyveleri topla; yeşilleri içeride olgunlaştır.","kis":"Tek yıllık; saksı toprağını yenile."},
  biber:{"ilkbahar":"Fideleri toprak ısınınca dik.","yaz":"Hasat; düzenli su ve gübre.","sonbahar":"Son meyveleri topla.","kis":"Saksıdakini aydınlık içeride kışlatmayı deneyebilirsin."},
  cilek:{"ilkbahar":"Çiçek ve meyve; saman ser.","yaz":"Hasat; kol sürgünlerini köklendir.","sonbahar":"Yeni bitkileri dik; yaşlı yaprakları temizle.","kis":"Saksıyı dondan koru."},
  maydanoz:{"ilkbahar":"Tohum ek; hasada başla.","yaz":"Yarı gölgede tut; düzenli kes.","sonbahar":"Hasat sürer.","kis":"Pencere önünde saksıda devam eder."},
  dereotu:{"ilkbahar":"Tohumu doğrudan ek.","yaz":"Sıcakta çiçeğe kaçar; tohum topla.","sonbahar":"Yeniden ek.","kis":"Ilık bölgede dışarıda büyür."},
  roka:{"ilkbahar":"Ek ve hasat et.","yaz":"Sıcakta acılaşır; yarı gölgeye al.","sonbahar":"En iyi ekim zamanı.","kis":"Ilık bölgede ve serada büyür."},
  melisa:{"ilkbahar":"Öbekleri böl; hasada başla.","yaz":"Çiçekten önce hasat; yarıya kadar kes.","sonbahar":"Son hasat.","kis":"Toprak üstü kurur; kökler kışlar."},
  caypapatyasi:{"ilkbahar":"Tohumu yüzeye serp.","yaz":"Çiçekleri topla, kurut.","sonbahar":"Yeniden tohum serp.","kis":"Fideler kışı dışarıda geçirir."},
  kisnis:{"ilkbahar":"Tohum ek.","yaz":"Çiçeğe kaçar; tohum topla.","sonbahar":"Yeniden ek; serin hava sever.","kis":"Ilık bölgede kışın da büyür."},
  frenksogani:{"ilkbahar":"Öbekleri böl; hasat başlar.","yaz":"Çiçekleri kes ya da salataya kat.","sonbahar":"Hasat sürer.","kis":"Toprak üstü kurur; baharda yeniden sürer."},
  limonotu:{"ilkbahar":"Dışarı çıkar; böl.","yaz":"Güneşte bol su; hasat.","sonbahar":"İçeri al.","kis":"Aydınlık, ılık yerde az suyla kışlat."},
  defne:{"ilkbahar":"Şekil budaması; gübre.","yaz":"Yaprak topla; düzenli su.","sonbahar":"Yaprakları kurut.","kis":"Saksıyı dondan koru."},
  stevya:{"ilkbahar":"Fideleri dışarı çıkar.","yaz":"Uç al; çiçekten önce hasat.","sonbahar":"Son hasat; kurut.","kis":"Aydınlık, serin yerde kışlat."},
  mersin:{"ilkbahar":"Gübre; şekil budaması.","yaz":"Çiçek; düzenli su.","sonbahar":"Mor meyveler olgunlaşır.","kis":"Saksıyı dondan koru."},
  nar:{"ilkbahar":"Kök sürgünlerini al; gübre.","yaz":"Çiçek ve meyve tutumu; düzenli su.","sonbahar":"Hasat.","kis":"Hafif budama."},
  incir:{"ilkbahar":"Yeni sürgünler; genç ağacı sula.","yaz":"Hasat; çok sulama (meyve çatlar).","sonbahar":"Yaprak dökümü.","kis":"Budama zamanı."},
  mimoza:{"ilkbahar":"Çiçekten sonra buda.","yaz":"Kurakta genç ağacı sula.","sonbahar":"Tomurcuklar oluşur.","kis":"Ocak–mart: çiçek."},
  japonakcaagaci:{"ilkbahar":"Yeni yapraklar; geç dondan koru.","yaz":"Öğleden sonra gölge, düzenli su.","sonbahar":"Renk gösterisi.","kis":"Hafif şekil budaması."},
  simsir:{"ilkbahar":"Budama; gübre.","yaz":"Şimşir güvesini kontrol et.","sonbahar":"Son budama eylülde.","kis":"Kar yükünü silkele."},
  kartopu:{"ilkbahar":"Çiçek; yaprak bitini kontrol et.","yaz":"Çiçekten sonra buda; düzenli su.","sonbahar":"Kırmızı meyveler.","kis":"Dinlenir."},
  atesdikeni:{"ilkbahar":"Çiçek; hafif budama.","yaz":"Meyveler oluşur.","sonbahar":"Meyve gösterisi.","kis":"Meyveleri kuşlara bırak."},
  kurtbagri:{"ilkbahar":"Çit budaması.","yaz":"Çiçek; ikinci budama.","sonbahar":"Son budama.","kis":"Dinlenir."},
  ihlamur:{"ilkbahar":"Genç ağacı sula.","yaz":"Haziran: çiçekleri topla, gölgede kurut.","sonbahar":"Yaprak dökümü.","kis":"Kuru dalları al."},
  kanaryahurmasi:{"ilkbahar":"Gübre; böcek kontrolü.","yaz":"Genç bitkiyi sula.","sonbahar":"Kuru yaprakları kes.","kis":"Sert donda genç bitkiyi ört."},
  okaliptus:{"ilkbahar":"Saksıdakini buda.","yaz":"Kurakta sula.","sonbahar":"Dalları kesip kurut.","kis":"Sert donda koru."},
  protea:{"ilkbahar":"Çiçek; kesip vazoya al.","yaz":"Az su; havadar tut.","sonbahar":"Hafif şekil budaması.","kis":"Ilık bölgede dışarıda; donda koru."},
  mandevilla:{"ilkbahar":"Dışarı çıkar; gübreye başla.","yaz":"Çiçek; düzenli su ve gübre.","sonbahar":"İçeri al.","kis":"Aydınlık, 12–15 °C; az su."},
  badem:{"ilkbahar":"Meyve tutumu; geç dondan koru.","yaz":"Hasat (yaz sonu).","sonbahar":"Yaprak dökümü.","kis":"Budama; şubatta çiçek."},
  japonkirazi:{"ilkbahar":"Çiçek gösterisi.","yaz":"Hafif budama yaz sonunda.","sonbahar":"Yapraklar kızarır.","kis":"Budama yapma."},
  kumzambagi:{"ilkbahar":"Yapraklar büyür; çok az su.","yaz":"Ağustos: çiçek; sulama.","sonbahar":"Tohum kapsülleri.","kis":"Dinlenir."},
  lotus:{"ilkbahar":"Rizomları sıcak suda dik.","yaz":"Çiçek; gübre tableti.","sonbahar":"Tohum kapsülleri süs olur.","kis":"Donmayacak derinlikte kalsın."},
  tuja:{"ilkbahar":"Hafif budama; gübre.","yaz":"Kurakta sula.","sonbahar":"Sonbahar budaması.","kis":"Kar yükünü silkele."},
  alstromerya:{"ilkbahar":"Çiçek başlar; saplarını çekerek kopar.","yaz":"Sıcakta dinlenir; yarı gölge iyi gelir.","sonbahar":"İkinci çiçek dönemi.","kis":"Kökleri malçla koru."},
  astilbe:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek: haziran–temmuz; toprağı nemli tut.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  sumbulteber:{"ilkbahar":"Yumruları don bitince dik.","yaz":"Çiçek: yaz sonu; düzenli su.","sonbahar":"Yapraklar sararınca yumruyu sök.","kis":"Yumruları kuru, ılık yerde sakla."},
  ebegumeci:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; yaprak ve çiçeği topla.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  peygambercicegi:{"ilkbahar":"Tohum ek; fideleri seyrelt.","yaz":"Çiçek; kesme çiçek için topla.","sonbahar":"Tohumu sonbaharda ek.","kis":"Fideler kışı dışarıda geçirir."},
  sarikantaron:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Haziran: çiçek tepelerini topla.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  nemesya:{"ilkbahar":"Fideleri dik; çiçek doruğu.","yaz":"Sıcakta dinlenir; yarıya kadar kes.","sonbahar":"Serinde yeniden açar.","kis":"Ilık bölgede kışlayabilir."},
  diasya:{"ilkbahar":"Fideleri dik.","yaz":"Çiçek; uzayanları kısalt.","sonbahar":"Serinde açmaya devam eder.","kis":"Tek yıllık gibi yetiştirilir."},
  afrikapapatyasi:{"ilkbahar":"Fideleri güneşe dik.","yaz":"Sıcakta dinlenir; az su.","sonbahar":"İkinci çiçek dalgası.","kis":"Ilık bölgede kışlar; donda koru."},
  bidens:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  skabiyoza:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; solanları kes.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  kediotu:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; solanları kes, tohum saçmasın.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  kisyasemini:{"ilkbahar":"Çiçekten sonra buda.","yaz":"Yeni dallar büyür; kurakta sula.","sonbahar":"Tomurcuklar oluşur.","kis":"Ocak–şubat: çiçek."},
  plumbago:{"ilkbahar":"Sert buda; dışarı çıkar.","yaz":"Çiçek; düzenli su ve gübre.","sonbahar":"Çiçek sürer; soğukta içeri al.","kis":"Serin, aydınlık yerde az suyla kışlat."},
  plumeria:{"ilkbahar":"Yapraklar çıkınca sulamaya başla.","yaz":"Çiçek; güneşte tut.","sonbahar":"Suyu azalt; içeri al.","kis":"Yaprak döker; kuru dinlendir."},
  dendrobium:{"ilkbahar":"Yeni gövdeler; gübre ve su.","yaz":"Yarı gölgede dışarıda büyüt.","sonbahar":"Serin ve kuru dinlendir (çiçek bağlar).","kis":"Tomurcuk görününce sulamaya başla."},
  onsidyum:{"ilkbahar":"Yeni sürgünler: gübreye başla.","yaz":"Yarı gölgede, nemli tut.","sonbahar":"Gübreyi azalt; serin geceler çiçek bağlatır.","kis":"Aydınlık pencere; az su."},
  terlikorkide:{"ilkbahar":"Yeni sürgünler: gübreye başla.","yaz":"Yarı gölgede, nemli tut.","sonbahar":"Gübreyi azalt; serin geceler çiçek bağlatır.","kis":"Aydınlık pencere; az su."},
  vanda:{"ilkbahar":"Gübre; köklere her gün su.","yaz":"Sıcak, nemli; bol ışık.","sonbahar":"Gübreyi azalt.","kis":"Ilık ve aydınlık tut."},
  kokulumenekse:{"ilkbahar":"Şubat–nisan: çiçek.","yaz":"Gölgede nemli tut.","sonbahar":"Kol sürgünlerini ayır.","kis":"Kışın son günlerinde açmaya başlar."},
  cancicegi:{"ilkbahar":"Saksı değişimi, gübre.","yaz":"Çiçek; solanları al.","sonbahar":"Kuru dalları kes.","kis":"Serin, aydınlık yer; az su."},
  horozibigi:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  gomfrena:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  rozetcicegi:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  vapurdumani:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  olmezcicek:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  sisliask:{"ilkbahar":"Tohumu yerine ek.","yaz":"Çiçek; kapsülleri kurut.","sonbahar":"Tohumu yeniden ek.","kis":"Fideler kışı dışarıda geçirir."},
  gaillardia:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; kurakta seyrek sula.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  koreopsis:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; solanları kes.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  civanpercemi:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; kesip kurut.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  floks:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; dipten sula, külleme kontrolü.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  liatris:{"ilkbahar":"Yumruları dik.","yaz":"Çiçek; kesme çiçek.","sonbahar":"Sapları kes.","kis":"Yumru toprakta kışlar; ıslak kalmasın."},
  mesalezambagi:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; solan sapları kes.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  krokosmia:{"ilkbahar":"Öbekleri böl; kompost ver.","yaz":"Çiçek; düzenli su.","sonbahar":"Kuru sapları temizle.","kis":"Toprak altında dinlenir."},
  alevzambagi:{"ilkbahar":"Yumruyu dik; tel ver.","yaz":"Çiçek; düzenli su ve gübre.","sonbahar":"Yapraklar sararınca suyu kes.","kis":"Yumruyu kuru ve ılık yerde dinlendir."},
  akyildiz:{"ilkbahar":"Çiçek; kesme çiçek.","yaz":"Soğan dinlenir.","sonbahar":"Soğanları dik.","kis":"Toprakta kışlar."},
  maviyildiz:{"ilkbahar":"Çiçek: mart.","yaz":"Soğan dinlenir.","sonbahar":"Soğanları dik.","kis":"Kış sonu ilk çiçekler."},
  noelgulu:{"ilkbahar":"Çiçek biter; tohum oluşur.","yaz":"Gölgede nemli tut.","sonbahar":"Kompost ver; eski yaprakları kes.","kis":"Aralık–mart: çiçek."},
  cadifindigi:{"ilkbahar":"Çiçekten sonra hafif budama.","yaz":"Kurakta sula.","sonbahar":"Yapraklar sarı-turuncu olur.","kis":"Ocak–şubat: kokulu çiçek."},
  funda:{"ilkbahar":"Çiçek biter; hafifçe kırp.","yaz":"Kuruyan toprağa dikkat.","sonbahar":"Tomurcuklar oluşur.","kis":"Çiçek; balkon saksısında da açar."},
  fenercicegi:{"ilkbahar":"Buda; gübreye başla.","yaz":"Çiçek; düzenli su.","sonbahar":"İçeri al.","kis":"Aydınlık pencerede açmaya devam eder."},
  melekborusu:{"ilkbahar":"Dışarı çıkar; gübre.","yaz":"Çiçek; bol su ve gübre.","sonbahar":"İlk soğukta içeri al; buda.","kis":"Serin, aydınlık; az su."},
  madagaskaryasemini:{"ilkbahar":"Gübreye başla.","yaz":"Çiçek; nemli tut.","sonbahar":"Gübreyi azalt.","kis":"Serin (13–15 °C) dinlendir."},
  klivya:{"ilkbahar":"Çiçek; ardından gübreye başla.","yaz":"Yarı gölgede dışarıda.","sonbahar":"Suyu azalt.","kis":"Kasım–ocak serin ve kuru; sap görünce su."},
  sussogani:{"ilkbahar":"Çiçek sapları yükselir.","yaz":"Çiçek; başlar kurur, süs olur.","sonbahar":"Soğanları dik.","kis":"Toprakta kışlar."},
  kokulubezelye:{"ilkbahar":"Çiçek; kestikçe açar.","yaz":"Sıcakta biter.","sonbahar":"Ilık bölgede tohum ek.","kis":"Fideleri dondan koru."},
  kelebekcalisi:{"ilkbahar":"Sert buda.","yaz":"Çiçek; solan başakları kes.","sonbahar":"Son çiçekler.","kis":"Dinlenir."},
  gelintaci:{"ilkbahar":"Çiçek; ardından buda.","yaz":"Kurakta sula.","sonbahar":"Yaprak dökümü.","kis":"Dinlenir."},
  mahonya:{"ilkbahar":"Çiçekten sonra hafif budama.","yaz":"Mavi meyveler.","sonbahar":"Kompost.","kis":"Kış sonu: kokulu sarı çiçek."},
  torenya:{"ilkbahar":"Fideleri don bitince dik.","yaz":"Çiçek dönemi: düzenli su, solanları al.","sonbahar":"İlk soğuklara kadar açar.","kis":"Tek yıllık gibi yetiştirilir; yenisini baharda al."},
  zebrabitkisi:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  ripsalis:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  stromanthe:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  kalpzinciri:{"ilkbahar":"Saksı değişimi; sulamayı artır.","yaz":"Parlak ışık; toprak kurudukça sula.","sonbahar":"Suyu azalt.","kis":"Serin ve kuru dinlendir."},
  filayagi:{"ilkbahar":"Saksı değişimi; sulamayı artır.","yaz":"Parlak ışık; toprak kurudukça sula.","sonbahar":"Suyu azalt.","kis":"Serin ve kuru dinlendir."},
  kusyuvasi:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  venussaci:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  rujbitkisi:{"ilkbahar":"Uçları kısalt; gübreye başla.","yaz":"Nemli, aydınlık.","sonbahar":"Gübreyi azalt.","kis":"Serin (15 °C) dinlenme çiçek bağlatır."},
  aeonium:{"ilkbahar":"Büyüme sürer; kurudukça sula.","yaz":"Dinlenir: gölgede, çok az su.","sonbahar":"Yeniden büyür; sulamaya başla.","kis":"Ana büyüme dönemi; dondan koru."},
  gasteria:{"ilkbahar":"Saksı değişimi; sulamayı artır.","yaz":"Parlak ışık; toprak kurudukça sula.","sonbahar":"Suyu azalt.","kis":"Serin ve kuru dinlendir."},
  mamillarya:{"ilkbahar":"Çiçek; sulamaya başla.","yaz":"Güneşte; kurudukça sula.","sonbahar":"Suyu azalt.","kis":"Serin ve kuru: sulama."},
  hintinciri:{"ilkbahar":"Gövde çelikleri dik.","yaz":"Çiçek ve meyve; az su.","sonbahar":"Meyve hasadı.","kis":"Donda genç bitkiyi koru."},
  orkidekaktusu:{"ilkbahar":"Tomurcuklar; yerini değiştirme.","yaz":"Yarı gölgede dışarıda.","sonbahar":"Gübreyi kes.","kis":"Serin ve kuru dinlendir."},
  kahve:{"ilkbahar":"Saksı değiştir; gübreye başla.","yaz":"Dolaylı ışık, düzenli bakım.","sonbahar":"Gübreyi azalt.","kis":"Az su; kalorifer yanından uzak tut."},
  avokado:{"ilkbahar":"Uç al; saksı değiştir.","yaz":"Balkonda güneşe alıştır.","sonbahar":"İçeri al.","kis":"Aydınlık, serin; az su."},
  muz:{"ilkbahar":"Gübreye başla; dışarı çıkar.","yaz":"Bol su ve gübre.","sonbahar":"İçeri al ya da kökü malçla koru.","kis":"Saksıdakini aydınlık, ılık yerde tut."},
  ananas:{"ilkbahar":"Tepeyi köklendir.","yaz":"Güneşli pencere; az su.","sonbahar":"Gübreyi azalt.","kis":"Sıcak tut; çok az su."},
  uzum:{"ilkbahar":"Sürgünleri bağla; çiçek.","yaz":"Koltukları al; yaprak topla.","sonbahar":"Hasat.","kis":"Budama."},
  kivi:{"ilkbahar":"Çiçek; geç dondan koru, gübre.","yaz":"Meyve büyür; kurakta derin sula.","sonbahar":"Hasat; yaprak dökümü.","kis":"Budama zamanı."},
  ahududu:{"ilkbahar":"Yeni sürgünleri bağla.","yaz":"Hasat başlar.","sonbahar":"Güz çeşitlerinde hasat; meyve vermiş dalları kes.","kis":"Dinlenir."},
  yabanmersini:{"ilkbahar":"Asit seven bitki gübresi.","yaz":"Hasat; yağmur suyuyla sula.","sonbahar":"Yapraklar kızarır.","kis":"Yaşlı dalları seyrelt."},
  elma:{"ilkbahar":"Çiçek; geç dondan koru, gübre.","yaz":"Meyve büyür; kurakta derin sula.","sonbahar":"Hasat; yaprak dökümü.","kis":"Budama zamanı."},
  dut:{"ilkbahar":"Yapraklar ve çiçek.","yaz":"Meyve hasadı.","sonbahar":"Yaprak dökümü.","kis":"Hafif budama."},
  trabzonhurmasi:{"ilkbahar":"Yeni sürgün; gübre.","yaz":"Meyve büyür; kurakta sula.","sonbahar":"Hasat; yapraklar kızarır.","kis":"Budama."},
  ceviz:{"ilkbahar":"Yapraklanma; geç dondan koru.","yaz":"Kurakta derin sulama.","sonbahar":"Hasat; yeşil kabuğu eldivenle soy.","kis":"Kuru dalları al."},
  marul:{"ilkbahar":"Tohum ek; hasada başla.","yaz":"Sıcakta tohuma kaçar; yarı gölge.","sonbahar":"En iyi ekim zamanı.","kis":"Ilık bölgede ve serada büyür."},
  ispanak:{"ilkbahar":"Tohum ek; hasada başla.","yaz":"Sıcakta tohuma kaçar; yarı gölge.","sonbahar":"En iyi ekim zamanı.","kis":"Ilık bölgede ve serada büyür."},
  salatalik:{"ilkbahar":"Fideleri toprak ısınınca dik.","yaz":"Hasat; düzenli su, gübre.","sonbahar":"Son ürünü topla.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  kabak:{"ilkbahar":"Fideleri toprak ısınınca dik.","yaz":"Hasat; düzenli su, gübre.","sonbahar":"Son ürünü topla.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  patlican:{"ilkbahar":"Fideleri toprak ısınınca dik.","yaz":"Hasat; düzenli su, gübre.","sonbahar":"Son ürünü topla.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  fasulye:{"ilkbahar":"Fideleri toprak ısınınca dik.","yaz":"Hasat; düzenli su, gübre.","sonbahar":"Son ürünü topla.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  havuc:{"ilkbahar":"Tohum ek; seyrelt.","yaz":"Düzenli su; hasat.","sonbahar":"Yeniden ek.","kis":"Toprakta bırakılıp ihtiyaçça sökülebilir."},
  turp:{"ilkbahar":"Tohum ek; hasada başla.","yaz":"Sıcakta tohuma kaçar; yarı gölge.","sonbahar":"En iyi ekim zamanı.","kis":"Ilık bölgede ve serada büyür."},
  tere:{"ilkbahar":"Haftada bir ek.","yaz":"Gölgede yetiştir.","sonbahar":"Haftada bir ek.","kis":"Pencere önünde yetişir."},
  zencefil:{"ilkbahar":"Kök parçasını dik.","yaz":"Sıcak, nemli; düzenli su.","sonbahar":"Yapraklar sararınca hasat.","kis":"Kökü kuru, ılık yerde sakla."},
  zerdecal:{"ilkbahar":"Kökü dik.","yaz":"Çiçek; nemli tut.","sonbahar":"Yapraklar sararınca hasat.","kis":"Kökü kuru dinlendir."},
  mercankosk:{"ilkbahar":"Fideleri dik.","yaz":"Çiçekten önce hasat.","sonbahar":"Kurut.","kis":"Saksıyı dondan koru."},
  tarhun:{"ilkbahar":"Öbekleri böl.","yaz":"Hasat; az su.","sonbahar":"Son hasat.","kis":"Toprak üstü kurur; kökler kışlar."},
  rezene:{"ilkbahar":"Tohum ek.","yaz":"Yaprak hasadı; çiçek.","sonbahar":"Tohum topla.","kis":"Kışı toprakta geçirebilir."},
  anason:{"ilkbahar":"Tohum ek.","yaz":"Çiçek; tohumlar oluşur.","sonbahar":"Tohum başlarını kes, kurut.","kis":"Tek yıllık."},
  isirgan:{"ilkbahar":"Genç uçları topla.","yaz":"Kes; yeniden sürer.","sonbahar":"Son hasat.","kis":"Toprak altında kışlar."},
  murver:{"ilkbahar":"Yapraklanma.","yaz":"Çiçekleri topla (haziran).","sonbahar":"Meyveleri topla, pişir.","kis":"Seyreltme budaması."},
  cinar:{"ilkbahar":"Genç ağacı sula; kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Yaprak dökümü; kuru dalları al.","kis":"Dinlenir."},
  mese:{"ilkbahar":"Genç ağacı sula; kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Yaprak dökümü; kuru dalları al.","kis":"Dinlenir."},
  fistikcami:{"ilkbahar":"Genç ağaca kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Kuru dalları temizle.","kis":"Kar yükünü silkele."},
  servi:{"ilkbahar":"Genç ağaca kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Kuru dalları temizle.","kis":"Kar yükünü silkele."},
  salkimsogut:{"ilkbahar":"Genç ağacı sula; kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Yaprak dökümü; kuru dalları al.","kis":"Dinlenir."},
  ginkgo:{"ilkbahar":"Yapraklanma.","yaz":"Kurakta sula.","sonbahar":"Altın sarısı yapraklar.","kis":"Dinlenir."},
  sedir:{"ilkbahar":"Genç ağaca kompost.","yaz":"Kurakta derin sulama.","sonbahar":"Kuru dalları temizle.","kis":"Kar yükünü silkele."},
  bahcebambusu:{"ilkbahar":"Yeni filizler; kök engelini kontrol et.","yaz":"Bol su.","sonbahar":"Yaşlı sapları kes.","kis":"Saksıdakini dondan koru."},
  sogan:{"ilkbahar":"Mart–nisanda arpacık dik.","yaz":"Yapraklar yatınca sök, gölgede kurut.","sonbahar":"Ilık bölgede arpacık dik.","kis":"Kuru ve havadar yerde sakla."},
  sarimsak:{"ilkbahar":"Ot temizle, kompost ver.","yaz":"Alt yapraklar sararınca hasat et, gölgede kurut.","sonbahar":"Ekim–kasımda dişleri dik.","kis":"Soğuk bölgede malçla ört."},
  patates:{"ilkbahar":"Filizli yumruları don bitince dik.","yaz":"Boğazını doldur; çiçekten sonra hasat başlar.","sonbahar":"Sapları kuruyunca son yumruları sök.","kis":"Karanlık, serin yerde sakla."},
  bezelye:{"ilkbahar":"Şubat–nisanda tohumu doğrudan ek.","yaz":"Sıcak bastırmadan son hasadı yap.","sonbahar":"Ilık bölgede tohum ek.","kis":"Ilık bölgede yavaşça büyür."},
  bakla:{"ilkbahar":"Tepeyi kopar; hasat başlar.","yaz":"Kurumuş bitkinin kökünü toprakta bırak.","sonbahar":"Ekim–kasımda tohumu ek.","kis":"Soğuğa dayanır; gövdeyi destekle."},
  bamya:{"ilkbahar":"Toprak ısınınca (mayıs) tohumu doğrudan ek.","yaz":"İki günde bir hasat et.","sonbahar":"Son hasat; tohumluk ayır.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  lahana:{"ilkbahar":"Tırtılları elle topla ve ayıkla.","yaz":"Temmuz–ağustosta fide dik.","sonbahar":"Bol su, azotlu gübre.","kis":"Ayazdan sonra tatlanır; hasat et."},
  pirasa:{"ilkbahar":"Tohum ek.","yaz":"Kalem kalınlığında fideleri derine dik.","sonbahar":"Boğazını doldur.","kis":"İhtiyaç oldukça hasat et."},
  kereviz:{"ilkbahar":"İçeride tohum ek; sabırlı ol, yavaş çimlenir.","yaz":"Haziranda fide dik.","sonbahar":"Hasat başlar.","kis":"Kökü malçla koru, söktükçe kullan."},
  pancar:{"ilkbahar":"Mart–mayısta tohum ek.","yaz":"Hasat başlar.","sonbahar":"Yeniden tohum ek; son kökleri sök.","kis":"Ilık bölgede yaprak vermeyi sürdürür."},
  enginar:{"ilkbahar":"Tomurcukları hasat et.","yaz":"Dinlenir; kuruyan yaprakları kes.","sonbahar":"Dip sürgünlerini ayırıp dik.","kis":"Kökü malçla koru."},
  misir:{"ilkbahar":"Toprak ısınınca (mayıs) tohumu küme hâlinde ek.","yaz":"Bol su; hasat başlar.","sonbahar":"Son koçanları hasat et.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  karpuz:{"ilkbahar":"Toprak ısınınca (mayıs) tohum ek ya da fide dik.","yaz":"Kulakçığı kuruyunca hasat et.","sonbahar":"Son hasat; kurumuş bitkiyi sök.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  kavun:{"ilkbahar":"Toprak ısınınca (mayıs) tohum ek ya da fide dik.","yaz":"Uç al; kokusu gelince hasat et.","sonbahar":"Kurumuş bitkiyi sök.","kis":"Tek yıllık; toprağı kompostla dinlendir."},
  semizotu:{"ilkbahar":"Mayısta tohumu yüzeye serp, ek.","yaz":"Biçerek hasat et.","sonbahar":"Son hasat.","kis":"Tek yıllık; tohumları toprakta kalır."},
  kiraz:{"ilkbahar":"Çiçek; geç dondan koru.","yaz":"Haziran: meyve hasadı. Hasattan sonra buda.","sonbahar":"Yaprak döker; dökülenleri temizle.","kis":"Yeni fidan dik."},
  visne:{"ilkbahar":"Çiçek; kuruyan uçları kes.","yaz":"Haziran–temmuz: meyve hasadı. Ardından buda.","sonbahar":"Dökülen yaprakları temizle.","kis":"Yeni fidan dik."},
  seftali:{"ilkbahar":"Çiçek; geç dondan koru.","yaz":"Meyveleri seyrelt; hasat başlar.","sonbahar":"Dökülen yaprakları temizle.","kis":"Kış sonu budama zamanı."},
  kayisi:{"ilkbahar":"Mart: çiçek; geç dondan koru.","yaz":"Haziran–temmuz: meyve hasadı. Kuru havada buda.","sonbahar":"Dökülen yaprakları temizle.","kis":"Yeni fidan dik."},
  erik:{"ilkbahar":"Çiçek; geç dondan koru.","yaz":"Meyveleri seyrelt; hasat başlar.","sonbahar":"Son meyveleri topla.","kis":"Yeni fidan dik."},
  armut:{"ilkbahar":"Çiçek; geç dondan koru.","yaz":"Meyveleri seyrelt.","sonbahar":"Meyve hasadı.","kis":"Budama zamanı."},
  ayva:{"ilkbahar":"Mayısta çiçek açar.","yaz":"Düzenli sula.","sonbahar":"Ekim–kasım: meyve hasadı.","kis":"Hafif budama."},
  portakal:{"ilkbahar":"Çiçek; saksı değiştir, gübreye başla.","yaz":"Düzenli su ve gübre.","sonbahar":"Meyve renklenir; soğukta içeri al.","kis":"Meyve hasadı."},
  mandalina:{"ilkbahar":"Çiçek; saksı değiştir.","yaz":"Düzenli su ve gübre.","sonbahar":"Meyve hasadı.","kis":"Soğuk bölgede saksıyı içeri al."},
  bogurtlen:{"ilkbahar":"Sürgünleri tele bağla, kompost ver.","yaz":"Temmuz–ağustos: meyve hasadı.","sonbahar":"Meyve veren dalları dipten kes; yeni fidan dik.","kis":"Dinlenir."},
  findik:{"ilkbahar":"Dip sürgünlerini temizle, kompost ver.","yaz":"Ağustosta düşen fındıkları topla.","sonbahar":"Yeni fidan dik.","kis":"Püsküller açar; yaşlı dalları seyrelt."},
  antepfistigi:{"ilkbahar":"Nisan: çiçek; geç dondan koru.","yaz":"Ağustos–eylül başı: meyve hasadı.","sonbahar":"Son hasat; yeni fidan dik.","kis":"Hafif budama."},
  kestane:{"ilkbahar":"Kompost ver.","yaz":"Haziranda çiçek; genç ağacı sula.","sonbahar":"Ekim–kasım: düşen kestaneleri eldivenle topla.","kis":"Kuru dalları temizle."},
  yenidunya:{"ilkbahar":"Nisan–mayıs: meyve hasadı.","yaz":"Hasattan sonra buda.","sonbahar":"Kokulu çiçekler açar.","kis":"Çiçekleri dondan koru."},
  kizilcik:{"ilkbahar":"Mart: sarı çiçek.","yaz":"Ağustos sonu: meyve hasadı.","sonbahar":"Son meyveleri topla; yeni fidan dik.","kis":"Hafif budama."},
  kusburnu:{"ilkbahar":"Yeni sürgünler; kompost ver.","yaz":"Haziranda çiçek; solanları kesme.","sonbahar":"Eylül–kasım: meyveleri topla.","kis":"Yaşlı dalları seyrelt."},
  mango:{"ilkbahar":"Saksı değiştir, gübreye başla.","yaz":"Balkona çıkar; düzenli sula.","sonbahar":"İlk soğukta içeri al.","kis":"En aydınlık yer; az su."},
  ejdermeyvesi:{"ilkbahar":"Saksı değiştir, çelik al.","yaz":"Gece çiçekleri; düzenli sula.","sonbahar":"Meyve hasadı; soğukta içeri al.","kis":"Aydınlık, 10 °C üstünde; çok az su."},
  akasya:{"ilkbahar":"Mayıs: kokulu çiçek.","yaz":"Kök sürgünlerini temizle.","sonbahar":"Yeni fidan dik.","kis":"Kuru dalları temizle."},
  atkestanesi:{"ilkbahar":"Mayıs: mum gibi çiçekler.","yaz":"Kuraklıkta sula.","sonbahar":"Hastalıklı yaprakları temizle; yeni fidan dik.","kis":"Kuru dalları temizle."},
  hus:{"ilkbahar":"Yeni yapraklar; kompost ver.","yaz":"Kuraklıkta derin sula.","sonbahar":"Sarı yapraklar; yeni fidan dik.","kis":"Beyaz gövde seyri."},
  karacam:{"ilkbahar":"Yeni sürgünler (mumlar) uzar.","yaz":"Genç ağaca ayda bir su.","sonbahar":"Yeni fidan dik.","kis":"Kar yükünü silkele."},
  ladin:{"ilkbahar":"Yeni sürgünler açar; az gübre.","yaz":"Kuraklıkta derin sula.","sonbahar":"Yeni fidan dik.","kis":"Saksılıyı içeride uzun tutma; kar yükünü silkele."},
  igde:{"ilkbahar":"Mayıs–haziran: mis kokulu çiçek.","yaz":"Kuraklığa dayanır.","sonbahar":"Meyve hasadı; yeni fidan dik.","kis":"Hafif budama."},
  alic:{"ilkbahar":"Mayıs: beyaz çiçek.","yaz":"Az bakım ister.","sonbahar":"Meyveleri topla; yeni fidan dik.","kis":"Budama zamanı."},
  oyaagaci:{"ilkbahar":"Geç uyanır, sabırlı ol; gübre.","yaz":"Temmuz–eylül: çiçek.","sonbahar":"Yaprakları kızarır.","kis":"Kış sonunda buda."},
  gulibrisim:{"ilkbahar":"Geç yapraklanır; yeni fidan dik.","yaz":"Pembe püsküller açar.","sonbahar":"Tohum baklalarını temizle.","kis":"Kuru dalları temizle."},
  forsitya:{"ilkbahar":"Mart: çiçek. Çiçekten sonra buda.","yaz":"Kuraklıkta sula.","sonbahar":"Yeni fidan dik.","kis":"Bir dal kes, vazoda açtır."},
  karayemis:{"ilkbahar":"Nisan: beyaz salkımlar.","yaz":"Çiçekten sonra buda; olgun meyve hasadı.","sonbahar":"Yeni fidan dik.","kis":"Her dem yeşil; kar yükünü silkele."},
  agachatmi:{"ilkbahar":"Geç yapraklanır; kompost ver.","yaz":"Temmuzdan itibaren çiçek.","sonbahar":"Son çiçekler; yeni fidan dik.","kis":"Kış sonunda buda."},
  kapari:{"ilkbahar":"Yeni sürgünler; fide dik.","yaz":"Tomurcukları açmadan topla.","sonbahar":"Dallar kurur.","kis":"Dipten buda; kökü malçla koru."},
  safran:{"ilkbahar":"Yaprakları kurumaya bırak.","yaz":"Ağustosta soğanları 10–15 cm derine dik.","sonbahar":"Ekim–kasım: çiçek; tepecik hasadı.","kis":"Yapraklar yeşil kalır; su verme."},
  karahindiba:{"ilkbahar":"Genç yaprakları topla; sarı çiçek.","yaz":"Tohuma kalkmadan çiçekleri kes.","sonbahar":"Kökü çay için sök.","kis":"Rozet hâlinde kışlar."},
  corekotu:{"ilkbahar":"Mart–nisanda tohumu yerine ek.","yaz":"Kapsüller kuruyunca tohum topla.","sonbahar":"Ilık bölgede tohum ek.","kis":"Tek yıllık; toprağı dinlendir."},
  pasira:{"ilkbahar":"Saksı değiştir, gübreye başla.","yaz":"Düzenli su; yakıcı güneşten koru.","sonbahar":"Sulamayı seyrelt.","kis":"Az su; kalorifer yanından uzak tut."},
  hasekikupesi:{"ilkbahar":"Nisan–haziran: çiçek.","yaz":"Solan sapları kes; tohum topla.","sonbahar":"Tohum ek ya da fide dik.","kis":"Toprak altında dinlenir."},
  kizkalbi:{"ilkbahar":"Nisan–haziran: kalp çiçekler.","yaz":"Yapraklar sararınca kes.","sonbahar":"Kök böl, yeni fide dik.","kis":"Toprak altında dinlenir."},
  kaliforniyahashhasi:{"ilkbahar":"Mart–nisanda tohumu yerine ek.","yaz":"Çiçekler açar; solanları kes.","sonbahar":"Ilık bölgede tohum ek.","kis":"Fideler soğuğa dayanır."},
  nemofila:{"ilkbahar":"Mart–nisanda tohum ek; mayısta çiçek.","yaz":"Sıcakta solar; tohum topla.","sonbahar":"Ilık bölgede tohum ek.","kis":"Küçük fide hâlinde kışlar."},
  karagozlusuzan:{"ilkbahar":"İçeride tohum ek; don bitince dışarı dik.","yaz":"Yaz boyu çiçek; düzenli gübre.","sonbahar":"İlk soğukta içeri al.","kis":"İçeride aydınlık yerde yaşar."},
  solanumyasemini:{"ilkbahar":"Buda, gübreye başla.","yaz":"Bol çiçek; dalları bağla.","sonbahar":"Çiçek sürer.","kis":"Dibini malçla koru."},
  kalibrahoa:{"ilkbahar":"Don bitince fide dik.","yaz":"Haftalık gübre; uzayanı kısalt.","sonbahar":"İlk dona kadar çiçek.","kis":"Çelikle içeride sakla."},
  angelonya:{"ilkbahar":"Hava ısınınca fide dik.","yaz":"Bütün yaz çiçek; gübre ver.","sonbahar":"İlk soğukta içeri al.","kis":"İçeride 15 °C üstünde tut."},
  skaevola:{"ilkbahar":"Don bitince fide dik.","yaz":"Sürekli çiçek; uçları al.","sonbahar":"İlk soğukta içeri al.","kis":"İçeride aydınlık ve serin tut."},
  pentas:{"ilkbahar":"Hava ısınınca fide dik.","yaz":"Bol çiçek; düzenli gübre.","sonbahar":"Soğukta içeri al.","kis":"Aydınlık yerde az su."},
  iksora:{"ilkbahar":"Saksı değiştir, gübreye başla.","yaz":"Çiçek; çiçekten sonra buda.","sonbahar":"İçeri al, suyu azalt.","kis":"16 °C üstünde, aydınlıkta tut."},
  medinilla:{"ilkbahar":"Çiçek açar; çiçekten sonra buda, saksı değiştir.","yaz":"Nemli tut; gübre ver.","sonbahar":"Suyu azalt.","kis":"15–17 °C'de dinlendir."},
  streptokarpus:{"ilkbahar":"Saksı değiştir, gübreye başla.","yaz":"Çiçek; sıcaktan koru.","sonbahar":"Yaprak çeliği al.","kis":"Az su, aydınlık yer."},
  ahimenes:{"ilkbahar":"Yumruları saksıya dik.","yaz":"Bol çiçek; gübre ver.","sonbahar":"Suyu kes, uykuya bırak.","kis":"Yumruları kuru ve ılık sakla."},
  sinerarya:{"ilkbahar":"Çiçek sürer; serin tut.","yaz":"Çiçeği bitince bırak; tohum ek.","sonbahar":"Fideleri saksıya al.","kis":"Kış sonunda çiçek açar."},
  kalseolarya:{"ilkbahar":"Çiçek; serin tut.","yaz":"Tohum ek.","sonbahar":"Fideleri saksıya al.","kis":"Aydınlık ve serin yerde büyüt."},
  ekzakum:{"ilkbahar":"Tohum ek ya da fide al.","yaz":"Çiçek; gübre ver.","sonbahar":"Son çiçekler.","kis":"Tek mevsimlik; yenisini planla."},
  krosandra:{"ilkbahar":"Saksı değiştir, gübreye başla.","yaz":"Çiçek; solan başağı kes.","sonbahar":"İçeri al.","kis":"Ilık ve aydınlık tut."},
  altinkarides:{"ilkbahar":"Buda, saksı değiştir.","yaz":"Çiçek; gübre ver.","sonbahar":"Soğukta içeri al.","kis":"Az su, aydınlık yer."},
  karidescicegi:{"ilkbahar":"Buda, saksı değiştir.","yaz":"Çiçek; gübre ver.","sonbahar":"Soğukta içeri al.","kis":"Serin ve aydınlık tut."},
  helikonya:{"ilkbahar":"Kök böl, saksı değiştir.","yaz":"Bol su ve gübre.","sonbahar":"Soğukta içeri al.","kis":"Ilık, nemli, aydınlık tut."},
  okaris:{"ilkbahar":"Gübreye başla.","yaz":"Nemli tut; çiçek açabilir.","sonbahar":"Sulamayı azalt, dinlendir.","kis":"Yeniden sula; çiçek açar."},
  nerin:{"ilkbahar":"Yaprakları büyür; az gübre.","yaz":"Yaprak kurur; suyu kes. Soğan dik.","sonbahar":"Ekim–kasım: çiçek.","kis":"Soğanın üstünü malçla koru."},
  iksia:{"ilkbahar":"Nisan–mayıs: çiçek.","yaz":"Yaprak kuruyunca suyu kes.","sonbahar":"Soğanları dik.","kis":"Dondan koru, az su ver."},
  kamasya:{"ilkbahar":"Nisan–mayıs: çiçek.","yaz":"Yaprakları kuruyana kadar bırak.","sonbahar":"Soğanları dik.","kis":"Toprak altında dinlenir."},
  tilkikuyrugu:{"ilkbahar":"Kompost ver; mayıs sonunda çiçek.","yaz":"Yaprak kuruyunca suyu kes.","sonbahar":"Yumruları sığ dik.","kis":"Kumla ört, ıslaktan koru."},
  kisakoniti:{"ilkbahar":"Tohum döker; yaprağını bırak.","yaz":"Toprak altında dinlenir.","sonbahar":"Yumruları ıslatıp dik.","kis":"Ocak–mart: çiçek."},
  pulsatilla:{"ilkbahar":"Mart–mayıs: çiçek.","yaz":"Tohum topla ve hemen ek.","sonbahar":"Fide dik.","kis":"Islaktan koru."},
  helenyum:{"ilkbahar":"Kök böl; kompost ver.","yaz":"Uçları kısalt; ağustosta çiçek.","sonbahar":"Çiçek sürer; solanları kes.","kis":"Kuru sapları dipten kes."},
  monarda:{"ilkbahar":"Kök böl; kompost ver.","yaz":"Çiçek; solanları kes.","sonbahar":"Tohum topla, fide dik.","kis":"Kuru sapları dipten kes."},
  penstemon:{"ilkbahar":"Yeni sürgünde buda; kompost ver.","yaz":"Bol çiçek; solanları kes.","sonbahar":"Çelik al; çiçek sürer.","kis":"Dibini malçla koru."},
  gaura:{"ilkbahar":"Dipten buda, fide dik.","yaz":"Yaz boyu çiçek; yarıya kısalt.","sonbahar":"İlk dona kadar çiçek.","kis":"Islaktan koru."},
  bergenya:{"ilkbahar":"Mart–mayıs: çiçek; eski yaprağı kes.","yaz":"Kuraklıkta sula.","sonbahar":"Kök böl, yeniden dik.","kis":"Yaprakları kızarır."},
  turnagagasi:{"ilkbahar":"Kök böl; kompost ver.","yaz":"Çiçekten sonra buda, yeniden açar.","sonbahar":"Yaprakları kızarır.","kis":"Toprak altında dinlenir."},
  platikodon:{"ilkbahar":"Geç uyanır; yerini kazma, kompost ver.","yaz":"Haziran–ağustos: çiçek.","sonbahar":"Tohum topla.","kis":"Toprak altında dinlenir."},
  cigerotu:{"ilkbahar":"Mart–mayıs: çiçek. Çiçekten sonra buda.","yaz":"Nemli tut.","sonbahar":"Kök böl, yeniden dik.","kis":"Dinlenir."},
  brunnera:{"ilkbahar":"Nisan–mayıs: çiçek.","yaz":"Nemli tut; yanan yaprağı kes.","sonbahar":"Kök böl, yeniden dik.","kis":"Toprak altında dinlenir."},
  veronika:{"ilkbahar":"Kök böl; kompost ver.","yaz":"Çiçek; solan başağı kes.","sonbahar":"Fide dik.","kis":"Toprak altında dinlenir."},
  maviadacayi:{"ilkbahar":"Don bitince fide dik.","yaz":"Çiçek; solan başağı kes.","sonbahar":"İlk dona kadar çiçek.","kis":"Ilık bölgede dibini malçla koru."},
  kedinanesi:{"ilkbahar":"Kök böl; eski sapları kes.","yaz":"Çiçekten sonra buda, yeniden açar.","sonbahar":"Fide dik.","kis":"Kuru sapları kışın bırak."},
  mahmuzcicegi:{"ilkbahar":"Tohum ek ya da fide dik.","yaz":"Çiçekten sonra buda, yeniden açar.","sonbahar":"Son çiçekler.","kis":"Dibini malçla koru."},
  armerya:{"ilkbahar":"Nisan–haziran: çiçek; kök böl.","yaz":"Solan başları kes.","sonbahar":"Fide dik.","kis":"Her dem yeşil; ıslaktan koru."},
  obriyeta:{"ilkbahar":"Nisan–mayıs: çiçek. Çiçekten sonra buda.","yaz":"Az su.","sonbahar":"Kök böl, fide dik.","kis":"Her dem yeşil kalır."},
  iberis:{"ilkbahar":"Nisan–haziran: çiçek. Çiçekten sonra buda.","yaz":"Kuraklıkta az su.","sonbahar":"Fide dik.","kis":"Her dem yeşil kalır."},
  alisum:{"ilkbahar":"Tohum ek; altı haftada çiçek.","yaz":"Yarıya kısalt, yeniden açar.","sonbahar":"Yeniden tohum ek.","kis":"Ilık bölgede çiçek sürer."},
  damkorugu:{"ilkbahar":"Yarıya kısalt; kök böl.","yaz":"Çelik al; tomurcuklanır.","sonbahar":"Ağustos–ekim: çiçek.","kis":"Kuru başları kış sonunda kes."},
  buzcicegi:{"ilkbahar":"Çelik al, fide dik.","yaz":"Bütün yaz çiçek.","sonbahar":"Son çiçekler; suyu kes.","kis":"Islaktan koru."},
  filbahri:{"ilkbahar":"Mayıs–haziran: kokulu çiçek.","yaz":"Çiçekten sonra buda.","sonbahar":"Yeni fidan dik.","kis":"Dinlenir."},
  vegela:{"ilkbahar":"Mayıs: çiçek; kompost ver.","yaz":"Çiçekten sonra buda.","sonbahar":"Yeni fidan dik.","kis":"Dinlenir."},
  fircacalisi:{"ilkbahar":"Nisan–haziran: çiçek.","yaz":"Çiçekten sonra buda; düzenli sula.","sonbahar":"Yeni fidan dik.","kis":"Saksıyı dondan koru."},
  jakaranda:{"ilkbahar":"Mayıs–haziran: mor çiçek.","yaz":"Genç ağaca derin sula.","sonbahar":"Yeni fidan dik.","kis":"Genç ağacı dondan koru."},
  sarisalkim:{"ilkbahar":"Mayıs: altın salkımlar.","yaz":"Tohum baklalarını kes ve at.","sonbahar":"Yeni fidan dik.","kis":"Kuru dalları temizle."},
  ormangulu:{"ilkbahar":"Nisan–haziran: çiçek; solanları kopar.","yaz":"Nemli tut; kireçsiz su ver.","sonbahar":"Yeni fidan dik.","kis":"Yaprağı soğukta kıvrılır; malçla koru."},
  piyeris:{"ilkbahar":"Mart–nisan: çiçek. Çiçekten sonra buda.","yaz":"Nemli tut; kireçsiz su ver.","sonbahar":"Yeni fidan dik.","kis":"Tomurcukları soğuk rüzgârdan koru."}
};
const SEASON_NAMES={ilkbahar:"İlkbahar",yaz:"Yaz",sonbahar:"Sonbahar",kis:"Kış"};
/* Sağlık ve kullanım: geleneksel kullanım + kanıt düzeyi + uyarı. Bilgi amaçlıdır, tıbbi tavsiye değildir.
   level: "güçlü" | "sınırlı" | "yok" (bilimsel kanıt) */
const HEALTH = {
  zambak:{uses:["Akdeniz zambağının (Lilium candidum) çiçekleri halk arasında zeytinyağında bekletilip “zambak yağı” olarak yanık, çatlak ve morluklara dıştan sürülür.","Geleneksel Çin tıbbında bazı zambak türlerinin soğanı öksürük ve uykusuzluk için kullanılır."],level:"sınırlı",note:"Bu kullanımları destekleyen klinik çalışma yok denecek kadar az.",caution:"Kediler için ölümcül zehirlidir: yaprak, çiçek, polen, hatta vazodaki su bile böbrek yetmezliğine yol açabilir. Ağızdan kullanma."},
  gul:{uses:["Gül suyu (Rosa damascena) cilt toniği ve yatıştırıcı olarak, gül yağı aromaterapide kullanılır.","İlaçsız yetiştirilmiş güllerin taç yaprakları reçel ve şerbette kullanılır.","Yabani gülün meyvesi kuşburnu (Rosa canina) C vitamini bakımından zengindir; çayı halk arasında soğuk algınlığında içilir."],level:"sınırlı",note:"Kuşburnunun C vitamini içeriği iyi bilinir; eklem ağrısına etkisi üzerine birkaç küçük çalışma var. Gül suyunun cilde etkisi için kanıt sınırlı.",caution:"Çiçekçiden alınan güller ilaçlanmış olabilir; taç yaprakları yenmez."},
  lale:{uses:["Bilinen bir tıbbi kullanımı yoktur; süs bitkisidir.","1944–45 Hollanda kıtlığında soğanı yiyecek yerine yenmiştir; bugün önerilmez."],level:"yok",note:"Tıbbi kullanım için kanıt yok.",caution:"Soğanı ve gövdesi ciltte kaşıntılı tahriş (“lale parmağı”) yapabilir; kedi ve köpekler için zehirlidir."},
  orkide:{uses:["Saksı orkidesinin (Phalaenopsis) bilinen bir tıbbi kullanımı yoktur.","Salep, başka orkide cinslerinin (Orchis vb.) yumrularından yapılır; doğadan aşırı toplanması bu türleri tehlikeye sokmuştur.","Vanilya da bir orkidenin (Vanilla planifolia) meyvesidir."],level:"yok",note:"Phalaenopsis için tıbbi kullanım kanıtı yok.",caution:"Phalaenopsis kedi ve köpekler için zehirsiz kabul edilir."},
  papatya:{uses:["Rehberdeki papatya, iri çiçekli öküzgözü papatyasıdır (Leucanthemum vulgare). Halk arasında genç yaprakları salataya katılır, çiçeği öksürük ve gaz için çay olarak içilmiştir.","Bilinen “papatya çayı” ise başka bir bitkiden, Alman papatyasından (Matricaria chamomilla) yapılır: hafif yatıştırıcı ve mide rahatlatıcı olarak kullanılır."],level:"sınırlı",note:"Alman papatyası için hafif kaygı ve uyku üzerine bazı klinik çalışmalar var; öküzgözü papatyası için kanıt yok.",caution:"Papatyagillere (Asteraceae) alerjisi olanlarda alerji yapabilir. Hamilelikte ve kan sulandırıcı kullanıyorsan doktora danış."},
  aycicegi:{uses:["Çekirdeği E vitamini, magnezyum ve doymamış yağ bakımından zengindir.","Ayçiçek yağı mutfakta, ayrıca ciltte nemlendirici olarak kullanılır."],level:"güçlü",note:"Besin değeri iyi belgelenmiştir; çekirdek ve yağ bir tedavi değil, beslenmenin parçasıdır.",caution:"Tuzlu çekirdek fazla tüketilince tuz alımı artar. Bitki zehirsizdir."},
  lavanta:{uses:["Lavanta yağı aromaterapide gerginlik ve uyku sorunları için koklanır ya da seyreltilerek masajda kullanılır.","Kurutulmuş çiçekleri çay, kese ve güve kovucu olarak kullanılır."],level:"sınırlı",note:"Standart lavanta yağı kapsülleri (Silexan) üzerine kaygı bozukluğunda olumlu klinik çalışmalar var; koklamanın etkisi için kanıt daha zayıf.",caution:"Saf yağ içilmez ve cilde seyreltilmeden sürülmez; tahriş yapabilir. Kedi ve köpekler için zararlıdır."},
  karanfil:{uses:["Çiçek karanfilin (Dianthus caryophyllus) taç yaprakları yenilebilir; tatlı ve salatalarda süs olarak kullanılır.","Diş ağrısında kullanılan baharat “karanfil” ise bambaşka bir bitkidir: karanfil ağacının (Syzygium aromaticum) kurutulmuş tomurcuğu. Etkisi içindeki öjenolden gelir."],level:"yok",note:"Çiçek karanfil için tıbbi kanıt yok; baharat karanfildeki öjenolün diş ağrısında uyuşturucu etkisi bilinir.",caution:"Kedi ve köpeklerde hafif mide bulantısı yapabilir."},
  sumbul:{uses:["Bilinen bir tıbbi kullanımı yoktur; kokusu nedeniyle parfümcülükte kullanılır."],level:"yok",note:"Tıbbi kullanım için kanıt yok.",caution:"Soğanı zehirlidir ve ciltte tahriş yapar; soğanlarla eldivenle çalış. Evcil hayvanlardan uzak tut."},
  nergis:{uses:["Alzheimer hastalığında kullanılan galantamin etken maddesi nergis ve kardelen soğanlarından elde edilebilir; ama bu, laboratuvarda saflaştırılmış onaylı bir ilaçtır.","Halk arasında soğanı haricen yara ve çıbanlara sürülmüştür."],level:"yok",note:"Galantamin onaylı bir ilaçtır; bitkinin kendisini kullanmanın güvenli bir yolu yoktur.",caution:"Bütün bitki, özellikle soğanı çok zehirlidir (likorin). Soğanının taze soğan sanılıp yenmesiyle zehirlenmeler olur. Asla ağızdan kullanma."},
  kasimpati:{uses:["Çin'de Chrysanthemum morifolium çiçeğinden yapılan “ju hua” çayı, geleneksel tıpta soğuk algınlığı, baş ağrısı ve göz yorgunluğu için içilir.","Doğal böcek öldürücü piretrin, akrabası pire otundan (Tanacetum cinerariifolium) elde edilir."],level:"sınırlı",note:"Kasımpatı çayı için klinik kanıt sınırlı.",caution:"Papatyagillere alerjisi olanlarda alerji yapabilir; kedi ve köpekler için zehirlidir."},
  ortanca:{uses:["Japonya'da bir ortanca türünün (Hydrangea serrata) mayalanmış yapraklarından tatlı “amaça” çayı yapılır.","Kuzey Amerika'da başka bir türün kökü halk arasında böbrek taşı için kullanılmıştır."],level:"yok",note:"Bu kullanımlar için güvenilir klinik kanıt yok.",caution:"Yaprak ve çiçekleri siyanojenik glikozit içerir; yenirse kusma ve ishal yapabilir. Çocuk ve hayvanlardan uzak tut."},
  menekse:{uses:["Afrika menekşesinin bilinen bir tıbbi kullanımı yoktur.","Öksürük şuruplarında ve tatlılarda kullanılan “kokulu menekşe” (Viola odorata) başka bir bitkidir."],level:"yok",note:"Tıbbi kullanım için kanıt yok.",caution:"Kedi ve köpekler için zehirsizdir."},
  gerbera:{uses:["Bilinen bir tıbbi kullanımı yoktur; kesme çiçek olarak yetiştirilir.","NASA'nın 1989 “temiz hava” çalışmasında iç ortamdaki bazı kimyasalları azaltan bitkiler arasında anılır; ancak bir evdeki birkaç saksının etkisi çok küçüktür."],level:"yok",note:"Sağlık üzerine kanıt yok.",caution:"Kedi ve köpekler için zehirsizdir."},
  sakayik:{uses:["Paeonia lactiflora'nın kökü (“bai shao”) geleneksel Çin tıbbında ağrı ve kramplar için kullanılır; içindeki paeoniflorin üzerine çalışmalar sürmektedir.","Taç yaprakları bazı mutfaklarda çay ve tatlılara katılır."],level:"sınırlı",note:"Laboratuvar ve küçük klinik çalışmalar var; güçlü kanıt yok.",caution:"Kök ve kabuğu evcil hayvanlarda kusma ve ishal yapabilir. Kan sulandırıcı kullanıyorsan doktora danışmadan kullanma."},
  zeytin:{uses:["Sızma zeytinyağı Akdeniz beslenmesinin temelidir; kalp ve damar sağlığını desteklediği büyük çalışmalarla gösterilmiştir.","Zeytin yaprağı çayı ve özü halk arasında tansiyon ve kan şekeri için kullanılır."],level:"güçlü",note:"Zeytinyağı için güçlü kanıt var (PREDIMED gibi büyük çalışmalar); zeytin yaprağı için kanıt sınırlı.",caution:"Zeytin yaprağı özü tansiyon ve şeker ilaçlarının etkisini artırabilir; ilaç kullanıyorsan doktora danış."},
  monstera:{"uses":["Olgun meyvesi tropik ülkelerde yenir; ham meyve ağzı yakar.","Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yaprakları ve ham meyvesi kalsiyum oksalat içerir; çiğnenmemeli."},
  pothos:{"uses":["Bilinen bir tıbbi kullanımı yoktur.","NASA'nın 1989 “temiz hava” çalışmasında iç ortamdaki bazı kimyasalları azaltan bitkiler arasında anılır; ama bir evdeki birkaç saksının etkisi çok küçüktür."],"level":"yok","note":"Sağlık üzerine kanıt yok.","caution":"Kalsiyum oksalat içerir; yaprakları çiğnenmemeli."},
  pasakilici:{"uses":["Bazı Afrika ülkelerinde yaprak liflerinden ip yapılmıştır.","Gece oksijen verdiği ve havayı belirgin biçimde temizlediği sıkça söylenir; bir odadaki etkisi ölçülemeyecek kadar küçüktür."],"level":"yok","note":"Hava temizleme iddiaları ev koşullarında desteklenmiyor.","caution":"Yaprakları yenmemeli; saponin mide bulantısı yapar."},
  zz:{"uses":["Doğu Afrika'da halk arasında bazı rahatsızlıklarda kullanıldığı kayıtlıdır.","Bilinen yaygın bir tıbbi kullanımı yoktur."],"level":"yok","note":"Güvenilir kanıt yok.","caution":"Özsuyu ciltte tahriş yapabilir; yaprakları yenmemeli."},
  aloe:{"uses":["Yaprağın içindeki şeffaf jel, hafif yanık, güneş yanığı ve kuru ciltte yatıştırıcı olarak sürülür.","Yaprak kabuğundaki sarı özsu (aloin) eskiden müshil olarak kullanılırdı; bugün güvenlik nedeniyle birçok ülkede ilaçlardan çıkarılmıştır."],"level":"sınırlı","note":"Hafif yanıklarda iyileşmeyi hızlandırabileceğini gösteren bazı çalışmalar var; ağızdan kullanım için kanıt zayıf, risk ise belirgin.","caution":"Sarı özsu içilmemeli; ishal, kramp ve uzun kullanımda böbrek sorunlarına yol açabilir. Derin ya da enfekte yarada kullanma."},
  kaktus:{"uses":["Frenk inciri (Opuntia) kaktüsünün meyvesi ve genç yaprakları (nopal) yenir; lif bakımından zengindir.","Süs kaktüslerinin bilinen bir tıbbi kullanımı yoktur."],"level":"sınırlı","note":"Nopalın kan şekerine etkisi üzerine küçük çalışmalar var; süs kaktüsleri için kanıt yok.","caution":"Dikenleri cilde batar; Frenk incirinin ince tüy dikenleri gözle zor görülür, eldivenle tut."},
  sukulent:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisidir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Zehirsiz kabul edilir; yine de yenmesi önerilmez."},
  barisicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur.","NASA'nın 1989 “temiz hava” çalışmasında anılır; ev ortamındaki etkisi çok küçüktür."],"level":"yok","note":"Sağlık üzerine kanıt yok.","caution":"Kalsiyum oksalat içerir; poleni hassas kişilerde alerji yapabilir."},
  ataturkcicegi:{"uses":["Meksika'da Azteklerin örtü yapraklarından kırmızı boya elde ettiği bilinir.","Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Beyaz özsuyu cildi ve gözü tahriş eder; lateks alerjisi olanlarda alerji yapabilir."},
  sardunya:{"uses":["Kokulu bir sardunya türünden (Pelargonium graveolens) elde edilen ıtır yağı parfümcülükte ve aromaterapide kullanılır.","Güney Afrika'da bir türün kökünden (Pelargonium sidoides) yapılan özüt, bronşit ve soğuk algınlığı için bitkisel ilaç olarak satılır."],"level":"sınırlı","note":"Pelargonium sidoides özütünün akut bronşitte belirtileri kısaltabildiğine dair bazı klinik çalışmalar var; balkon sardunyası için kanıt yok.","caution":"Yağ ciltte seyreltilmeden kullanılmaz; balkon sardunyasının yaprakları yenmez."},
  begonya:{"uses":["Bazı türlerin ekşimsi çiçekleri bazı mutfaklarda süs ve salata malzemesi olarak kullanılır.","Bilinen yaygın bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Oksalik asit içerir; yumruları yenmemeli, böbrek taşı eğilimi olanlar dikkat etmeli."},
  kaucuk:{"uses":["Eskiden özsuyundan düşük kaliteli kauçuk elde edilmiştir; bugünkü doğal kauçuk başka bir ağaçtan (Hevea brasiliensis) gelir.","Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu lateks alerjisi olanlarda alerji yapabilir."},
  benjamin:{"uses":["Bilinen bir tıbbi kullanımı yoktur.","İç mekânda yaprak ve özsu tozları bazı kişilerde alerjiye yol açabilir; ev bitkisi alerjilerinin bilinen kaynaklarındandır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Lateks alerjisi olanlarda alerji yapabilir."},
  paraagaci:{"uses":["Bilinen bir tıbbi kullanımı yoktur.","Doğu Asya'da bolluk ve şans getirdiğine inanılır; dükkânlara açılış hediyesi olarak verilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Kedi ve köpeklerde zehirlenme yapabilir; ağızdan kullanılmamalı."},
  yukka:{"uses":["Bazı yukka türlerinin kökü Kuzey Amerika'da sabun gibi kullanılmıştır (saponin).","Yenen “yuka” (manyok, Manihot esculenta) bambaşka bir bitkidir."],"level":"yok","note":"İnsan sağlığına etkisi için güvenilir kanıt yok.","caution":"Yaprak uçları sivridir; göze dikkat."},
  difenbahya:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Çok zehirlidir; özsuyu göze kaçarsa bol suyla yıka ve doktora başvur."},
  antoryum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kesme çiçek olarak vazoda haftalarca dayanır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Kalsiyum oksalat içerir; yaprakları ve çiçeği çiğnenmemeli."},
  kalanso:{"uses":["Bazı akraba türleri (ör. Kalanchoe pinnata) halk arasında yara ve yanıkta kullanılmıştır.","Saksı kalanşosunun bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Güvenilir klinik kanıt yok.","caution":"Kalp glikozitleri içerir; ağızdan kullanılmamalı."},
  siklamen:{"uses":["Yumrusu eskiden halk arasında haricen kullanılmıştır; bugün önerilmez.","Yabani sıklamen türleri uluslararası koruma (CITES) altındadır; doğadan sökülmüş yumru satın alma."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yumrusu zehirlidir; yenirse kusma ve ishal yapar."},
  feslegen:{"uses":["Mutfakta taze ve kuru olarak kullanılır; pesto sosunun ana malzemesidir.","Halk arasında hazımsızlık ve gaz için çayı içilir."],"level":"sınırlı","note":"Mutfak kullanımı güvenlidir; sindirime etkisi için kanıt sınırlı.","caution":"Yoğun fesleğen yağı (esans) içilmez; hamilelikte ilaç gibi yüksek dozda kullanma."},
  nane:{"uses":["Taze ve kuru yaprakları mutfakta, çayı halk arasında mide bulantısı ve hazımsızlık için kullanılır.","Mide-bağırsak kramplarında kullanılan nane yağı kapsülleri ise başka bir türden, tıbbi naneden (Mentha × piperita) yapılır."],"level":"sınırlı","note":"Bağırsakta açılan nane yağı kapsüllerinin irritabl bağırsak sendromunda belirtileri azalttığını gösteren güçlü çalışmalar var; bahçe nanesinin çayı için kanıt sınırlı.","caution":"Reflüsü (mide yanması) olanlarda şikâyeti artırabilir; nane yağı bebek ve küçük çocukların yüzüne sürülmez."},
  biberiye:{"uses":["Mutfakta et, patates ve ekmekte baharat olarak kullanılır.","Kokusunun hafızayı güçlendirdiği sıkça söylenir; bu konuda yalnızca küçük, ön çalışmalar var.","Biberiye yağı saç bakım ürünlerinde kullanılır."],"level":"sınırlı","note":"Mutfak kullanımı güvenlidir; sağlık iddiaları için kanıt sınırlı.","caution":"Yoğun biberiye yağı içilmez; epilepsi hastaları ve hamileler yağı kullanmadan önce doktora danışmalı."},
  yasemin:{"uses":["Çiçekleri yeşil çaya koku vermek için kullanılır (yasemin çayı).","Yasemin yağı parfümcülüğün en değerli malzemelerindendir; aromaterapide rahatlatıcı olarak koklanır."],"level":"sınırlı","note":"Kokusunun rahatlatıcı etkisi üzerine küçük çalışmalar var; güçlü kanıt yok.","caution":"Saf yağ cilde seyreltilmeden sürülmez; çayda yalnızca gerçek yasemin (Jasminum) kullanılır."},
  begonvil:{"uses":["Bazı ülkelerde halk arasında öksürük için çayı içildiği kayıtlıdır.","Asıl değeri süs bitkisi olarak; renkli kısımları gerçek çiçek değil, örtü yapraklarıdır."],"level":"yok","note":"Tıbbi kullanım için güvenilir kanıt yok.","caution":"Dikenlerine ve özsuyuna karşı eldiven kullan."},
  frezya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kokusu parfümcülükte kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez; çiçeği ve soğanı mutfakta kullanılmaz."},
  sebboy:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kokusu için yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  lisyantus:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kardelen:{"uses":["Kardelenden elde edilen galantamin, Alzheimer hastalığında kullanılan onaylı bir ilaçtır; bugün çoğunlukla başka bitkilerden ya da sentezle üretilir.","Bitkinin kendisi tedavi için kullanılmaz."],"level":"güçlü","note":"Galantamin ilacının etkisi klinik çalışmalarla gösterilmiştir; bitkiyi kendin kullanmak ise tehlikelidir.","caution":"Soğanı zehirlidir; bitki ya da soğan asla yenmez."},
  gelincik:{"uses":["Taç yaprakları halk arasında öksürük ve uykusuzluk için çay olarak kullanılmıştır.","Tohumu (haşhaş değildir) ekmek ve hamur işlerinde kullanılabilir."],"level":"yok","note":"Geleneksel kullanımı kayıtlı; etkisi için klinik kanıt yok.","caution":"Bitkinin yeşil kısımları ve süt özsuyu zehirlidir; çocuklarda ve hamilelikte kullanılmaz."},
  petunya:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kadife:{"uses":["Çiçeği bazı mutfaklarda renk vermek için kullanılır.","Kremlerde geçen calendula (aynısefa) başka bir bitkidir; İngilizcede ikisine de “marigold” denir."],"level":"yok","note":"Tagetes için güvenilir tıbbi kanıt yok.","caution":"Özsuyu bazı kişilerde ciltte tahriş ve güneşe hassasiyet yapabilir."},
  hercai:{"uses":["Çiçekleri salata ve tatlılarda süs olarak yenir.","Yabani akrabası (Viola tricolor) halk arasında ciltte ve öksürükte kullanılmıştır."],"level":"sınırlı","note":"Yabani türün geleneksel kullanımı kayıtlıdır; klinik kanıt zayıftır.","caution":"Yalnızca ilaçsız yetiştirilmiş çiçekleri ye; çiçekçiden alınanlar ilaçlı olabilir."},
  aslanagzi:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  zinya:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kozmos:{"uses":["Kozmosun akrabası Cosmos caudatus bazı Asya mutfaklarında sebze olarak yenir; süs kozmosunun bilinen kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Süs kozmosu yenmez."},
  gazanya:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  portulaka:{"uses":["Akrabası semizotu (Portulaca oleracea) sebze olarak yenir; ipek çiçeğinin bilinen kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"İpek çiçeğini semizotuyla karıştırma; süs bitkisi yenmez."},
  glayol:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Soğanı zehirlidir; yenmez."},
  susen:{"uses":["Kökünden (orris) elde edilen koku parfümcülükte kullanılır."],"level":"yok","note":"Tıbbi kullanım için güvenilir kanıt yok.","caution":"Taze rizomu zehirlidir; ağızdan kullanılmaz."},
  dalya:{"uses":["Yumrusu bazı Latin Amerika mutfaklarında pişirilerek yenmiştir; inülin içerir."],"level":"yok","note":"Sağlık etkisi için kanıt yok.","caution":"Süs olarak satılan yumrular ilaçlı olabilir; yenmez."},
  camguzeli:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kamelya:{"uses":["Çay bitkisi (Camellia sinensis) bu bitkinin yakın akrabasıdır; süs kamelyasının yaprakları çay olarak kullanılmaz.","Tohumundan çıkan yağ Japonya'da saç ve cilt bakımında kullanılır."],"level":"yok","note":"Süs kamelyası için tıbbi kanıt yok.","caution":"Yaprakları çay yerine demlenmez."},
  acelya:{"uses":["Bilinen bir tıbbi kullanımı yoktur.","Bazı orman gülü türlerinin balı (“deli bal”) zehirlenmelere yol açar."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Bitkinin her yeri zehirlidir; yenmez, çayı yapılmaz."},
  gardenya:{"uses":["Meyvesi Çin halk tıbbında kullanılır ve gıda boyası (sarı) olarak işlenir."],"level":"sınırlı","note":"Meyvenin geleneksel kullanımı yaygın; klinik kanıt sınırlı.","caution":"Meyve özütleri ilaç gibi kullanılmamalı; yüksek dozda karaciğere zarar bildirilmiştir."},
  leylak:{"uses":["Kokusu parfümlerde taklit edilir; bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  manolya:{"uses":["Bazı Asya manolya türlerinin kabuğu geleneksel tıpta kullanılır; büyük manolyanın bilinen kullanımı yoktur."],"level":"yok","note":"Büyük manolya için kanıt yok.","caution":"Kabuk özütleri ilaçlarla etkileşebilir; kendi başına kullanma."},
  erguvan:{"uses":["Çiçekleri bazı yörelerde salatada yenir, turşusu yapılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yalnızca ilaçsız ağacın çiçekleri, az miktarda."},
  hanimeli:{"uses":["Japon hanımelinin (Lonicera japonica) çiçekleri Çin halk tıbbında soğuk algınlığında kullanılır."],"level":"sınırlı","note":"Laboratuvar çalışmaları var; insanlarda kanıt sınırlı.","caution":"Meyveleri yenmez; bazı türlerinkiler zehirlidir."},
  morsalkim:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Tohum ve kabukları zehirlidir; çocukların ulaşamayacağı yerde."},
  cuhacicegi:{"uses":["Kökü ve çiçeği halk arasında öksürük şurubunda kullanılır.","Avrupa İlaç Ajansı, Primula kökünü balgam söktürücü olarak geleneksel kullanımda kabul eder."],"level":"sınırlı","note":"Geleneksel kullanım kabul edilmiş; klinik kanıt sınırlı.","caution":"Mide hassasiyeti olanlarda bulantı yapabilir; alerjik deri reaksiyonu bildirilmiştir."},
  gala:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Bitkinin her yeri ağızda yanma yapar; yenmez."},
  amarilis:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Soğanı zehirlidir; yenmez."},
  kurdele:{"uses":["Ev havasını temizlediği sıkça söylenir; laboratuvar odası deneyleri gerçek bir evde anlamlı fark göstermez."],"level":"yok","note":"Ev havasına ölçülebilir etkisi için kanıt yok.","caution":"Zararsızdır; kediler yapraklarını kemirmeyi sever, bolca yerse kusabilir."},
  kalatea:{"uses":["Akrabası Goeppertia allouia'nın yumruları Güney Amerika'da yenir; süs kalateasının bilinen kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  bambu:{"uses":["Feng shui'de şans getirdiğine inanılır; bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sarmasik:{"uses":["Yaprak özütü öksürük şuruplarında kullanılır.","Avrupa İlaç Ajansı, sarmaşık yaprağı özütünü balgamlı öksürükte kabul eder."],"level":"sınırlı","note":"Hazır şurup biçiminde kullanım kabul edilmiş; çalışmalar küçük ve sınırlı.","caution":"Bitkinin kendisi zehirlidir; yaprak çiğnenmez, demlenmez. Yalnızca eczane ürünü."},
  egrelti:{"uses":["Boston eğreltisinin bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kekik:{"uses":["Mutfakta et, sebze ve zeytinyağlılarda kullanılır.","Avrupa İlaç Ajansı, kekiği öksürük ve bronşitte geleneksel kullanımda kabul eder; öksürük şuruplarında bulunur."],"level":"sınırlı","note":"Geleneksel kullanım kabul edilmiş; klinik kanıt sınırlı.","caution":"Yoğun kekik yağı içilmez; hamilelikte ilaç dozunda kullanma."},
  adacayi:{"uses":["Çayı halk arasında boğaz ağrısı ve hazımsızlıkta içilir.","Avrupa İlaç Ajansı, ağız ve boğaz iltihabında gargara ve aşırı terlemede geleneksel kullanımını kabul eder."],"level":"sınırlı","note":"Geleneksel kullanım kabul edilmiş; klinik kanıt sınırlı.","caution":"Tuyon içerir: uzun süre ve yüksek dozda içilmez; hamilelikte, emzirirken ve epilepside kullanma."},
  limon:{"uses":["Meyvesi C vitamini kaynağıdır; mutfakta suyu ve kabuğu kullanılır.","Soğuk algınlığını önlediğine dair yaygın inanç, çalışmalarda desteklenmez."],"level":"sınırlı","note":"C vitamininin besin değeri kesin; soğuk algınlığına etkisi küçük ya da yok.","caution":"Kabuktaki yağ ciltte güneşte lekeye yol açabilir; asitli su diş minesini aşındırır."},
  ranunkulus:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu ciltte kabarcık yapabilir; yenmez."},
  anemon:{"uses":["Bilinen güvenli bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu ciltte tahriş yapar; yenmez."},
  fusya:{"uses":["Meyveleri yenebilir; reçeli yapılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yalnızca ilaçsız yetiştirilmiş bitkinin olgun meyvesi."},
  yilbasikaktusu:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  filodendron:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kemanyaprak:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  dracena:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kentia:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  areka:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sikas:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Bitkinin her yeri, özellikle tohumu, insanlar için de zehirlidir."},
  aglaonema:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  singonyum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  peperomya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  pilea:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  fitonya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  maranta:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  aspidistra:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sefleria:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  krotan:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kolius:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  hoya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  guzmanya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  tillandsia:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  telgraf:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  alokasya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  cennetkusu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kuskonmaz:{"uses":["Bilinen bir tıbbi kullanımı yoktur; yenen kuşkonmaz başka bir türdür (Asparagus officinalis)."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Meyveleri yenmez."},
  salonpalmiyesi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gloksinya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  litops:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  havortiya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  esekkuyrugu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  incidizisi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sinekkapan:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  agav:{"uses":["Bazı agav türlerinin özsuyundan şurup ve içki yapılır; süs agavı (A. americana) bunun için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu ciltte kaşıntı ve yanma yapabilir."},
  dikenlertaci:{"uses":["Bilinen bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Süt özsuyu cildi ve gözü yakar; budarken eldiven ve gözlük kullan."},
  atescicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; şifalı adaçayı (Salvia officinalis) başka bir türdür."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  lobelya:{"uses":["Bilinen güvenli bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez; bitki alkaloit içerir."},
  mine:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  bakopa:{"uses":["Bilinen bir tıbbi kullanımı yoktur; takviyelerde geçen “bacopa” (Bacopa monnieri) başka bir bitkidir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  lantana:{"uses":["Bilinen güvenli bir tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yaprak ve yeşil meyveleri zehirlidir; yenmez."},
  zakkum:{"uses":["Bitki tedavi için kullanılmaz; zehirlenmeler ciddi ve ölümcül olabilir."],"level":"yok","note":"Halk arasındaki kullanımları tehlikelidir.","caution":"Her yeri çok zehirlidir; budama artıklarını yakma, dumanı da zehirlidir."},
  hibiskus:{"uses":["Çin gülünün çiçeği bazı ülkelerde çay olarak içilir.","Çay olarak bilinen “hibiskus” çoğunlukla başka bir türdür (Hibiscus sabdariffa, Mekke gülü)."],"level":"yok","note":"Tıbbi etkisi için güçlü kanıt yok.","caution":"Hamilelikte bitki çayları için doktora danış."},
  mercancani:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gulhatmi:{"uses":["Çiçeği halk arasında öksürük için çay olarak kullanılmıştır.","Tıbbi hatmi kökü genellikle yakın akrabası Althaea officinalis'ten alınır."],"level":"yok","note":"Geleneksel kullanımı var; klinik kanıt yok.","caution":"Hamilelikte kullanma."},
  latincicegi:{"uses":["Yaprak ve çiçekleri salatada yenir; acımsı, teremiye benzer tadı vardır."],"level":"yok","note":"Tıbbi etki için yeterli kanıt yok.","caution":"Çok miktarda yendiğinde mide tahrişi yapabilir."},
  aynisefa:{"uses":["Çiçeği, Avrupa İlaç Ajansı'na (EMA) göre hafif cilt iltihapları ve küçük yaraların iyileşmesine yardımcı geleneksel bitkisel ilaç olarak kayıtlıdır (krem, merhem).","Taç yaprakları yemeklere renk vermek için kullanılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Papatyagillere alerjisi olanlarda cilt reaksiyonu yapabilir."},
  husnuyusuf:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  unutmabeni:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ekinezya:{"uses":["Soğuk algınlığının önlenmesi ve kısa süreli tedavisinde destek olarak kullanılır; EMA'da kayıtlı bitkisel ilaçları vardır."],"level":"sınırlı","note":"Çalışmaların sonuçları karışıktır; etkinin küçük olabileceği düşünülür.","caution":"Otoimmün hastalıkta, papatyagil alerjisinde ve 12 yaş altında kullanma; 10 günden uzun kullanma."},
  rudbekya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  lupen:{"uses":["Süs lüpeninin tohumu yenmez; yenen tatlı lüpen (Lupinus albus) özel işlemden geçer."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Tohumları alkaloit içerir."},
  hezaren:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Her yeri çok zehirlidir; eldivenle çalış."},
  yuksukotu:{"uses":["Kalp yetmezliği ve bazı ritim bozukluklarında kullanılan digoksin ilacı bu bitkinin akrabasından (Digitalis lanata) elde edilir.","Bitkinin kendisi tedavi için asla kullanılmaz."],"level":"güçlü","note":"Digoksinin etkisi klinik çalışmalarla gösterilmiştir; bitkiyi kendin kullanmak ölümcül olabilir.","caution":"Her yeri çok zehirlidir; yaprakları karakafes ya da başka yapraklarla karışabilir."},
  hosta:{"uses":["Bilinen bir tıbbi kullanımı yoktur; genç sürgünleri Japonya'da sebze olarak yenir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  agapantus:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gunguzeli:{"uses":["Bazı türlerinin tomurcuk ve çiçekleri Asya mutfağında yenir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Kedilerin olduğu evde bulundurma."},
  kana:{"uses":["Bilinen bir tıbbi kullanımı yoktur; bazı ülkelerde rizomundan nişasta elde edilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  terslale:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Soğanı zehirlidir."},
  muskari:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  cigdem:{"uses":["Bahar çiğdeminin tıbbi kullanımı yoktur; baharat olan safran başka bir çiğdemden (Crocus sativus) elde edilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Sonbahar çiğdemi (Colchicum) ile karıştırma; o çok zehirlidir."},
  simbidyum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  aster:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  cipsofila:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  limonyum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  nilufer:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs ve havuz bitkisidir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  saatcicegi:{"uses":["Tıbbi kullanılan tür genellikle Passiflora incarnata'dır; EMA'da hafif stres ve uykuya yardımcı geleneksel bitkisel ilaç olarak kayıtlıdır.","Mavi saat çiçeğinin (P. caerulea) kendisi tıbbi amaçla kullanılmaz."],"level":"yok","note":"Bu tür için kanıt yok.","caution":"Ham meyve ve yaprakları yenmez."},
  acemborusu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gunduzsefasi:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Tohumları zehirlidir ve halüsinasyon yapabilir."},
  aksamsefasi:{"uses":["Halk arasında çeşitli kullanımları vardır; güvenli olduğu gösterilmemiştir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Tohum ve kökleri zehirlidir."},
  klematis:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu cildi tahriş eder."},
  yildizyasemini:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kokusu için yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  domates:{"uses":["Meyvesi likopen ve C vitamini açısından zengin bir besindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Yaprak ve sapları yenmez."},
  biber:{"uses":["Meyvesi C vitamini açısından zengindir.","Acı biberden elde edilen kapsaisin, ağrı kremlerinde kullanılan onaylı bir etken maddedir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Acı biber gözü ve cildi yakar; kestikten sonra elini yıka."},
  cilek:{"uses":["Meyvesi C vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı kişilerde alerji yapabilir."},
  maydanoz:{"uses":["Yaprakları C ve K vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Hamilelikte tohum ve yağı gibi yoğun biçimleri kullanılmaz; normal yemek miktarı güvenlidir."},
  dereotu:{"uses":["Yaprak ve tohumu baharat olarak kullanılır; tohumu halk arasında gaz giderici olarak bilinir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  roka:{"uses":["Yaprakları salata yeşili olarak yenir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  melisa:{"uses":["Yaprağı, Avrupa İlaç Ajansı'na (EMA) göre hafif stres belirtileri, uykuya dalma güçlüğü ve hafif mide şikâyetlerinde geleneksel bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Tiroit ilacı kullananlar doktora danışmalı; hamilelikte önerilmez."},
  caypapatyasi:{"uses":["Çiçeği, EMA'ya göre hafif mide-bağırsak şikâyetleri ve soğuk algınlığı belirtilerinde geleneksel bitkisel ilaç olarak kayıtlıdır; çay ya da gargara olarak kullanılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Papatyagil alerjisinde kullanma; kan sulandırıcı kullananlar doktora danışmalı."},
  kisnis:{"uses":["Yaprakları taze, tohumları baharat olarak kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı kişilerde alerji yapabilir."},
  frenksogani:{"uses":["Yaprakları baharat ve salata yeşili olarak kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  limonotu:{"uses":["Sapları yemeklerde ve bitki çayı olarak kullanılır; yağı parfüm ve sinek kovucularda geçer."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Uçucu yağı ciltte tahriş yapabilir; yağı içilmez."},
  defne:{"uses":["Yaprağı baharat olarak kullanılır; yemekten çıkarılarak servis edilir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bütün yaprak yutulmaz (boğaza takılabilir); yağı ciltte alerji yapabilir."},
  stevya:{"uses":["Yapraklarından elde edilen steviol glikozitleri, gıdalarda onaylı kalorisiz tatlandırıcıdır."],"level":"yok","note":"Tatlandırıcı olarak güvenli kabul edilir; tedavi edici etkisi için kanıt yok.","caution":"Yüksek miktarda kullanımda mide şikâyetleri olabilir."},
  mersin:{"uses":["Meyvesi Sardunya ve Ege'de likör ve baharat yapımında kullanılır.","Yaprağı halk arasında öksürük için kullanılmıştır."],"level":"yok","note":"Geleneksel kullanımı var; klinik kanıt yok.","caution":"Uçucu yağı çocuklarda yüze sürülmez."},
  nar:{"uses":["Meyvesi ve ekşisi besin olarak tüketilir; antioksidan bakımından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı ilaçlarla (greyfurt gibi) etkileşebileceği bildirilir; düzenli ilaç kullanıyorsan doktora danış."},
  incir:{"uses":["Meyvesi taze ve kuru olarak yenir; lif açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Süt özsuyu güneşle birlikte ciltte yanık yapabilir."},
  mimoza:{"uses":["Bilinen bir tıbbi kullanımı yoktur; çiçek özü parfümcülükte kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  japonakcaagaci:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  simsir:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yaprakları zehirlidir; yenmez."},
  kartopu:{"uses":["Yabani türünün (gilaburu) meyvesi Kayseri yöresinde şerbet olarak içilir.","Kabuğu halk arasında kramp için kullanılmıştır."],"level":"yok","note":"Geleneksel kullanımı var; klinik kanıt yok.","caution":"Çiğ meyvesi mide bulantısı yapabilir; pişirilerek ya da şerbet olarak tüketilir."},
  atesdikeni:{"uses":["Bilinen bir tıbbi kullanımı yoktur; meyveleri çiğ yenmez."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kurtbagri:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Meyveleri zehirlidir; çocuklardan uzak tut."},
  ihlamur:{"uses":["Çiçeği, EMA'ya göre soğuk algınlığı belirtilerinin hafifletilmesinde ve hafif strese karşı geleneksel bitkisel ilaç olarak kayıtlıdır; çay olarak içilir."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Genellikle güvenlidir; 12 yaş altı ve hamilelikte doktora danış."},
  kanaryahurmasi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  okaliptus:{"uses":["Yağı, EMA'ya göre soğuk algınlığında öksürüğü hafifletmek için geleneksel bitkisel ilaç olarak kayıtlıdır (buhar ya da merhem)."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Yağı içilmez; küçük çocukların yüzüne sürülmez, solunum durmasına yol açabilir."},
  protea:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mandevilla:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süt özsuyu cildi tahriş edebilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  badem:{"uses":["Tatlı badem besin olarak tüketilir; sağlıklı yağ ve E vitamini kaynağıdır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Acı badem siyanür bileşikleri içerir ve yenmez; badem alerjisi ciddi olabilir."},
  japonkirazi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; Japonya'da çiçekleri tuzlanıp çay ve tatlılarda kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kumzambagi:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Soğanı zehirlidir; doğadan toplanması yasaktır."},
  lotus:{"uses":["Kökü (rizom) ve tohumları Asya mutfağında yenir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Çiğ yenmez; pişirilerek tüketilir."},
  tuja:{"uses":["Bitki tedavi için kullanılmaz; homeopatik ürünlerde geçmesi etkili olduğu anlamına gelmez."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yaprak ve yağı tuyon içerir; yenmez, içilmez."},
  alstromerya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  astilbe:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sumbulteber:{"uses":["Bilinen bir tıbbi kullanımı yoktur; çiçek özü parfümcülükte kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ebegumeci:{"uses":["Yaprak ve çiçeği, Avrupa İlaç Ajansı'na (EMA) göre ağız ve boğaz tahrişinde ve kuru öksürükte geleneksel bitkisel ilaç olarak kayıtlıdır (çay ya da gargara).","Genç yaprakları Anadolu'da yemeği yapılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Başka ilaçlarla aynı anda içilirse onların emilimini azaltabilir; arada zaman bırak."},
  peygambercicegi:{"uses":["Çiçeği halk arasında göz kompresi ve çaylarda renk vermek için kullanılmıştır."],"level":"yok","note":"Tıbbi etkisi için kanıt yok.","caution":"Göz şikâyetlerinde bitki kompresi yerine doktora başvur."},
  sarikantaron:{"uses":["Kurusu (özel ekstreleri), EMA'ya göre hafif ve orta şiddetli depresyonda yerleşik kullanımlı bitkisel ilaç olarak kayıtlıdır.","Kırmızı yağı halk arasında yara ve yanıkta kullanılır."],"level":"güçlü","note":"Çok sayıda klinik çalışma hafif-orta depresyonda etkili olduğunu gösterir; ama doktor kontrolünde kullanılmalıdır.","caution":"Doğum kontrol hapı, kan sulandırıcı, antidepresan ve birçok ilacın etkisini bozar; güneşe duyarlılık yapar. İlaç kullanıyorsan doktora danışmadan kullanma."},
  nemesya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  diasya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  afrikapapatyasi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  bidens:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  skabiyoza:{"uses":["Bilinen bir tıbbi kullanımı yoktur; adı eskiden uyuza iyi geldiğine inanılmasından gelir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kediotu:{"uses":["Kökü, EMA'ya göre hafif sinirlilik ve uykuya dalma güçlüğünde bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Bazı çalışmalar uykuya küçük bir katkı gösterir; sonuçlar tutarlı değil.","caution":"Uyku ilacı ve alkolle birlikte kullanma; araç kullanmadan önce dikkat. 12 yaş altında önerilmez."},
  kisyasemini:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  plumbago:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Özsuyu ciltte tahriş yapabilir."},
  plumeria:{"uses":["Bilinen bir tıbbi kullanımı yoktur; çiçekleri Hawaii çelenklerinde ve parfümlerde kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  dendrobium:{"uses":["Bazı Dendrobium türleri geleneksel Çin tıbbında kullanılır; güvenli ve etkili olduğu gösterilmemiştir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  onsidyum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  terlikorkide:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  vanda:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kokulumenekse:{"uses":["Çiçeği şurup, şekerleme ve tatlılarda kullanılır; halk arasında öksürük şurubu yapılır."],"level":"yok","note":"Geleneksel kullanımı var; klinik kanıt yok.","caution":"Kökü ve tohumu yenmez."},
  cancicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  horozibigi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; bazı ülkelerde genç yaprakları sebze olarak yenir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gomfrena:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  rozetcicegi:{"uses":["Bu bitkiden elde edilen vinkristin ve vinblastin, lösemi ve lenfoma gibi kanserlerde kullanılan onaylı kemoterapi ilaçlarıdır.","Bitkinin kendisi tedavi için asla kullanılmaz."],"level":"güçlü","note":"İlaçların etkisi klinik çalışmalarla gösterilmiştir; bitkiyi kendin kullanmak zehirlenmeye yol açar.","caution":"Her yeri zehirlidir; çay ya da başka bir biçimde kullanılmaz."},
  vapurdumani:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Karaciğere zarar verebilen alkaloitler içerir; yenmez."},
  olmezcicek:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kozmetikteki “ölmez çiçek yağı” başka bir bitkiden (Helichrysum italicum) elde edilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sisliask:{"uses":["Bilinen bir tıbbi kullanımı yoktur; baharat olan çörek otu başka bir türdür (Nigella sativa)."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gaillardia:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  koreopsis:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  civanpercemi:{"uses":["Çiçekli tepesi, EMA'ya göre hafif mide-bağırsak kramplarında, iştahsızlıkta ve küçük yaraların iyileşmesinde geleneksel bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Papatyagil alerjisinde kullanma; hamilelikte önerilmez."},
  floks:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  liatris:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mesalezambagi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  krokosmia:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  alevzambagi:{"uses":["Bitki tedavi için kullanılmaz.","Gut ilacı kolşisin bu bitkide de bulunur ama ilaç olarak başka bitkiden ya da sentezle üretilir."],"level":"yok","note":"Bitkinin kendisini kullanmak ölümcül olabilir.","caution":"Her yeri, özellikle yumrusu, çok zehirlidir."},
  akyildiz:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Soğanı ve çiçekleri zehirlidir."},
  maviyildiz:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  noelgulu:{"uses":["Eskiden halk tıbbında kullanılmıştır; bugün güvenli kabul edilmez."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Her yeri zehirlidir; özsuyu cildi tahriş eder, eldivenle çalış."},
  cadifindigi:{"uses":["Yaprak ve kabuğundan hazırlanan distilat ve merhemler, EMA'ya göre hafif cilt iltihapları, cilt kuruluğu ve hemoroit şikâyetlerinde geleneksel bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Ciltte nadiren alerji yapabilir; içilmez."},
  funda:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  fenercicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  melekborusu:{"uses":["Bitki tedavi için kullanılmaz; içerdiği skopolamin tıpta ancak saflaştırılmış ve dozu belli ilaç olarak kullanılır."],"level":"yok","note":"Bitkiyi kendin kullanmak ölümcül olabilir.","caution":"Her yeri çok zehirlidir; çiçeği koklamak sorun değildir ama ellediysen gözüne dokunmadan önce elini yıka (göz bebeğini büyütür)."},
  madagaskaryasemini:{"uses":["Bilinen bir tıbbi kullanımı yoktur; kokusu için yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  klivya:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Her yeri, özellikle kökü, zehirlidir."},
  sussogani:{"uses":["Bilinen bir tıbbi kullanımı yoktur; yenen soğan ve sarımsakla akrabadır ama süs olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kokulubezelye:{"uses":["Bitki tedavi için kullanılmaz."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Tohumları zehirlidir; yenen bezelyeyle karıştırma."},
  kelebekcalisi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gelintaci:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mahonya:{"uses":["Kökü ve kabuğu halk arasında cilt rahatsızlıklarında kullanılmıştır; içerdiği berberin üzerine çalışmalar sürmektedir."],"level":"yok","note":"Bu kullanım için güçlü klinik kanıt yok.","caution":"Hamilelikte kullanılmaz; meyveleri çiğken ekşi ve az miktarda yenebilir."},
  torenya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  zebrabitkisi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ripsalis:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  stromanthe:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kalpzinciri:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  filayagi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kusyuvasi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  venussaci:{"uses":["Halk arasında öksürük şurubu yapılmıştır; tıbbi etkisi için kanıt yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  rujbitkisi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  aeonium:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gasteria:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mamillarya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  hintinciri:{"uses":["Meyvesi yenir; lif ve C vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Kabuğundaki ince dikenleri temizlemeden yeme; çok miktarda kabızlık yapabilir."},
  orkidekaktusu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kahve:{"uses":["Çekirdeği kahve yapımında kullanılır; içindeki kafein uyarıcıdır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Kalp ritim bozukluğu, hamilelik ve uyku sorunlarında kafeini sınırla."},
  avokado:{"uses":["Meyvesi sağlıklı yağ, lif ve potasyum açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı kişilerde lateks alerjisiyle birlikte alerji yapabilir."},
  muz:{"uses":["Meyvesi potasyum ve lif açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  ananas:{"uses":["Meyvesi C vitamini açısından zengindir; bromelain enzimi içerir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Ağızda yanma yapabilir; kan sulandırıcı kullananlar takviyelerinde dikkatli olmalı."},
  uzum:{"uses":["Meyvesi ve yaprağı (sarma) besin olarak kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  kivi:{"uses":["Meyvesi C vitamini açısından çok zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı kişilerde alerji yapabilir."},
  ahududu:{"uses":["Meyvesi C vitamini ve lif açısından zengindir.","Yaprak çayı halk arasında hamileliğin sonunda kullanılır; etkisi kanıtlanmamıştır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Yaprak çayını hamilelikte doktora danışmadan içme."},
  yabanmersini:{"uses":["Meyvesi antioksidan ve lif açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  elma:{"uses":["Meyvesi lif ve C vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Çekirdekleri çok miktarda çiğnenip yenmez."},
  dut:{"uses":["Meyvesi taze, kurutulmuş ve pekmez olarak tüketilir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  trabzonhurmasi:{"uses":["Meyvesi A ve C vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Ham meyve buruktur; aç karnına çok miktarda yenmesi midede sertleşmeye yol açabilir."},
  ceviz:{"uses":["İçi omega-3 yağ asitleri açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Ceviz alerjisi ciddi olabilir; küflü ceviz yenmez."},
  marul:{"uses":["Yaprakları salata yeşili olarak yenir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  ispanak:{"uses":["Yaprakları demir, folat ve K vitamini içerir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Oksalat içerir; böbrek taşı eğilimi olanlar ve kan sulandırıcı kullananlar miktara dikkat etmeli."},
  salatalik:{"uses":["Meyvesi su ve az kalorili besin olarak tüketilir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  kabak:{"uses":["Meyvesi ve çiçeği yemeklerde kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Çok acı tadı olan kabak yenmez (kukurbitasin zehirlenmesi)."},
  patlican:{"uses":["Meyvesi pişirilerek yenir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Yaprakları yenmez."},
  fasulye:{"uses":["Taze ve kuru tanesi protein ve lif kaynağıdır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Çiğ ya da az pişmiş fasulye zehirlenme yapar; iyice pişirerek ye."},
  havuc:{"uses":["Kökü A vitamini öncüsü beta karoten açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  turp:{"uses":["Kökü ve yaprakları yenir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  tere:{"uses":["Yaprakları C vitamini açısından zengindir."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  zencefil:{"uses":["Kökü, Avrupa İlaç Ajansı'na (EMA) göre yolculuk kaynaklı bulantıyı önlemede bitkisel ilaç olarak kayıtlıdır.","Yemeklerde ve çaylarda baharat olarak kullanılır."],"level":"sınırlı","note":"Bulantıda faydasını gösteren çalışmalar var; sonuçlar her durumda tutarlı değil.","caution":"Kan sulandırıcı kullananlar ve safra taşı olanlar yüksek miktarda kullanmadan önce doktora danışmalı."},
  zerdecal:{"uses":["Kökü, EMA'ya göre hafif hazımsızlıkta geleneksel bitkisel ilaç olarak kayıtlıdır.","İçindeki kurkumin üzerine çok sayıda çalışma vardır; vücutta emilimi düşüktür."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Safra taşı, kan sulandırıcı kullanımı ve hamilelikte takviye olarak kullanma; yüksek doz takviyelerde nadir karaciğer hasarı bildirilmiştir."},
  mercankosk:{"uses":["Yaprakları baharat olarak kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Normal yemek miktarlarında güvenlidir."},
  tarhun:{"uses":["Yaprakları baharat ve turşuda kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Uçucu yağı yoğun biçimde (yağ ya da takviye) kullanılmaz."},
  rezene:{"uses":["Tohumu, EMA'ya göre hafif mide-bağırsak kramplarında ve şişkinlikte geleneksel bitkisel ilaç olarak kayıtlıdır (çay).","Yumrusu sebze, tohumu baharat olarak kullanılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Bebek ve küçük çocuklara uzun süre rezene çayı verilmesi önerilmez; hamilelikte doktora danış."},
  anason:{"uses":["Tohumu, EMA'ya göre hafif hazımsızlık, şişkinlik ve soğuk algınlığına bağlı öksürükte geleneksel bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Anason yağı içilmez; hamilelikte ve küçük çocuklarda önerilmez."},
  isirgan:{"uses":["Yaprağı, EMA'ya göre hafif eklem ağrılarında ve idrar söktürücü olarak geleneksel bitkisel ilaç olarak kayıtlıdır.","Haşlanmış genç yaprakları yemek ve çorbada kullanılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Kalp ya da böbrek kaynaklı ödemde kendi başına kullanma; tansiyon ve şeker ilaçlarıyla etkileşebilir."},
  murver:{"uses":["Çiçeği, EMA'ya göre soğuk algınlığının erken belirtilerinde geleneksel bitkisel ilaç olarak kayıtlıdır (çay).","Pişirilmiş meyvesinden şurup ve reçel yapılır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Çiğ meyve, yaprak ve kabuğu bulantı ve kusma yapar; meyveyi mutlaka pişir."},
  cinar:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mese:{"uses":["Kabuğu, EMA'ya göre hafif ishalde ve küçük cilt iltihaplarında (banyo, kompres) geleneksel bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Geleneksel kullanımı resmi olarak tanınır; klinik kanıt sınırlıdır.","caution":"Palamut çiğ yenmez; geniş cilt yaralarında kabuk banyosu yapılmaz."},
  fistikcami:{"uses":["Tohumu (çam fıstığı) yemeklerde ve tatlılarda kullanılır."],"level":"yok","note":"Besin olarak tüketilir; tedavi edici etkisi için klinik kanıt yok.","caution":"Bazı kişilerde birkaç gün süren acı tat bozukluğu yapabilir."},
  servi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  salkimsogut:{"uses":["Ağrı kesici olarak kullanılan söğüt kabuğu genellikle ak söğüt (Salix alba) gibi başka türlerden alınır; aspirin bu kabuktaki salisinden esinlenerek geliştirilmiştir.","Salkım söğüt süs ağacıdır."],"level":"yok","note":"Bu tür için kanıt yok.","caution":"Aspirin alerjisi olanlar söğüt kabuğu ürünlerini kullanmamalı."},
  ginkgo:{"uses":["Yaprak ekstresi, EMA'ya göre yaşa bağlı hafif bilişsel gerilemede bitkisel ilaç olarak kayıtlıdır."],"level":"sınırlı","note":"Çalışmaların sonuçları karışıktır; büyük çalışmalar demansı önlediğini göstermemiştir.","caution":"Kanama riskini artırabilir; kan sulandırıcı kullananlar ve ameliyat öncesi kullanılmamalı. Çiğ tohumu zehirlidir."},
  sedir:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  bahcebambusu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; bazı bambu türlerinin genç filizleri pişirilerek yenir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sogan:{"uses":["Halk arasında soğuk algınlığında ve öksürükte kullanılır."],"level":"sınırlı","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Mideyi rahatsız edebilir; kan sulandırıcı kullananlar yüksek miktarda takviyesini almamalı."},
  sarimsak:{"uses":["Kolesterol ve tansiyon için takviye olarak araştırılmıştır."],"level":"sınırlı","note":"Tansiyon ve kolesterolde küçük bir düşüş gösteren çalışmalar var; sonuçlar tutarsız.","caution":"Kan sulandırıcıyla ve ameliyat öncesi yüksek doz alınmamalı. Çiğ sarımsağı cilde sürmek yanık yapabilir."},
  patates:{"uses":["Halk arasında çiğ dilimi baş ağrısında alna konur."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Yeşermiş ya da filizlenmiş patatesi yeme."},
  bezelye:{"uses":["Besin olarak tüketilir; bitkisel protein ve lif kaynağıdır."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Baklagil alerjisi olanlar dikkat etmeli."},
  bakla:{"uses":["Besin olarak tüketilir; doğal olarak levodopa içerir."],"level":"yok","note":"Bakla yemek Parkinson tedavisinin yerini tutmaz.","caution":"G6PD eksikliği (favizm) olanlarda ağır kansızlık yapar; kesinlikle yememelidir."},
  bamya:{"uses":["Halk arasında sindirimi rahatlatmak için yenir; kan şekeri üzerine küçük çalışmalar vardır."],"level":"sınırlı","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Tüyleri cildi kaşındırabilir; şeker ilacı kullananlar takviyesi için hekime danışmalı."},
  lahana:{"uses":["Halk arasında yaprağı göğüs dolgunluğunda ve eklem ağrısında sargı olarak kullanılır."],"level":"sınırlı","note":"Emziren kadınlarda soğuk yaprak sargısı üzerine küçük çalışmalar var; kanıt zayıf.","caution":"Kan sulandırıcı kullananlar K vitamini nedeniyle tüketimini sabit tutmalı."},
  pirasa:{"uses":["Besin olarak tüketilir; lif kaynağıdır."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Soğan ve sarımsağa duyarlı olanlarda mideyi rahatsız edebilir."},
  kereviz:{"uses":["Halk arasında tansiyon ve idrar söktürücü olarak kullanılır."],"level":"sınırlı","note":"Tohum özütüyle küçük çalışmalar var; günlük kullanım için kanıt yetersiz.","caution":"Kereviz alerjisi ağır seyredebilir; hamileler tohumunu ve yağını kullanmamalı."},
  pancar:{"uses":["Suyu spor performansı ve tansiyon için araştırılmıştır."],"level":"sınırlı","note":"Nitrat içeriği nedeniyle tansiyonda küçük düşüş gösteren çalışmalar var.","caution":"Böbrek taşı olanlar dikkat etmeli. İdrarı kırmızıya boyaması zararsızdır."},
  enginar:{"uses":["Yaprağı hazımsızlıkta geleneksel olarak kullanılır."],"level":"sınırlı","note":"Yaprak özütünün hazımsızlık ve kolesterolde küçük yararını gösteren çalışmalar var.","caution":"Safra yolu tıkanıklığı ya da papatyagil alerjisi olanlar kullanmamalı."},
  misir:{"uses":["Püskülü halk arasında idrar söktürücü çay olarak içilir."],"level":"sınırlı","note":"Püskül çayı için insan çalışmaları az ve küçüktür.","caution":"İdrar söktürücü ya da tansiyon ilacı kullananlar püskül çayını hekime sormalı."},
  karpuz:{"uses":["Besin olarak tüketilir; suyu ve likopeni boldur."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Şeker hastaları miktarına dikkat etmeli."},
  kavun:{"uses":["Besin olarak tüketilir."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Ambrosia polenine alerjisi olanlarda ağızda kaşıntı yapabilir."},
  semizotu:{"uses":["Omega-3 ve potasyum içeren bir besindir."],"level":"sınırlı","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Böbrek taşına yatkın olanlar oksalat nedeniyle çok yememeli."},
  kiraz:{"uses":["Sapı halk arasında idrar söktürücü çay olarak içilir."],"level":"sınırlı","note":"Sap çayı için güvenilir insan çalışması yok denecek kadar azdır.","caution":"Çekirdeği kırıp yeme. Tedavi yerine geçmez; ilaç kullanıyorsan hekimine danış."},
  visne:{"uses":["Suyu uyku ve kas ağrısı için araştırılmıştır."],"level":"sınırlı","note":"Küçük çalışmalarda hafif yarar görülmüş; kanıt kesin değil.","caution":"Çekirdeği kırıp yeme."},
  seftali:{"uses":["Besin olarak tüketilir."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Çekirdeği kırıp yeme; tüyü alerji yapabilir."},
  kayisi:{"uses":["Kurusu halk arasında kabızlıkta yenir."],"level":"sınırlı","note":"Lif ve sorbitol içeriği bağırsağı çalıştırabilir; özel çalışma azdır.","caution":"Acı çekirdeği siyanür zehirlenmesi yapar; “kansere iyi gelir” iddiası yanlıştır ve tehlikelidir."},
  erik:{"uses":["Kurusu kabızlıkta kullanılır."],"level":"güçlü","note":"Kuru eriğin kabızlıkta işe yaradığını gösteren klinik çalışmalar var.","caution":"Çok yenirse ishal yapar; çekirdeği kırıp yeme."},
  armut:{"uses":["Besin olarak tüketilir; lif kaynağıdır."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Huş poleni alerjisi olanlarda ağızda kaşıntı yapabilir."},
  ayva:{"uses":["Yaprağı ve çekirdek jölesi halk arasında öksürükte kullanılır."],"level":"sınırlı","note":"Geleneksel kullanım yaygın, insan çalışması azdır.","caution":"Çekirdeği çiğneme ya da ezme; bütün hâlde kaynatılıp süzülür."},
  portakal:{"uses":["Çiçeği ve kabuğu geleneksel olarak yatıştırıcı çaylarda kullanılır."],"level":"sınırlı","note":"Portakal kokusunun kaygıyı azalttığını gösteren küçük çalışmalar var.","caution":"Kabuk yağı cildi güneşe duyarlı yapabilir."},
  mandalina:{"uses":["Besin olarak tüketilir; C vitamini kaynağıdır."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Kabuk yağı hassas ciltte tahriş yapabilir."},
  bogurtlen:{"uses":["Yaprağı halk arasında ishalde ve boğaz ağrısında kullanılır."],"level":"sınırlı","note":"Tanen içeriğine dayanır; insan çalışması azdır.","caution":"Üç günden uzun süren ishalde hekime git."},
  findik:{"uses":["Besin olarak tüketilir; sağlıklı yağ kaynağıdır."],"level":"sınırlı","note":"Düzenli kuruyemiş yemek kolesterolü biraz düşürebilir.","caution":"Fındık alerjisi ağır seyredebilir."},
  antepfistigi:{"uses":["Besin olarak tüketilir; kolesterol üzerine çalışılmıştır."],"level":"sınırlı","note":"Günlük bir avuç fıstığın kolesterolü biraz düşürdüğünü gösteren küçük çalışmalar var.","caution":"Kuruyemiş alerjisi olanlar yememeli."},
  kestane:{"uses":["Yaprağı halk arasında öksürükte, balı güçlendirici olarak kullanılır."],"level":"sınırlı","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Yabani atkestanesiyle karıştırma; o yenmez."},
  yenidunya:{"uses":["Yaprağı geleneksel Çin tıbbında öksürükte kullanılır."],"level":"sınırlı","note":"İnsan çalışması azdır.","caution":"Çekirdeğini yeme; yaprak çayını sürekli içme."},
  kizilcik:{"uses":["Meyvesi halk arasında ishalde ve boğaz ağrısında tüketilir."],"level":"sınırlı","note":"Kan yağları üzerine küçük çalışmalar var; kesin değildir.","caution":"Tedavi yerine geçmez; ilaç kullanıyorsan hekimine danış."},
  kusburnu:{"uses":["Çayı soğuk algınlığında içilir; tozu eklem ağrısı için araştırılmıştır."],"level":"sınırlı","note":"Kireçlenme ağrısında tozunun küçük yararını gösteren çalışmalar var; çayda C vitamininin çoğu ısıyla kaybolur.","caution":"İçindeki tüyler boğazı tahriş eder; ince süz."},
  mango:{"uses":["Besin olarak tüketilir."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Kabuğu ve özsuyu, sumak ve sakız ağacıgillere duyarlı kişilerde döküntü yapabilir."},
  ejdermeyvesi:{"uses":["Besin olarak tüketilir; lifi boldur."],"level":"yok","note":"Tıbbi amaçla kullanım için yeterli kanıt yok; değeri besin olmasındadır.","caution":"Kırmızı etlisi idrarı pembeye boyar; zararsızdır."},
  akasya:{"uses":["Çiçeği bazı yörelerde hamura batırılıp kızartılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Çiçek dışındaki bütün kısımları zehirlidir."},
  atkestanesi:{"uses":["Standart tohum özütü toplardamar yetmezliğinde kullanılır."],"level":"güçlü","note":"Kısa süreli kullanımda bacak şişliği ve ağrısını azalttığını gösteren klinik çalışmalar var.","caution":"Yalnızca eczane ürünü kullanılır; ham tohumu zehirlidir. Tedavi yerine geçmez; ilaç kullanıyorsan hekimine danış."},
  hus:{"uses":["Yaprağı idrar söktürücü çay olarak kullanılır."],"level":"sınırlı","note":"Geleneksel kullanıma dayanır; güçlü klinik kanıt yok.","caution":"Kalp ya da böbrek yetmezliğinde ve huş poleni alerjisinde kullanılmaz."},
  karacam:{"uses":["Reçinesi ve filizi halk arasında öksürükte kullanılır."],"level":"sınırlı","note":"Geleneksel kullanıma dayanır.","caution":"Terebentin yağı içilmez; astımı olanlar buharını solumamalı."},
  ladin:{"uses":["Filiz şurubu Avrupa'da öksürükte kullanılır."],"level":"sınırlı","note":"Geleneksel kullanıma dayanır.","caution":"Porsukla karıştırma; o ölümcül zehirlidir."},
  igde:{"uses":["Meyvesi halk arasında ishalde ve diz ağrısında tüketilir."],"level":"sınırlı","note":"Diz kireçlenmesinde küçük çalışmalar var; kesin değildir.","caution":"Tedavi yerine geçmez; ilaç kullanıyorsan hekimine danış."},
  alic:{"uses":["Yaprak ve çiçeği kalp için geleneksel olarak kullanılır."],"level":"sınırlı","note":"Hafif kalp yetmezliğinde çelişkili sonuçlar var; tedavinin yerini tutmaz.","caution":"Kalp ve tansiyon ilaçlarıyla etkileşir; hekime danışmadan kullanma."},
  oyaagaci:{"uses":["Bazı ülkelerde halk arasında kullanılır."],"level":"yok","note":"Tıbbi kullanım için kanıt yok; takviye olarak satılan “banaba” başka bir türdür.","caution":"Yenmez."},
  gulibrisim:{"uses":["Kabuğu geleneksel Çin tıbbında uyku ve ruh hâli için kullanılır."],"level":"sınırlı","note":"İnsan çalışması çok azdır.","caution":"Kendi başına kullanma; tohumu zehirlidir."},
  forsitya:{"uses":["Akraba bir türün meyvesi geleneksel Çin tıbbında kullanılır."],"level":"yok","note":"Bahçe forsityası için kanıt yok.","caution":"Yenmez."},
  karayemis:{"uses":["Karadeniz'de olgun meyvesi yenir, halk arasında şeker ve mide için kullanılır."],"level":"sınırlı","note":"Kan şekeri üzerine çalışmaların çoğu hayvanlarda yapılmıştır.","caution":"Yaprağını kaynatma, çekirdeğini çiğneme: siyanür zehirlenmesi yapar."},
  agachatmi:{"uses":["Çiçeği bazı ülkelerde çay olarak içilir."],"level":"sınırlı","note":"İnsan çalışması çok azdır.","caution":"Kırmızı hibiskus çayı başka bir türden yapılır."},
  kapari:{"uses":["Meyvesi ve tomurcuğu halk arasında romatizma ve şekerde kullanılır."],"level":"sınırlı","note":"Kan şekeri üzerine birkaç küçük çalışma var.","caution":"Tuzlaması yüksek sodyum içerir; şeker ilacı kullananlar takviyesini hekime sormalı."},
  safran:{"uses":["Hafif depresyon belirtileri için araştırılmıştır."],"level":"sınırlı","note":"Birkaç küçük klinik çalışma umut verici; ilacın yerini tutmaz.","caution":"Yüksek dozu zehirlidir; hamileler baharat miktarını aşmamalı. Tedavi yerine geçmez; ilaç kullanıyorsan hekimine danış."},
  karahindiba:{"uses":["Yaprağı ve kökü hazımsızlıkta ve idrar söktürücü olarak kullanılır."],"level":"sınırlı","note":"Geleneksel kullanıma dayanır; insan çalışması azdır.","caution":"Safra yolu tıkanıklığında ve papatyagil alerjisinde kullanılmaz."},
  corekotu:{"uses":["Tohumu ve yağı halk arasında birçok amaçla kullanılır."],"level":"sınırlı","note":"Kan şekeri ve kolesterolde küçük yarar gösteren çalışmalar var; kalitesi değişken.","caution":"Yüksek doz yağı hamilelikte kullanılmaz; şeker ve tansiyon ilacıyla etkileşebilir."},
  pasira:{"uses":["Süs bitkisidir; tıbbi kullanımı yoktur."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Evde yenmez."},
  hasekikupesi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kizkalbi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kaliforniyahashhasi:{"uses":["Uyku ve gerginlik için geleneksel bitki çayı olarak kullanılır."],"level":"sınırlı","note":"İnsan çalışması azdır.","caution":"Uyku ilacı ve yatıştırıcıyla birlikte, hamilelikte kullanılmaz."},
  nemofila:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  karagozlusuzan:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  solanumyasemini:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kalibrahoa:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  angelonya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  skaevola:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  pentas:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  iksora:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  medinilla:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  streptokarpus:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ahimenes:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sinerarya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kalseolarya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ekzakum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  krosandra:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  altinkarides:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  karidescicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  helikonya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  okaris:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  nerin:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  iksia:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kamasya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  tilkikuyrugu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kisakoniti:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  pulsatilla:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  helenyum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  monarda:{"uses":["Yaprağı Kuzey Amerika'da geleneksel olarak çay yapılır."],"level":"sınırlı","note":"İnsan çalışması çok azdır.","caution":"Hamilelikte bol tüketilmez. Earl Grey'deki bergamot başka bir bitkidir."},
  penstemon:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  gaura:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  bergenya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  turnagagasi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  platikodon:{"uses":["Kökü Kore ve Çin'de sebze olarak yenir, öksürükte geleneksel olarak kullanılır."],"level":"sınırlı","note":"İnsan çalışması azdır.","caution":"Çiğ kökü saponin içerir, mideyi bozar; kan sulandırıcıyla kullanma."},
  cigerotu:{"uses":["Yaprağı öksürükte geleneksel olarak kullanılır."],"level":"sınırlı","note":"Geleneksel kullanıma dayanır; adını yaprağının akciğere benzemesinden alır.","caution":"Karaciğere zararlı alkaloit içerebilir; uzun süre ve hamilelikte kullanılmaz."},
  brunnera:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  veronika:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  maviadacayi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  kedinanesi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  mahmuzcicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  armerya:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  obriyeta:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  iberis:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  alisum:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  damkorugu:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  buzcicegi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  filbahri:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  vegela:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  fircacalisi:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  jakaranda:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  sarisalkim:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."},
  ormangulu:{"uses":["“Deli bal” halk arasında güç verici diye yenir."],"level":"yok","note":"Güvenli ya da yararlı olduğuna dair kanıt yok.","caution":"Deli bal tansiyonu ve nabzı tehlikeli düşürür; yeme."},
  piyeris:{"uses":["Bilinen bir tıbbi kullanımı yoktur; süs bitkisi olarak yetiştirilir."],"level":"yok","note":"Tıbbi kullanım için kanıt yok.","caution":"Yenmez."}
};
const seasonOf=(d=new Date())=>["kis","kis","ilkbahar","ilkbahar","ilkbahar","yaz","yaz","yaz","sonbahar","sonbahar","sonbahar","kis"][d.getMonth()];
const BY_ID = Object.fromEntries(FLOWERS.map(f=>[f.id,f]));
const SHAPES = ["lily","rose","tulip","orchid","daisy","sunflower","lavender","carnation","hyacinth","narcissus","mum","hydrangea","violet","gerbera","peony","tree"];
const CATS = ["Kesme çiçek","Saksı çiçeği","Buket","Ağaç / fidan","Soğan / tohum","Diğer"];

/* =========================================================
   2. YARDIMCILAR — güvenli DOM, doğrulama
   ========================================================= */
// Kullanıcıdan / veritabanından gelen hiçbir metin innerHTML ile basılmaz.
function el(tag, attrs, ...kids){
  const n = document.createElement(tag);
  if(attrs) for(const [k,v] of Object.entries(attrs)){
    if(v==null||v===false) continue;
    if(k==="class") n.className=v;
    else if(k==="text") n.textContent=v;
    else if(k.startsWith("on")) n.addEventListener(k.slice(2),v);
    else if(k==="style") n.style.cssText=v; // CSSOM: CSP'de style-src 'unsafe-inline' gerektirmez
    else n.setAttribute(k, v===true?"":String(v));
  }
  for(const k of kids.flat()){ if(k==null||k===false) continue; n.append(k instanceof Node?k:document.createTextNode(String(k))); }
  return n;
}
const svgNS="http://www.w3.org/2000/svg";
function svg(markup){ // yalnızca sabit, koda gömülü SVG için
  const t=document.createElement("template"); t.innerHTML=markup.trim(); return t.content.firstChild;
}
// satır sonlarını koruyan sürüm (Vikipedi bölümleri için)
const clampML=(s,max)=>typeof s==="string"?[...s].filter(ch=>{ const c=ch.charCodeAt(0); return c===10||(c>=32&&c!==127&&c!==8232&&c!==8233); }).join("").trim().slice(0,max):"";
// replaceChildren boş değerleri "null" diye yazar; önce ayıkla
const nodes=(...a)=>a.flat().filter(x=>x!=null&&x!==false&&x!=="");
const clampStr=(s,max)=>typeof s==="string"?s.replace(/[\u0000-\u001F\u007F]/g," ").trim().slice(0,max):"";
const HEX=/^#[0-9a-fA-F]{6}$/;
const safeHex=(h,f="#cccccc")=>HEX.test(h||"")?h:f;
const fmtTL=n=>new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",maximumFractionDigits:2}).format(n);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Türkçe-duyarlı normalleştirme: "Şakayık" -> "sakayik" */
function norm(s){
  return String(s).toLocaleLowerCase("tr").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
}

/* =========================================================
   3. ANAHTAR AĞACI (TRIE) — önek araması
   ========================================================= */
class Trie{
  constructor(){ this.root={c:new Map(),ids:new Set()}; }
  insert(text,id){
    const n0=norm(text); if(!n0) return;
    // tam ifade + her kelimenin başı: "beyaz zambak" hem "bey" hem "zam" ile bulunur
    const words=n0.split(" "); const starts=new Set([n0]);
    for(let i=0;i<words.length;i++) starts.add(words.slice(i).join(" "));
    for(const s of starts){
      let n=this.root;
      for(const ch of s){ let nx=n.c.get(ch); if(!nx){ nx={c:new Map(),ids:new Set()}; n.c.set(ch,nx); } n=nx; n.ids.add(id); }
    }
  }
  prefix(p){ let n=this.root; for(const ch of p){ n=n.c.get(ch); if(!n) return new Set(); } return n.ids; }
  search(q){
    const nq=norm(q); if(!nq) return [];
    let hit=this.prefix(nq);
    if(hit.size===0){ // kelime kelime kesişim: "pembe ork"
      const toks=nq.split(" "); let acc=null;
      for(const t of toks){ const s=this.prefix(t); acc=acc?new Set([...acc].filter(x=>s.has(x))):new Set(s); if(!acc.size) break; }
      hit=acc||new Set();
    }
    return [...hit];
  }
}

/* Rehber ağacı */
const gTrie=new Trie();
for(const f of FLOWERS){
  gTrie.insert(f.name,f.id); gTrie.insert(f.latin,f.id); f.aliases.forEach(a=>gTrie.insert(a,f.id)); gTrie.insert(f.kind,f.id);
  f.colors.forEach(c=>{ gTrie.insert(c.n,f.id); gTrie.insert(c.n+" "+f.name,f.id); gTrie.insert(c.m,f.id); });
}

/* =========================================================
   4. 3B ÇİÇEK SAHNESİ (Three.js, prosedürel)
   ========================================================= */
// Three.js (~600 KB) yalnızca 3B gerektiğinde yüklenir: 3B'ye geçince, fotoğrafı olmayan bitki/üründe.
const CAN_GL = (()=>{ try{ const c=document.createElement("canvas"); return !!(c.getContext("webgl")||c.getContext("experimental-webgl")); }catch(e){ return false; } })();
let HAS_GL = CAN_GL && !!window.THREE;
const THREE_SRC="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js";
const THREE_SRI="sha384-CI3ELBVUz9XQO+97x6nwMDPosPR5XvsxW2ua7N1Xeygeh1IxtgqtCkGfQY9WWdHu"; // SRI: CDN'deki dosya değişirse yüklenmez
let threeP=null;
function loadThree(){
  if(!CAN_GL) return Promise.resolve(false);
  return threeP??=new Promise(res=>{
    if(window.THREE){ HAS_GL=true; res(true); return; }
    const s=document.createElement("script"); s.src=THREE_SRC; s.integrity=THREE_SRI; s.crossOrigin="anonymous";
    s.onload=()=>{ HAS_GL=!!window.THREE; res(HAS_GL); }; s.onerror=()=>{ threeP=null; res(false); };
    document.head.append(s);
  });
}

function petalGeo(o){
  const {len=1,wid=.35,a=.7,b=.7,cup=.3,curl=.2,ruffle=0,su=22,sv=12,seed=1}=o;
  const pos=[],col=[],idx=[],uvs=[], rnd=rng(seed);
  const wob=[rnd()*6,rnd()*6,.03+rnd()*.05]; // her yaprağın kenarı biraz farklı dalgalanır
  for(let i=0;i<=su;i++){
    const u=i/su, w=wid*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,a))),b)*(1+wob[2]*Math.sin(u*11+wob[0]));
    for(let j=0;j<=sv;j++){
      const v=j/sv*2-1;
      const x=v*w, y=u*len;
      const z=cup*v*v*w + curl*u*u*len + ruffle*Math.sin(v*9+u*7)*u*w*.45 + .025*Math.sin(v*3+wob[1])*u*len;
      pos.push(x,y,z); uvs.push((v+1)/2,u);
      const l=.82+.18*Math.pow(u,.5);
      col.push(l,l,l);
    }
  }
  for(let i=0;i<su;i++)for(let j=0;j<sv;j++){ const A=i*(sv+1)+j,B=A+sv+1; idx.push(A,B,A+1,B,B+1,A+1); }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* tohumlu rastgele sayı: aynı çiçek her açılışta aynı “kusurlarla” görünür */
function rng(seed){ let a=(seed*2654435761)>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function hashStr(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }

/* prosedürel dokular: damarlar, taban gölgesi, ince lif, kenar koyuluğu */
const TEX={};
function petalTex(kind){
  if(TEX[kind]) return TEX[kind];
  const W=256,H=512,c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d"), R=rng(hashStr(kind));
  // taban (v=0 aşağıda) hafif yeşilimsi-krem, uca doğru açılır
  const g=x.createLinearGradient(0,H,0,0);
  g.addColorStop(0, kind==="leaf"?"#b9c9a4":"#d9dcc0"); g.addColorStop(.28,"#f6f4ec"); g.addColorStop(.85,"#ffffff"); g.addColorStop(1,"#f1eee9");
  x.fillStyle=g; x.fillRect(0,0,W,H);
  // ince lif dokusu
  for(let i=0;i<5000;i++){ const a=R()*.05; x.fillStyle=`rgba(${R()<.5?"0,0,0":"255,255,255"},${a})`; x.fillRect(R()*W,R()*H,1,2+R()*6); }
  // damarlar: tabandan yelpaze gibi açılan ince çizgiler
  const N= kind==="ray"?14 : kind==="leaf"?9 : 28;
  for(let i=0;i<N;i++){
    const t=i/(N-1), endX= kind==="ray"? 8+t*(W-16) : W*.5+(t-.5)*W*1.05, mid=Math.abs(t-.5)<.03;
    x.strokeStyle=`rgba(60,50,40,${mid?.22:.06+R()*.07})`; x.lineWidth=mid?2.2:.8+R()*1.1;
    x.beginPath(); x.moveTo(W/2+(t-.5)*(kind==="ray"?W*.8:12),H);
    const cx=W/2+(t-.5)*W*(kind==="leaf"?.2:.7)+ (R()-.5)*10;
    if(kind==="leaf") x.quadraticCurveTo(cx, H*(.75-t*.0), endX, H*(.25+Math.abs(t-.5)*.6));
    else x.quadraticCurveTo(cx,H*.55,endX+(R()-.5)*8,0);
    x.stroke();
    if(kind!=="leaf" && kind!=="ray" && R()<.6){ // dallanma
      x.lineWidth=.6; x.strokeStyle="rgba(60,50,40,.05)"; x.beginPath(); const y0=H*(.3+R()*.4); x.moveTo(cx,y0); x.lineTo(cx+(R()-.5)*60,y0-90-R()*80); x.stroke(); }
  }
  if(kind==="leaf"){ x.strokeStyle="rgba(230,240,210,.5)"; x.lineWidth=3; x.beginPath(); x.moveTo(W/2,H); x.lineTo(W/2,0); x.stroke(); }
  // kenarlara doğru hafif koyulaşma
  const e=x.createLinearGradient(0,0,W,0); e.addColorStop(0,"rgba(0,0,0,.10)"); e.addColorStop(.18,"rgba(0,0,0,0)"); e.addColorStop(.82,"rgba(0,0,0,0)"); e.addColorStop(1,"rgba(0,0,0,.10)");
  x.fillStyle=e; x.fillRect(0,0,W,H);
  const T=new THREE.CanvasTexture(c); T.encoding=THREE.sRGBEncoding; T.anisotropy=4;
  return TEX[kind]=T;
}
function texKind(t){ return ["daisy","sunflower","gerbera","mum"].includes(t)?"ray": ["rose","peony","carnation","tulip"].includes(t)?"soft":"vein"; }

/* yumuşak, doğal ortam ışığı (gökyüzü + toprak yansıması) */
function envFor(renderer){
  const sc=new THREE.Scene(), geo=new THREE.SphereGeometry(10,32,16), cols=[];
  const top=new THREE.Color("#fdfcf6"), hor=new THREE.Color("#dfe9df"), bot=new THREE.Color("#7f957d");
  const pos=geo.attributes.position; for(let i=0;i<pos.count;i++){ const y=pos.getY(i)/10; const c=y>0?hor.clone().lerp(top,y):hor.clone().lerp(bot,-y); cols.push(c.r,c.g,c.b); }
  geo.setAttribute("color",new THREE.Float32BufferAttribute(cols,3));
  sc.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
  const win=new THREE.Mesh(new THREE.PlaneGeometry(6,4),new THREE.MeshBasicMaterial({color:0xffffff})); win.position.set(4,6,5); win.lookAt(0,0,0); sc.add(win);
  const pm=new THREE.PMREMGenerator(renderer); const rt=pm.fromScene(sc,.04); pm.dispose(); return rt.texture;
}

function whiteColors(g){ const n=g.attributes.position.count; g.setAttribute("color",new THREE.Float32BufferAttribute(new Array(n*3).fill(.9),3)); return g; }
class FlowerStage{
  constructor(host,opts={}){
    this.host=host; this.pivots=[]; this.bloom=1; this.bloomT=1; this.disposables=[];
    const r=this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!!opts.still});
    r.setPixelRatio(opts.still?1.5:Math.min(devicePixelRatio,2)); r.outputEncoding=THREE.sRGBEncoding;
    r.toneMapping=THREE.ACESFilmicToneMapping; r.toneMappingExposure=1.05;
    r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
    if(host) host.prepend(r.domElement);
    this.scene=new THREE.Scene(); this.scene.environment=envFor(r);
    this.cam=new THREE.PerspectiveCamera(30,1,.1,50);
    this.camPos=new THREE.Vector3(0,.5,6.3); this.camGoal=this.camPos.clone(); this.look=new THREE.Vector3(0,-.45,0); this.lookGoal=this.look.clone();
    this.scene.add(new THREE.HemisphereLight(0xfffaf0,0x5d7a5f,.35));
    const d=new THREE.DirectionalLight(0xfff4e2,1.25); d.position.set(2.2,5,3.2); d.castShadow=true;
    d.shadow.mapSize.set(opts.still?1024:2048,opts.still?1024:2048); d.shadow.bias=-.0004; d.shadow.normalBias=.015; d.shadow.radius=4;
    Object.assign(d.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-4,near:.5,far:14}); this.scene.add(d);
    const back=new THREE.DirectionalLight(0xffe9f2,.55); back.position.set(-2.5,1.5,-3.5); this.scene.add(back); // arkadan ışık: yaprak kenarları parlar
    this.root=new THREE.Group(); this.scene.add(this.root);
    this.petalMat=new THREE.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,side:THREE.DoubleSide,roughness:.62,metalness:0,map:petalTex("vein"),bumpMap:petalTex("vein"),bumpScale:.0025,sheen:new THREE.Color(.22,.2,.2),envMapIntensity:.6,emissiveIntensity:.07});
    this.leafTex=petalTex("leaf");
    this.goalColor=new THREE.Color(0xffffff);
    this.rotY=-.4; this.rotX=0; this.vel=0; this.drag=false; this.visible=true;
    if(opts.still){ this.visible=false; return; }
    this.bindPointer(); this.resize();
    new ResizeObserver(()=>this.resize()).observe(host);
    new IntersectionObserver(es=>{ this.visible=es[0].isIntersecting; if(this.visible) this.loop(); }).observe(host);
    this.clock=new THREE.Clock(); this.loop();
  }
  resize(){ const w=this.host.clientWidth,h=this.host.clientHeight||w; this.renderer.setSize(w,h,false); this.cam.aspect=w/h; this.cam.updateProjectionMatrix(); }
  bindPointer(){
    const c=this.renderer.domElement; let lx=0,ly=0;
    c.addEventListener("pointerdown",e=>{ this.drag=true; lx=e.clientX; ly=e.clientY; c.setPointerCapture(e.pointerId); });
    c.addEventListener("pointermove",e=>{ if(!this.drag) return; const dx=e.clientX-lx, dy=e.clientY-ly; lx=e.clientX; ly=e.clientY; this.vel=dx*.008; this.rotY+=this.vel; this.rotX=Math.max(-.6,Math.min(.9,this.rotX+dy*.006)); });
    const up=()=>{ this.drag=false; }; c.addEventListener("pointerup",up); c.addEventListener("pointercancel",up);
  }
  setView(v){
    const P={front:[[0,.5,6.3],[0,-.45,0]],top:[[0,5.2,1.6],[0,0,0]],close:[[0,.6,3.1],[0,.1,0]]}[v]||[[0,.5,6.3],[0,-.45,0]];
    this.camGoal.set(...P[0]); this.lookGoal.set(...P[1]);
  }
  clear(){
    this.root.remove(this.flower); this.disposables.forEach(x=>x.dispose&&x.dispose()); this.disposables=[]; this.pivots=[];
  }
  track(x){ this.disposables.push(x); return x; }
  mat(hex,extra){ return this.track(new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(hex),roughness:.75,envMapIntensity:.5},extra||{}))); }

  whorl(parent,geo,mat,n,tiltDeg,off=0,y=0,r=0){
    for(let k=0;k<n;k++){
      const R=this.rnd, j=()=>R()*2-1;
      const phi=off+k*Math.PI*2/n + j()*Math.PI/n*.22, p=new THREE.Group(); p.rotation.order="YXZ"; p.rotation.y=phi;
      p.position.set(-Math.sin(phi)*r,y+j()*.01,-Math.cos(phi)*r);
      const m=new THREE.Mesh(geo,mat); m.scale.set(1+j()*.08,1+j()*.1,1+j()*.15); m.rotation.y=j()*.14; m.rotation.z=j()*.05;
      p.add(m); parent.add(p); this.pivots.push({o:p,tilt:THREE.MathUtils.degToRad(tiltDeg)+j()*.07});
    }
  }
  build(f,hex){
    if(this.flower) this.clear();
    const S=f.shape||{t:"daisy"}, t=S.t, F=this.flower=new THREE.Group(), head=new THREE.Group();
    this.rnd=rng(hashStr(f.id||f.name||"x"));
    const center=this.mat(safeHex(S.center,"#E2C04A"),{roughness:.9});
    const green=this.mat("#4F7A3E",{side:THREE.DoubleSide,map:this.leafTex,bumpMap:this.leafTex,bumpScale:.003,roughness:.55}), dkgreen=this.mat("#46703A",{roughness:.6});
    const pm=this.petalMat, tk=petalTex(texKind(t)); pm.map=tk; pm.bumpMap=tk; pm.needsUpdate=true;
    this.goalColor.set(safeHex(hex,"#ffffff")); pm.color.copy(this.goalColor); pm.emissive.copy(this.goalColor);
    let gs=0; const G=o=>this.track(petalGeo(Object.assign({seed:++gs},o)));
    let headScale=1, stemLen=3.1, face=.45;

    if(t!=="tree"){ // sap + yapraklar
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,-.02,0),new THREE.Vector3(.05,-1,.08),new THREE.Vector3(-.06,-2.1,0),new THREE.Vector3(.08,-stemLen,-.05)]);
      F.add(new THREE.Mesh(this.track(new THREE.TubeGeometry(curve,40,.035,8,false)),dkgreen));
      const lg=G({len:1.1,wid:.2,a:.6,b:1,cup:.25,curl:.25,su:12,sv:6});
      [[-1.5,.9],[-2.2,-2.2]].forEach(([y,phi])=>{ const p=new THREE.Group(); p.position.y=y; p.rotation.order="YXZ"; p.rotation.y=phi; p.rotation.x=-1.0; p.add(new THREE.Mesh(lg,green)); F.add(p); });
    }
    switch(t){
      case "lily":{
        const g=G({len:1.45,wid:.33,a:.6,b:1.1,cup:.35,curl:-.32});
        this.whorl(head,g,pm,3,72,0); this.whorl(head,g,pm,3,64,Math.PI/3,.03);
        const fil=this.track(new THREE.CylinderGeometry(.008,.008,.8,5)), anth=this.track(new THREE.SphereGeometry(.045,10,8));
        const am=this.mat("#9B4A23");
        for(let k=0;k<6;k++){ const p=new THREE.Group(); p.rotation.y=k*Math.PI/3; p.rotation.z=.32; const m=new THREE.Mesh(fil,green); m.position.y=.4; p.add(m); const a=new THREE.Mesh(anth,am); a.position.y=.82; a.scale.set(2.2,.8,.8); p.add(a); head.add(p); }
        const pis=new THREE.Mesh(this.track(new THREE.CylinderGeometry(.012,.012,.9,6)),green); pis.position.y=.45; head.add(pis);
        face=.55; break;}
      case "rose": case "peony":{
        const pe=t==="peony", L=pe?7:6;
        for(let l=0;l<L;l++){
          const g=G({len:(pe?.5:.42)+l*(pe?.12:.1),wid:(pe?.42:.34)+l*.06,a:.85,b:.45,cup:pe?.9:.75,curl:(pe?.35:.3)-l*.09,ruffle:pe?.35:.08});
          this.whorl(head,g,pm,pe?7:5,8+l*(pe?12.5:13.5),l*.7,0,.02*l);
        }
        const bud=new THREE.Mesh(this.track(whiteColors(new THREE.SphereGeometry(.13,16,12))),pm); bud.scale.set(1,1.3,1); bud.position.y=.12; head.add(bud);
        headScale=pe?.9:1.05; face=.5; break;}
      case "tulip":{
        const g=G({len:1.05,wid:.5,a:.9,b:.42,cup:.65,curl:.12});
        this.whorl(head,g,pm,3,15,0); this.whorl(head,g,pm,3,21,Math.PI/3,0,.02);
        face=.25; headScale=1.05; break;}
      case "orchid":{
        const se=G({len:1,wid:.36,a:.6,b:.9,cup:.15,curl:-.05}), pt=G({len:.85,wid:.55,a:.8,b:.45,cup:.1,curl:-.05});
        const lipM=this.track(pm.clone()); this.lipMat=lipM; lipM.color.set(safeHex(S.lip,"#8E2F5A"));
        this.whorl(head,se,pm,3,86,0); // üç çanak
        this.whorl(head,pt,pm,2,84,Math.PI/2); // iki taç
        const lip=G({len:.5,wid:.33,a:.7,b:.6,cup:.9,curl:.3}); const p=new THREE.Group(); p.rotation.order="YXZ"; p.rotation.y=Math.PI; p.add(new THREE.Mesh(lip,lipM)); head.add(p); this.pivots.push({o:p,tilt:THREE.MathUtils.degToRad(58)});
        const col=new THREE.Mesh(this.track(new THREE.SphereGeometry(.08,12,10)),center); col.position.set(0,.06,-.02); head.add(col);
        face=1.0; break;}
      case "daisy": case "gerbera": case "sunflower":{
        const sf=t==="sunflower", gb=t==="gerbera";
        const n=sf?21:gb?26:22, g=G({len:sf?.85:gb?.9:.85,wid:sf?.17:gb?.12:.1,a:sf?.55:.5,b:sf?1:.6,cup:.12,curl:-.06});
        this.whorl(head,g,pm,n,84,0,0,sf?.42:gb?.22:.16); this.whorl(head,g,pm,n,76,Math.PI/n,.01,sf?.4:gb?.2:.14);
        const cr=sf?.5:gb?.27:.2, disc=new THREE.Mesh(this.track(new THREE.SphereGeometry(cr,32,16)),center); disc.scale.y=sf?.28:.45; disc.position.y=.02; head.add(disc);
        { // phyllotaxis tohumları / tüp çiçekçikler
          const seed=this.track(new THREE.SphereGeometry(sf?.022:gb?.014:.016,6,5)), sm=this.mat(sf?"#2B1A0B":gb?"#C49A2A":"#E3A91C"), N=sf?240:gb?70:110;
          for(let i=0;i<N;i++){ const r=cr*.95*Math.sqrt(i/N), th=i*2.39996; const m=new THREE.Mesh(seed,sm); m.position.set(Math.cos(th)*r,.02+cr*(sf?.28:.45)*Math.sqrt(Math.max(0,1-(r/cr)**2)),Math.sin(th)*r); head.add(m); }
        }
        face=sf?.8:.7; headScale=sf?1.15:1; break;}
      case "carnation":{
        for(let l=0;l<4;l++){ const g=G({len:.5+l*.09,wid:.32,a:.8,b:.4,cup:.35,curl:.15-l*.08,ruffle:1.1}); this.whorl(head,g,pm,10,24+l*17,l*.5,0,.02*l); }
        const cal=new THREE.Mesh(this.track(new THREE.CylinderGeometry(.16,.06,.4,10)),green); cal.position.y=-.18; head.add(cal);
        face=.5; break;}
      case "mum":{
        for(let l=0;l<6;l++){ const g=G({len:.36+l*.09,wid:.085,a:.6,b:.6,cup:.55,curl:.42-l*.04}); this.whorl(head,g,pm,16,10+l*13,l*.4,0,.01*l); }
        face=.5; headScale=1.1; break;}
      case "violet":{
        const g=G({len:.42,wid:.32,a:.8,b:.45,cup:.12,curl:-.04}); this.whorl(head,g,pm,5,86,0);
        const c=new THREE.Mesh(this.track(new THREE.SphereGeometry(.07,10,8)),center); c.position.y=.04; head.add(c);
        face=.9; headScale=1.5; break;}
      case "narcissus":{
        const g=G({len:.72,wid:.32,a:.65,b:.75,cup:.1,curl:-.04}); this.whorl(head,g,pm,6,86,0);
        const pts=[]; for(let i=0;i<=12;i++){ const u=i/12; pts.push(new THREE.Vector2(.07+.14*u+.03*Math.sin(u*9)*u, u*.32)); }
        const cor=new THREE.Mesh(this.track(new THREE.LatheGeometry(pts,28)),this.mat(safeHex(S.center,"#F08A1C"),{side:THREE.DoubleSide})); head.add(cor);
        face=.95; headScale=1.15; break;}
      case "lavender": case "hyacinth":{
        const hy=t==="hyacinth", N=hy?30:46, H=hy?1.25:1.6;
        const fl=hy?G({len:.17,wid:.07,a:.6,b:.8,cup:.15,curl:-.2,su:8,sv:4}):this.track(whiteColors(new THREE.SphereGeometry(.055,8,6)));
        for(let i=0;i<N;i++){
          const y=(i/N)*H, th=i*2.39996, rr=(hy?.2:.07)*(1-.45*i/N);
          const g=new THREE.Group(); g.position.set(Math.cos(th)*rr,y,Math.sin(th)*rr);
          if(hy){ g.lookAt(Math.cos(th)*rr*3,y+.15,Math.sin(th)*rr*3); g.rotateX(Math.PI/2); this.whorl(g,fl,pm,6,62,0); }
          else { const m=new THREE.Mesh(fl,pm); m.scale.set(1,1.5,1); g.add(m); this.pivots.push({o:g,tilt:0,scale:true}); }
          head.add(g);
        }
        head.position.y=-.55; face=.08; break;}
      case "hydrangea":{
        const g=G({len:.17,wid:.13,a:.8,b:.45,cup:.12,curl:-.05,su:8,sv:4});
        for(let i=0;i<80;i++){
          const yy=1-(i/79)*1.25, r=Math.sqrt(Math.max(0,1-yy*yy)), th=i*2.39996, R=.62;
          const p=new THREE.Vector3(Math.cos(th)*r*R,yy*R,Math.sin(th)*r*R);
          const fg=new THREE.Group(); fg.position.copy(p); fg.lookAt(p.clone().multiplyScalar(2)); fg.rotateX(Math.PI/2);
          this.whorl(fg,g,pm,4,84,(i%4)*.3); head.add(fg);
        }
        head.position.y=.2; face=.2; break;}
      case "tree":{
        const bark=this.mat("#6B5843"), trunkC=new THREE.CatmullRomCurve3([new THREE.Vector3(0,-3,0),new THREE.Vector3(.18,-2,.05),new THREE.Vector3(-.12,-1.1,0),new THREE.Vector3(.05,-.3,0)]);
        F.add(new THREE.Mesh(this.track(new THREE.TubeGeometry(trunkC,40,.12,10,false)),bark));
        const pot=new THREE.Mesh(this.track(new THREE.CylinderGeometry(.55,.4,.7,32)),this.mat("#B9714E")); pot.position.y=-3.25; F.add(pot);
        const leaf=G({len:.32,wid:.05,a:.5,b:1,cup:.1,curl:.05,su:6,sv:3});
        const blobs=[[0,.1,0,.85],[.55,-.1,.2,.6],[-.55,-.05,-.1,.65],[.1,.55,-.2,.6],[-.2,-.35,.4,.55]];
        const olive=this.track(new THREE.SphereGeometry(.045,8,6)), om=this.mat("#3E4421");
        blobs.forEach(([x,y,z,r])=>{ for(let i=0;i<60;i++){ const u=Math.random()*2-1, th=Math.random()*Math.PI*2, rr=r*Math.cbrt(Math.random()); const p=new THREE.Vector3(x+Math.sqrt(1-u*u)*Math.cos(th)*rr,y+u*rr*.7,z+Math.sqrt(1-u*u)*Math.sin(th)*rr);
          const g=new THREE.Group(); g.position.copy(p); g.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6); g.add(new THREE.Mesh(leaf,pm)); this.pivots.push({o:g,tilt:0,scale:true}); head.add(g);
          if(Math.random()<.08){ const o=new THREE.Mesh(olive,om); o.position.copy(p); head.add(o);} } });
        face=0; F.position.y=.35; F.scale.setScalar(.72); break;}
    }
    head.scale.setScalar(headScale); head.rotation.x=face; F.add(head);
    if(t==="lavender"||t==="hyacinth") { /* başak sapın ucunda */ }
    F.traverse(o=>{ if(o.isMesh){ o.castShadow=true; o.receiveShadow=true; } });
    this.root.add(F); this.head=head;
    this.bloom=reduced?1:0; this.bloomT=1; this.applyBloom();
  }
  setColor(hex){ this.goalColor.set(safeHex(hex,"#ffffff")); }
  still(f,hex,w=480,h=360){ // vitrin için tek kare önizleme
    this.renderer.setSize(w,h,false); this.cam.aspect=w/h; this.cam.updateProjectionMatrix();
    this.build(f,hex); this.bloom=1; this.applyBloom(); this.petalMat.emissive.copy(this.petalMat.color);
    this.root.rotation.set(.05,-.5,0); this.root.updateMatrixWorld(true);
    const bx=new THREE.Box3().setFromObject(this.head), c=bx.getCenter(new THREE.Vector3()), sz=bx.getSize(new THREE.Vector3());
    const span=Math.max(sz.y*1.5, sz.x/this.cam.aspect*1.25, .8), dist=span/2/Math.tan(THREE.MathUtils.degToRad(this.cam.fov/2));
    this.cam.position.set(c.x, c.y+span*.12, c.z+dist); this.cam.lookAt(c.x, c.y-span*.12, c.z);
    this.renderer.render(this.scene,this.cam); return this.renderer.domElement.toDataURL("image/webp",.86);
  }
  applyBloom(){
    const e=1-Math.pow(1-this.bloom,3);
    for(const p of this.pivots){ if(p.scale){ p.o.scale.setScalar(.2+.8*e); } else p.o.rotation.x=-(p.tilt*e*1.0 + .06*(1-e)); }
  }
  loop(){
    if(this._raf) return;
    const step=()=>{
      this._raf=null; if(!this.visible||this.paused) return;
      const dt=Math.min(.05,this.clock.getDelta()), t=this.clock.elapsedTime;
      if(this.bloom<this.bloomT){ this.bloom=Math.min(1,this.bloom+dt/1.6); this.applyBloom(); }
      this.petalMat.color.lerp(this.goalColor,.08); this.petalMat.emissive.copy(this.petalMat.color);
      if(!this.drag){ this.vel*=.94; this.rotY+=this.vel + (reduced?0:.0025); }
      this.root.rotation.y=this.rotY; this.root.rotation.x=this.rotX*.6 + (reduced?0:Math.sin(t*.7)*.015);
      this.camPos.lerp(this.camGoal,.07); this.look.lerp(this.lookGoal,.07);
      this.cam.position.copy(this.camPos); this.cam.lookAt(this.look);
      this.renderer.render(this.scene,this.cam);
      this._raf=requestAnimationFrame(step);
    };
    this._raf=requestAnimationFrame(step);
  }
}

/* =========================================================
   5. ALTYAPI — Supabase (oturum, veritabanı, fotoğraf) + kendi API'lerimiz
   ========================================================= */
const SB_URL="https://scsfclxgoxhogttmhazg.supabase.co";
const SB_KEY="sb_publishable_HsDfOyv7qiU9dW_y-xeR5g_Y-slgaqr"; // yayımlanabilir anahtar; yetkiyi veritabanı kuralları (RLS) belirler
const sb = window.supabase ? window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}) : null;
const PHOTO_BASE=SB_URL+"/storage/v1/object/public/product-photos/";
const PHOTO_RE=/^[0-9a-f-]{36}\/[0-9a-z-]{8,64}\.(webp|jpg|png)$/;
let session=null;
const uid=()=>session?.user?.id||null;

/* rehber bitkileri için fotoğraf aramasında kullanılan Latince ad ve Vikipedi başlığı */
const LOOKUP={zambak:["Lilium","Zambak"],gul:["Rosa","Gül"],lale:["Tulipa","Lale"],orkide:["Phalaenopsis","Orkide"],papatya:["Leucanthemum vulgare","Papatya"],
  aycicegi:["Helianthus annuus","Ayçiçeği"],lavanta:["Lavandula angustifolia","Lavanta"],karanfil:["Dianthus caryophyllus","Karanfil (çiçek)"],sumbul:["Hyacinthus orientalis","Sümbül"],
  nergis:["Narcissus","Nergis"],kasimpati:["Chrysanthemum morifolium","Kasımpatı"],ortanca:["Hydrangea macrophylla","Ortanca"],menekse:["Streptocarpus ionanthus","Afrika menekşesi"],
  gerbera:["Gerbera jamesonii","Gerbera"],sakayik:["Paeonia lactiflora","Şakayık"],zeytin:["Olea europaea","Zeytin"],monstera:["Monstera deliciosa","Monstera"],pothos:["Epipremnum aureum","Epipremnum"],pasakilici:["Dracaena trifasciata","Sansevieria"],zz:["Zamioculcas zamiifolia","Zamioculcas"],aloe:["Aloe vera","Aloe vera"],kaktus:["Cactaceae","Kaktüs"],sukulent:["Echeveria","Echeveria"],barisicegi:["Spathiphyllum","Spathiphyllum"],ataturkcicegi:["Euphorbia pulcherrima","Atatürk çiçeği"],sardunya:["Pelargonium","Itır"],begonya:["Begonia","Begonya"],kaucuk:["Ficus elastica","Kauçuk ağacı"],benjamin:["Ficus benjamina","Ficus benjamina"],paraagaci:["Crassula ovata","Crassula ovata"],yukka:["Yucca elephantipes","Yucca"],difenbahya:["Dieffenbachia","Dieffenbachia"],antoryum:["Anthurium andraeanum","Anthurium"],kalanso:["Kalanchoe blossfeldiana","Kalanşo"],siklamen:["Cyclamen persicum","Siklamen"],feslegen:["Ocimum basilicum","Fesleğen"],nane:["Mentha spicata","Nane"],biberiye:["Salvia rosmarinus","Biberiye"],yasemin:["Jasminum officinale","Yasemin"],begonvil:["Bougainvillea","Begonvil"],frezya:["Freesia","Frezya"],sebboy:["Matthiola incana","Şebboy"],lisyantus:["Eustoma grandiflorum","Lisyantus"],kardelen:["Galanthus nivalis","Kardelen"],gelincik:["Papaver rhoeas","Gelincik"],petunya:["Petunia","Petunya"],kadife:["Tagetes","Kadife çiçeği"],hercai:["Viola × wittrockiana","Hercai menekşe"],aslanagzi:["Antirrhinum majus","Aslanağzı"],zinya:["Zinnia elegans","Zinya"],kozmos:["Cosmos bipinnatus","Kozmos"],gazanya:["Gazania rigens","Gazanya"],portulaka:["Portulaca grandiflora","İpek çiçeği"],glayol:["Gladiolus","Glayöl"],susen:["Iris germanica","Süsen"],dalya:["Dahlia","Yıldız çiçeği"],camguzeli:["Impatiens walleriana","Camgüzeli"],kamelya:["Camellia japonica","Kamelya"],acelya:["Rhododendron simsii","Açelya"],gardenya:["Gardenia jasminoides","Gardenya"],leylak:["Syringa vulgaris","Leylak"],manolya:["Magnolia grandiflora","Manolya"],erguvan:["Cercis siliquastrum","Erguvan"],hanimeli:["Lonicera","Hanımeli"],morsalkim:["Wisteria sinensis","Mor salkım"],cuhacicegi:["Primula vulgaris","Çuha çiçeği"],gala:["Zantedeschia aethiopica","Gala"],amarilis:["Hippeastrum","Amarilis"],kurdele:["Chlorophytum comosum","Kurdele çiçeği"],kalatea:["Calathea","Kalatea"],bambu:["Dracaena sanderiana","Şans bambusu"],sarmasik:["Hedera helix","Duvar sarmaşığı"],egrelti:["Nephrolepis exaltata","Boston eğreltisi"],kekik:["Thymus vulgaris","Kekik"],adacayi:["Salvia officinalis","Adaçayı"],limon:["Citrus limon","Limon"],ranunkulus:["Ranunculus asiaticus","Düğün çiçeği"],anemon:["Anemone coronaria","Dağ lalesi"],fusya:["Fuchsia","Küpe çiçeği"],yilbasikaktusu:["Schlumbergera","Yılbaşı kaktüsü"],filodendron:["Philodendron hederaceum","Filodendron"],kemanyaprak:["Ficus lyrata","Keman yapraklı incir"],dracena:["Dracaena fragrans","Drasena"],kentia:["Howea forsteriana","Kentia palmiyesi"],areka:["Dypsis lutescens","Areka palmiyesi"],sikas:["Cycas revoluta","Sikas"],aglaonema:["Aglaonema","Aglaonema"],singonyum:["Syngonium podophyllum","Singonyum"],peperomya:["Peperomia obtusifolia","Peperomya"],pilea:["Pilea peperomioides","Pilea"],fitonya:["Fittonia albivenis","Fitonya"],maranta:["Maranta leuconeura","Maranta"],aspidistra:["Aspidistra elatior","Aspidistra"],sefleria:["Schefflera arboricola","Şefleria"],krotan:["Codiaeum variegatum","Kroton"],kolius:["Coleus scutellarioides","Kolyos"],hoya:["Hoya carnosa","Mum çiçeği"],guzmanya:["Guzmania lingulata","Guzmanya"],tillandsia:["Tillandsia","Hava bitkisi"],telgraf:["Tradescantia zebrina","Telgraf çiçeği"],alokasya:["Alocasia","Alokasya"],cennetkusu:["Strelitzia reginae","Cennet kuşu"],kuskonmaz:["Asparagus setaceus","Süs kuşkonmazı"],salonpalmiyesi:["Chamaedorea elegans","Salon palmiyesi"],gloksinya:["Sinningia speciosa","Gloksinya"],litops:["Lithops","Canlı taş"],havortiya:["Haworthia","Havortiya"],esekkuyrugu:["Sedum morganianum","Eşek kuyruğu"],incidizisi:["Senecio rowleyanus","İnci dizisi"],sinekkapan:["Dionaea muscipula","Sinek kapan"],agav:["Agave americana","Agav"],dikenlertaci:["Euphorbia milii","Dikenler tacı"],atescicegi:["Salvia splendens","Ateş çiçeği"],lobelya:["Lobelia erinus","Lobelya"],mine:["Verbena","Mine çiçeği"],bakopa:["Sutera cordata","Bakopa"],lantana:["Lantana camara","Lantana"],zakkum:["Nerium oleander","Zakkum"],hibiskus:["Hibiscus rosa-sinensis","Çin gülü"],mercancani:["Heuchera","Mercan çanı"],gulhatmi:["Alcea rosea","Gülhatmi"],latincicegi:["Tropaeolum majus","Latin çiçeği"],aynisefa:["Calendula officinalis","Aynısefa"],husnuyusuf:["Dianthus barbatus","Hüsnüyusuf"],unutmabeni:["Myosotis","Unutmabeni"],ekinezya:["Echinacea purpurea","Ekinezya"],rudbekya:["Rudbeckia hirta","Rudbekya"],lupen:["Lupinus polyphyllus","Lüpen"],hezaren:["Delphinium elatum","Hezaren"],yuksukotu:["Digitalis purpurea","Yüksük otu"],hosta:["Hosta","Hosta"],agapantus:["Agapanthus","Agapantus"],gunguzeli:["Hemerocallis","Gün güzeli"],kana:["Canna indica","Kana"],terslale:["Fritillaria imperialis","Ters lale"],muskari:["Muscari armeniacum","Müskürü"],cigdem:["Crocus","Çiğdem"],simbidyum:["Cymbidium","Simbidyum"],aster:["Aster","Aster"],cipsofila:["Gypsophila paniculata","Cipsofila"],limonyum:["Limonium sinuatum","Limonyum"],nilufer:["Nymphaea","Nilüfer"],saatcicegi:["Passiflora caerulea","Saat çiçeği"],acemborusu:["Campsis radicans","Acem borusu"],gunduzsefasi:["Ipomoea purpurea","Gündüz sefası"],aksamsefasi:["Mirabilis jalapa","Akşam sefası"],klematis:["Clematis","Klematis"],yildizyasemini:["Trachelospermum jasminoides","Yıldız yasemini"],domates:["Solanum lycopersicum","Domates"],biber:["Capsicum annuum","Biber"],cilek:["Fragaria × ananassa","Çilek"],maydanoz:["Petroselinum crispum","Maydanoz"],dereotu:["Anethum graveolens","Dereotu"],roka:["Eruca vesicaria","Roka"],melisa:["Melissa officinalis","Melisa"],caypapatyasi:["Matricaria chamomilla","Papatya (Matricaria)"],kisnis:["Coriandrum sativum","Kişniş"],frenksogani:["Allium schoenoprasum","Frenk soğanı"],limonotu:["Cymbopogon citratus","Limon otu"],defne:["Laurus nobilis","Defne"],stevya:["Stevia rebaudiana","Stevya"],mersin:["Myrtus communis","Mersin"],nar:["Punica granatum","Nar"],incir:["Ficus carica","İncir"],mimoza:["Acacia dealbata","Gümüş akasya"],japonakcaagaci:["Acer palmatum","Japon akçaağacı"],simsir:["Buxus sempervirens","Şimşir"],kartopu:["Viburnum opulus","Gilaburu"],atesdikeni:["Pyracantha coccinea","Ateş dikeni"],kurtbagri:["Ligustrum vulgare","Kurtbağrı"],ihlamur:["Tilia","Ihlamur"],kanaryahurmasi:["Phoenix canariensis","Kanarya hurması"],okaliptus:["Eucalyptus globulus","Okaliptüs"],protea:["Protea cynaroides","Protea"],mandevilla:["Mandevilla","Mandevilla"],badem:["Prunus dulcis","Badem"],japonkirazi:["Prunus serrulata","Japon kirazı"],kumzambagi:["Pancratium maritimum","Kum zambağı"],lotus:["Nelumbo nucifera","Lotus"],tuja:["Thuja occidentalis","Mazı"],alstromerya:["Alstroemeria","Alstromerya"],astilbe:["Astilbe","Astilbe"],sumbulteber:["Polianthes tuberosa","Sümbülteber"],ebegumeci:["Malva sylvestris","Ebegümeci"],peygambercicegi:["Centaurea cyanus","Peygamber çiçeği"],sarikantaron:["Hypericum perforatum","Sarı kantaron"],nemesya:["Nemesia","Nemesya"],diasya:["Diascia","Diasya"],afrikapapatyasi:["Osteospermum","Afrika papatyası"],bidens:["Bidens ferulifolia","Bidens"],skabiyoza:["Scabiosa","Uyuz otu"],kediotu:["Valeriana officinalis","Kediotu"],kisyasemini:["Jasminum nudiflorum","Kış yasemini"],plumbago:["Plumbago auriculata","Mavi yasemin"],plumeria:["Plumeria rubra","Frangipani"],dendrobium:["Dendrobium nobile","Dendrobium"],onsidyum:["Oncidium","Onsidyum"],terlikorkide:["Paphiopedilum","Terlik orkide"],vanda:["Vanda","Vanda orkide"],kokulumenekse:["Viola odorata","Kokulu menekşe"],cancicegi:["Campanula","Çan çiçeği"],horozibigi:["Celosia argentea","Horoz ibiği"],gomfrena:["Gomphrena globosa","Gomfrena"],rozetcicegi:["Catharanthus roseus","Rozet çiçeği"],vapurdumani:["Ageratum houstonianum","Vapur dumanı"],olmezcicek:["Xerochrysum bracteatum","Ölmez çiçek"],sisliask:["Nigella damascena","Sisli aşk"],gaillardia:["Gaillardia","Battaniye çiçeği"],koreopsis:["Coreopsis","Koreopsis"],civanpercemi:["Achillea millefolium","Civanperçemi"],floks:["Phlox paniculata","Floks"],liatris:["Liatris spicata","Liatris"],mesalezambagi:["Kniphofia","Meşale zambağı"],krokosmia:["Crocosmia","Krokosmia"],alevzambagi:["Gloriosa superba","Alev zambağı"],akyildiz:["Ornithogalum","Akyıldız"],maviyildiz:["Scilla siberica","Mavi yıldız"],noelgulu:["Helleborus niger","Noel gülü"],cadifindigi:["Hamamelis","Cadı fındığı"],funda:["Erica carnea","Funda"],fenercicegi:["Abutilon","Fener çiçeği"],melekborusu:["Brugmansia","Melek borusu"],madagaskaryasemini:["Stephanotis floribunda","Madagaskar yasemini"],klivya:["Clivia miniata","Klivya"],sussogani:["Allium giganteum","Süs soğanı"],kokulubezelye:["Lathyrus odoratus","Kokulu bezelye"],kelebekcalisi:["Buddleja davidii","Kelebek çalısı"],gelintaci:["Spiraea × vanhouttei","Gelin tacı"],mahonya:["Mahonia aquifolium","Mahonya"],torenya:["Torenia fournieri","Torenya"],zebrabitkisi:["Aphelandra squarrosa","Zebra bitkisi"],ripsalis:["Rhipsalis baccifera","Mercan kaktüsü"],stromanthe:["Stromanthe sanguinea","Stromante"],kalpzinciri:["Ceropegia woodii","Kalp zinciri"],filayagi:["Beaucarnea recurvata","Fil ayağı"],kusyuvasi:["Asplenium nidus","Kuş yuvası eğreltisi"],venussaci:["Adiantum","Venüs saçı"],rujbitkisi:["Aeschynanthus radicans","Ruj bitkisi"],aeonium:["Aeonium arboreum","Aeonium"],gasteria:["Gasteria","Gasteria"],mamillarya:["Mammillaria","Mamillarya"],hintinciri:["Opuntia ficus-indica","Hint inciri"],orkidekaktusu:["Epiphyllum","Orkide kaktüsü"],kahve:["Coffea arabica","Kahve bitkisi"],avokado:["Persea americana","Avokado"],muz:["Musa","Muz"],ananas:["Ananas comosus","Ananas"],uzum:["Vitis vinifera","Asma"],kivi:["Actinidia deliciosa","Kivi"],ahududu:["Rubus idaeus","Ahududu"],yabanmersini:["Vaccinium corymbosum","Yaban mersini"],elma:["Malus domestica","Elma"],dut:["Morus alba","Dut"],trabzonhurmasi:["Diospyros kaki","Trabzon hurması"],ceviz:["Juglans regia","Ceviz"],marul:["Lactuca sativa","Marul"],ispanak:["Spinacia oleracea","Ispanak"],salatalik:["Cucumis sativus","Salatalık"],kabak:["Cucurbita pepo","Kabak"],patlican:["Solanum melongena","Patlıcan"],fasulye:["Phaseolus vulgaris","Fasulye"],havuc:["Daucus carota","Havuç"],turp:["Raphanus sativus","Turp"],tere:["Lepidium sativum","Tere"],zencefil:["Zingiber officinale","Zencefil"],zerdecal:["Curcuma longa","Zerdeçal"],mercankosk:["Origanum majorana","Mercanköşk"],tarhun:["Artemisia dracunculus","Tarhun"],rezene:["Foeniculum vulgare","Rezene"],anason:["Pimpinella anisum","Anason"],isirgan:["Urtica dioica","Isırgan"],murver:["Sambucus nigra","Mürver"],cinar:["Platanus orientalis","Çınar"],mese:["Quercus robur","Meşe"],fistikcami:["Pinus pinea","Fıstık çamı"],servi:["Cupressus sempervirens","Servi"],salkimsogut:["Salix babylonica","Salkım söğüt"],ginkgo:["Ginkgo biloba","Ginkgo"],sedir:["Cedrus libani","Toros sediri"],bahcebambusu:["Phyllostachys aurea","Bambu"],
  sogan:["Allium cepa","Soğan"],sarimsak:["Allium sativum","Sarımsak"],patates:["Solanum tuberosum","Patates"],bezelye:["Pisum sativum","Bezelye"],bakla:["Vicia faba","Bakla"],bamya:["Abelmoschus esculentus","Bamya"],lahana:["Brassica oleracea","Lahana"],pirasa:["Allium porrum","Pırasa"],kereviz:["Apium graveolens","Kereviz"],pancar:["Beta vulgaris","Pancar"],enginar:["Cynara cardunculus","Enginar"],misir:["Zea mays","Mısır (bitki)"],karpuz:["Citrullus lanatus","Karpuz"],kavun:["Cucumis melo","Kavun"],semizotu:["Portulaca oleracea","Semizotu"],kiraz:["Prunus avium","Kiraz"],visne:["Prunus cerasus","Vişne"],seftali:["Prunus persica","Şeftali"],kayisi:["Prunus armeniaca","Kayısı"],erik:["Prunus domestica","Erik"],armut:["Pyrus communis","Armut"],ayva:["Cydonia oblonga","Ayva"],portakal:["Citrus sinensis","Portakal"],mandalina:["Citrus reticulata","Mandalina"],bogurtlen:["Rubus fruticosus","Böğürtlen"],findik:["Corylus avellana","Fındık"],antepfistigi:["Pistacia vera","Antep fıstığı"],kestane:["Castanea sativa","Kestane"],yenidunya:["Eriobotrya japonica","Malta eriği"],kizilcik:["Cornus mas","Cornus mas"],kusburnu:["Rosa canina","Kuşburnu"],mango:["Mangifera indica","Mango"],ejdermeyvesi:["Selenicereus undatus","Pitaya"],akasya:["Robinia pseudoacacia","Yalancı akasya"],atkestanesi:["Aesculus hippocastanum","At kestanesi"],hus:["Betula pendula","Huş"],karacam:["Pinus nigra","Karaçam"],ladin:["Picea abies","Avrupa ladini"],igde:["Elaeagnus angustifolia","İğde"],alic:["Crataegus monogyna","Adi alıç"],oyaagaci:["Lagerstroemia indica","Oya ağacı"],gulibrisim:["Albizia julibrissin","Gülibrişim"],forsitya:["Forsythia intermedia","Forsythia"],karayemis:["Prunus laurocerasus","Karayemiş"],agachatmi:["Hibiscus syriacus","Ağaç hatmi"],kapari:["Capparis spinosa","Kapari"],safran:["Crocus sativus","Safran"],karahindiba:["Taraxacum officinale","Karahindiba"],corekotu:["Nigella sativa","Çörek otu"],pasira:["Pachira aquatica","Pachira aquatica"],
  hasekikupesi:["Aquilegia vulgaris","Aquilegia"],kizkalbi:["Lamprocapnos spectabilis","Lamprocapnos spectabilis"],kaliforniyahashhasi:["Eschscholzia californica","Eschscholzia californica"],nemofila:["Nemophila menziesii","Nemophila menziesii"],karagozlusuzan:["Thunbergia alata","Thunbergia"],solanumyasemini:["Solanum laxum","Solanum laxum"],kalibrahoa:["Calibrachoa","Calibrachoa"],angelonya:["Angelonia angustifolia","Angelonia"],skaevola:["Scaevola aemula","Scaevola aemula"],pentas:["Pentas lanceolata","Pentas lanceolata"],iksora:["Ixora coccinea","Ixora coccinea"],medinilla:["Medinilla magnifica","Medinilla magnifica"],streptokarpus:["Streptocarpus","Streptocarpus"],ahimenes:["Achimenes","Achimenes"],sinerarya:["Pericallis hybrida","Pericallis"],kalseolarya:["Calceolaria","Calceolaria"],ekzakum:["Exacum affine","Exacum affine"],krosandra:["Crossandra infundibuliformis","Crossandra"],altinkarides:["Pachystachys lutea","Pachystachys"],karidescicegi:["Justicia brandegeeana","Justicia brandegeeana"],helikonya:["Heliconia psittacorum","Heliconia"],okaris:["Eucharis amazonica","Eucharis"],nerin:["Nerine bowdenii","Nerine"],iksia:["Ixia","Ixia"],kamasya:["Camassia leichtlinii","Camassia"],tilkikuyrugu:["Eremurus","Eremurus"],kisakoniti:["Eranthis hyemalis","Eranthis hyemalis"],pulsatilla:["Pulsatilla vulgaris","Pulsatilla vulgaris"],helenyum:["Helenium autumnale","Helenium"],monarda:["Monarda didyma","Monarda"],penstemon:["Penstemon","Penstemon"],gaura:["Oenothera lindheimeri","Oenothera lindheimeri"],bergenya:["Bergenia cordifolia","Bergenia"],turnagagasi:["Geranium sanguineum","Turnagagası"],platikodon:["Platycodon grandiflorus","Platycodon grandiflorus"],cigerotu:["Pulmonaria officinalis","Pulmonaria officinalis"],brunnera:["Brunnera macrophylla","Brunnera macrophylla"],veronika:["Veronica spicata","Veronica spicata"],maviadacayi:["Salvia farinacea","Salvia farinacea"],kedinanesi:["Nepeta racemosa","Nepeta"],mahmuzcicegi:["Centranthus ruber","Centranthus ruber"],armerya:["Armeria maritima","Armeria maritima"],obriyeta:["Aubrieta deltoidea","Aubrieta"],iberis:["Iberis sempervirens","Iberis"],alisum:["Lobularia maritima","Lobularia maritima"],damkorugu:["Hylotelephium spectabile","Hylotelephium"],buzcicegi:["Delosperma cooperi","Delosperma cooperi"],filbahri:["Philadelphus coronarius","Filbahri"],vegela:["Weigela florida","Weigela"],fircacalisi:["Melaleuca citrina","Melaleuca"],jakaranda:["Jacaranda mimosifolia","Jacaranda"],sarisalkim:["Laburnum anagyroides","Laburnum"],ormangulu:["Rhododendron ponticum","Rhododendron ponticum"],piyeris:["Pieris japonica","Pieris japonica"]};
const MEDIA=new Map();
async function plantMedia(f){
  const [latin,tr]=LOOKUP[f.id]||[String(f.latin||"").replace(/\bspp?\.?$/,"").split(/[\/(]/)[0].trim().split(" ").slice(0,2).join(" "), f.name];
  if(!/^[A-Za-z][A-Za-z .×-]{1,59}$/.test(latin)) return {photos:[],wiki:null};
  const key=latin+"|"+tr;
  if(!MEDIA.has(key)) MEDIA.set(key, fetch(`/api/plant?latin=${encodeURIComponent(latin)}&tr=${encodeURIComponent(tr)}`).then(r=>r.ok?r.json():{photos:[]}).catch(()=>({photos:[]})));
  const d=await MEDIA.get(key);
  // sunucudan gelen veriyi de doğrula
  const photos=(Array.isArray(d.photos)?d.photos:[]).filter(p=>/^https:\/\//.test(p?.src)&&/^https:\/\//.test(p?.page)).slice(0,24)
    .map(p=>({src:p.src,thumb:/^https:\/\//.test(p.thumb)?p.thumb:p.src,author:clampStr(p.author,120)||"Bilinmiyor",license:clampStr(p.license,30),page:p.page,source:clampStr(p.source,30)}));
  const wiki=d.wiki&&typeof d.wiki.text==="string"?{text:clampStr(d.wiki.text,700),url:/^https:\/\/tr\.wikipedia\.org\//.test(d.wiki.url||"")?d.wiki.url:null}:null;
  return {photos,wiki};
}
async function aiCall(body){
  const r=await fetch("/api/ai",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));
  if(!r.ok) throw {code:d.error||"unavailable"};
  return d;
}

/* =========================================================
   6. REHBER GÖRÜNÜMÜ
   ========================================================= */
let stage=null, current=null, currentColor=0;
const sheet=document.getElementById("sheet"), swatches=document.getElementById("swatches");
const stageHost=document.getElementById("stage");
/** 3B sahne ilk kez gerektiğinde kurulur. */
async function ensureStage(){
  if(stage) return stage;
  const ok=await loadThree();
  if(!ok){
    if(!stageHost.querySelector(".nogl")) stageHost.append(el("div",{class:"nogl",text:CAN_GL?"3B görünüm yüklenemedi; bağlantını kontrol et. Bakım bilgileri yine de yanda.":"Bu tarayıcı 3B görünümü desteklemiyor. Bakım bilgileri yine de yanda."}));
    return null;
  }
  if(stage) return stage;
  stage=new FlowerStage(stageHost);
  if(current) stage.build(current,current.colors[currentColor].hex);
  stage.visible=document.getElementById("v-rehber").classList.contains("on");
  stage.paused=viewMode==="photo";
  if(!stage.paused&&stage.visible) stage.loop();
  return stage;
}
document.querySelectorAll("#stage .views .chip").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("#stage .views .chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); stage&&stage.setView(b.dataset.view);
}));

const ICON={
  sun:on=>`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4.2" fill="${on?"#E9AE35":"none"}" stroke="currentColor" stroke-width="1.4"/><g stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4"/></g></svg>`,
  drop:on=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5C7 7 5 9.6 5 12.4a5 5 0 0 0 10 0C15 9.6 13 7 10 2.5Z" fill="${on?"#6C9BD2":"none"}" stroke="currentColor" stroke-width="1.4"/></svg>`,
  yes:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18V9" stroke="#2E6B3F" stroke-width="1.8" stroke-linecap="round"/><path d="M10 10C10 6 7 3.5 3 3.5c0 4 3 6.5 7 6.5Z" fill="#6E9A5B"/><path d="M10 8c0-3.4 2.4-5.8 6.4-5.8 0 3.4-2.4 5.8-6.4 5.8Z" fill="#8DB574"/></svg>`,
  no:`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="#F3D9DE"/><path d="m6.8 6.8 6.4 6.4M13.2 6.8l-6.4 6.4" stroke="#9B2C3D" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  warn:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z" fill="#E9AE35" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 10v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor"/></svg>`,
  paw:`<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#2E6B3F"><ellipse cx="12" cy="15.5" rx="4.6" ry="3.8"/><circle cx="6" cy="10" r="2"/><circle cx="18" cy="10" r="2"/><circle cx="9.3" cy="6.3" r="2"/><circle cx="14.7" cy="6.3" r="2"/></g></svg>`
};
function gauge(kind,n){ const w=el("span",{class:"g","aria-label":`3 üzerinden ${n}`}); for(let i=1;i<=3;i++) w.append(svg(ICON[kind](i<=n))); return w; }

/* --- her bitkiye ayrı adres: /bitki/orkide?renk=pembe --- */
const slug=s=>norm(s).replace(/ /g,"-");
const SITE_TITLE="Sera Defteri";
const metaDesc=document.querySelector('meta[name="description"]'), canonical=document.querySelector('link[rel="canonical"]');
const DEFAULT_DESC=metaDesc?.content||"";
function plantPath(f,ci){ if(!f||f.ai||!BY_ID[f.id]) return "/"; return `/bitki/${f.id}`+(ci>0?`?renk=${encodeURIComponent(slug(f.colors[ci].n))}`:""); }
function plantFromUrl(){
  const m=location.pathname.match(/^\/bitki\/([a-z]+)\/?$/); const f=m&&BY_ID[m[1]];
  if(!f) return null;
  const rk=new URLSearchParams(location.search).get("renk")||"";
  return {f,ci:Math.max(0,f.colors.findIndex(c=>slug(c.n)===rk))};
}
const isAuthHash=()=>/access_token|refresh_token|error_description|type=(recovery|signup|magiclink)/.test(location.hash);
function syncUrl(mode){
  const path=plantPath(current,currentColor), now=location.pathname+location.search;
  if(mode!=="none"&&!isAuthHash()&&path!==now) history[mode==="push"?"pushState":"replaceState"](null,"",path);
  // başlık ve açıklama: paylaşılan bağlantıda ve arama motorunda bitkinin adı görünsün
  // başlık, adres çubuğundaki sayfaya göre (ana sayfada genel başlık kalır)
  if(current&&!current.ai&&location.pathname===`/bitki/${current.id}`){
    const c=current.colors[currentColor];
    document.title=`${currentColor>0?c.n+" ":""}${current.name} bakımı ve renklerin anlamı — ${SITE_TITLE}`;
    metaDesc&&(metaDesc.content=`${current.name} (${current.latin}): ${current.blurb} ${c.n} ${current.name.toLocaleLowerCase("tr")}: ${c.m}.`.slice(0,300));
    canonical&&(canonical.href=location.origin+`/bitki/${current.id}`);
  }else if(!location.pathname.startsWith("/koleksiyon/")&&!location.pathname.startsWith("/dukkan/")){ // bu sayfalar kendi başlığını korur
    document.title=SITE_TITLE; metaDesc&&(metaDesc.content=DEFAULT_DESC); canonical&&(canonical.href=location.origin+"/"); }
}

function showFlower(f,colorIdx=0,{scroll=false,history:hist="push"}={}){
  current=f; currentColor=Math.max(0,Math.min(colorIdx,f.colors.length-1));
  syncUrl(hist);
  const col=f.colors[currentColor];
  stage&&stage.build(f,col.hex);
  // renkler (yan sütun)
  swatches.replaceChildren(...f.colors.map((c,i)=>el("button",{class:"sw","aria-pressed":String(i===currentColor),onclick:()=>pickColor(i)},el("span",{class:"c",style:`background:${safeHex(c.hex)}`}),c.n)));
  const C=f.care, inGuide=!!BY_ID[f.id];
  const isSafe=/zehirsiz/i.test(f.toxic);
  // büyük fotoğrafın üstündeki ad
  document.getElementById("heroname").replaceChildren(...nodes(
    el("span",{class:"kind"},f.kind),el("h2",{text:f.name}),el("p",{class:"latin",text:f.latin}),
    f.ai?el("span",{class:"ai-badge",text:"Yapay zekâ kartı — doğrulayın"}):null,
    f.enc?el("span",{class:"ai-badge",text:"Ansiklopedi kartı"}):null));
  const careCard=(icon,label,lvl,text)=>text&&text!=="—"?el("div",{class:"care-card"},
    el("div",{class:"cc-top"},icon?svg(icon):null,el("b",{text:label}),lvl?gauge(lvl[0],lvl[1]):null),el("p",{text})):null;
  sheet.replaceChildren(...nodes(
    el("p",{class:"blurb",text:f.blurb}),
    el("div",{class:"wiki",id:"wiki"}),
    f.enc?null:el("section",{class:"block"},el("h3",{text:"Bakım"}),
      el("div",{class:"care-grid"},
        careCard(null,"Işık",["sun",C.light[0]],C.light[1]),
        careCard(null,"Su",["drop",C.water[0]],C.water[1]),
        careCard(CARE_ICON.soil,"Toprak",null,C.soil),
        careCard(CARE_ICON.temp,"Sıcaklık",null,C.temp),
        careCard(CARE_ICON.hum,"Nem",null,C.humidity),
        careCard(CARE_ICON.feed,"Besin",null,C.feed))),
    SEASONS[f.id]?el("div",{class:"season"},el("b",{text:`Bu mevsim · ${SEASON_NAMES[seasonOf()]}`}),el("p",{text:SEASONS[f.id][seasonOf()]}),el("a",{href:"#takvim",class:"season-all",text:"Bu mevsimin bütün işleri"})):null,
    f.enc?null:el("div",{class:"diag-cta"},el("span",{text:"Yaprakları sararıyor, çiçek açmıyor ya da böcek mi var?"}),el("button",{type:"button",class:"btn ghost",onclick:()=>openDiagnosis(f)},"Bitkinde bir sorun mu var?")),
    f.good?.length||f.bad?.length?el("div",{class:"twin"},
      el("div",null,el("h3",{text:"Ona iyi gelenler"}),el("ul",null,f.good.map(g=>el("li",null,svg(ICON.yes),g)))),
      el("div",null,el("h3",{text:"Ondan uzak tut"}),el("ul",null,f.bad.map(g=>el("li",null,svg(ICON.no),g))))):null,
    healthBlock(f),
    el("div",{id:"infoblocks"}), // API: hastalık ve zararlılar, botanik kimlik, Vikipedi bölümleri
    f.enc?null:askBox(f)
  ));
  // yan sütun: zehirlilik, bitkilerim, paylaş
  document.getElementById("sideextra").replaceChildren(...nodes(
    f.toxic&&f.toxic!=="—"?el("div",{class:"toxic"+(isSafe?" safe":"")},svg(isSafe?ICON.paw:ICON.warn),el("div",null,el("b",{text:"Evcil hayvanlar: "}),f.toxic)):null,
    el("div",{class:"side-acts"},inGuide?myPlantButton(f):null,inGuide?shareButton():null)));
  chose3d=false; renderMeaning(); loadMedia(f); loadInfo(f);
  if(scroll) document.querySelector(".hero").scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
}
const CARE_ICON={
  soil:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 12h16v5H2z" fill="#B88B5A"/><path d="M10 12V5" stroke="#2E6B3F" stroke-width="1.6" stroke-linecap="round"/><path d="M10 7c0-2.5-2-4-4.5-4 0 2.5 2 4 4.5 4Z" fill="#6E9A5B"/></svg>`,
  temp:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 3.5a2 2 0 0 1 4 0v8.2a4 4 0 1 1-4 0Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="14.5" r="2" fill="#D46F8C"/><path d="M10 13V7" stroke="#D46F8C" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  hum:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3c-2 3-3 4.6-3 6.2a3 3 0 0 0 6 0C9 7.6 8 6 6 3Zm8 4c-2 3-3 4.6-3 6.2a3 3 0 0 0 6 0C17 11.6 16 10 14 7Z" fill="#9CC0E3" stroke="currentColor" stroke-width="1.1"/></svg>`,
  feed:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8h10l-1 9H6Z" fill="#E9AE35" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M7 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`
};
/* sağlık ve kullanım: el yazımı notlar (16 bitki) — Vikipedi bölümleri loadInfo ile altına eklenir */
const LEVEL_TEXT={"güçlü":"Bilimsel kanıt: güçlü","sınırlı":"Bilimsel kanıt: sınırlı","yok":"Bilimsel kanıt: yok"};

/* Nerede yetişir: ev içi, balkon/teras, bahçe, hediye (kesme ya da saksı hediyelik) — "Bana uygun bitki bul" için */
const PLACES={zambak:["balkon","bahce","hediye"],gul:["balkon","bahce","hediye"],lale:["balkon","bahce","hediye"],orkide:["ev","hediye"],
  papatya:["balkon","bahce","hediye"],aycicegi:["balkon","bahce","hediye"],lavanta:["balkon","bahce"],karanfil:["balkon","bahce","hediye"],
  sumbul:["ev","balkon","bahce"],nergis:["balkon","bahce"],kasimpati:["ev","balkon","bahce","hediye"],ortanca:["balkon","bahce"],
  menekse:["ev","hediye"],gerbera:["ev","balkon","hediye"],sakayik:["bahce","hediye"],zeytin:["balkon","bahce"],monstera:["ev"],pothos:["ev"],pasakilici:["ev","balkon"],zz:["ev"],aloe:["ev","balkon"],kaktus:["ev","balkon"],sukulent:["ev","balkon"],barisicegi:["ev","hediye"],ataturkcicegi:["ev","hediye"],sardunya:["balkon","bahce"],begonya:["ev","balkon","hediye"],kaucuk:["ev"],benjamin:["ev"],paraagaci:["ev","balkon","hediye"],yukka:["ev","balkon"],difenbahya:["ev"],antoryum:["ev","hediye"],kalanso:["ev","balkon","hediye"],siklamen:["ev","balkon","hediye"],feslegen:["ev","balkon","bahce"],nane:["ev","balkon","bahce"],biberiye:["balkon","bahce"],yasemin:["balkon","bahce"],begonvil:["balkon","bahce"],frezya:["balkon","bahce","hediye"],sebboy:["balkon","bahce","hediye"],lisyantus:["balkon","hediye"],kardelen:["bahce"],gelincik:["bahce"],petunya:["balkon"],kadife:["balkon","bahce"],hercai:["balkon","bahce"],aslanagzi:["balkon","bahce"],zinya:["balkon","bahce"],kozmos:["bahce"],gazanya:["balkon","bahce"],portulaka:["balkon"],glayol:["bahce","hediye"],susen:["bahce"],dalya:["bahce","balkon"],camguzeli:["balkon"],kamelya:["balkon","bahce","hediye"],acelya:["ev","hediye"],gardenya:["ev","hediye"],leylak:["bahce"],manolya:["bahce"],erguvan:["bahce"],hanimeli:["bahce","balkon"],morsalkim:["bahce"],cuhacicegi:["ev","balkon","hediye"],gala:["bahce","hediye"],amarilis:["ev","hediye"],kurdele:["ev"],kalatea:["ev"],bambu:["ev","hediye"],sarmasik:["ev","bahce"],egrelti:["ev"],kekik:["balkon","bahce"],adacayi:["balkon","bahce"],limon:["balkon"],ranunkulus:["bahce","hediye"],anemon:["bahce","hediye"],fusya:["balkon"],yilbasikaktusu:["ev","hediye"],filodendron:["ev"],kemanyaprak:["ev"],dracena:["ev"],kentia:["ev"],areka:["ev"],sikas:["ev","balkon"],aglaonema:["ev","hediye"],singonyum:["ev"],peperomya:["ev","hediye"],pilea:["ev","hediye"],fitonya:["ev"],maranta:["ev"],aspidistra:["ev"],sefleria:["ev"],krotan:["ev"],kolius:["balkon","bahce"],hoya:["ev","hediye"],guzmanya:["ev","hediye"],tillandsia:["ev","hediye"],telgraf:["ev"],alokasya:["ev"],cennetkusu:["ev","balkon"],kuskonmaz:["ev"],salonpalmiyesi:["ev"],gloksinya:["ev","hediye"],litops:["ev"],havortiya:["ev","hediye"],esekkuyrugu:["ev","balkon"],incidizisi:["ev"],sinekkapan:["ev"],agav:["balkon","bahce"],dikenlertaci:["ev","balkon"],atescicegi:["balkon","bahce"],lobelya:["balkon"],mine:["balkon","bahce"],bakopa:["balkon"],lantana:["balkon","bahce"],zakkum:["bahce"],hibiskus:["ev","balkon","hediye"],mercancani:["bahce","balkon"],gulhatmi:["bahce"],latincicegi:["balkon","bahce"],aynisefa:["balkon","bahce"],husnuyusuf:["bahce","hediye"],unutmabeni:["bahce","balkon"],ekinezya:["bahce"],rudbekya:["bahce"],lupen:["bahce"],hezaren:["bahce"],yuksukotu:["bahce"],hosta:["bahce"],agapantus:["bahce","balkon"],gunguzeli:["bahce"],kana:["bahce"],terslale:["bahce"],muskari:["bahce","balkon"],cigdem:["bahce","balkon"],simbidyum:["ev","hediye"],aster:["bahce"],cipsofila:["bahce","hediye"],limonyum:["bahce","hediye"],nilufer:["bahce"],saatcicegi:["bahce","balkon"],acemborusu:["bahce"],gunduzsefasi:["balkon","bahce"],aksamsefasi:["bahce"],klematis:["bahce","balkon"],yildizyasemini:["balkon","bahce"],domates:["balkon","bahce"],biber:["balkon","bahce"],cilek:["balkon","bahce"],maydanoz:["ev","balkon","bahce"],dereotu:["balkon","bahce"],roka:["balkon","bahce"],melisa:["balkon","bahce"],caypapatyasi:["balkon","bahce"],kisnis:["balkon","bahce"],frenksogani:["ev","balkon","bahce"],limonotu:["balkon"],defne:["balkon","bahce"],stevya:["ev","balkon"],mersin:["balkon","bahce","hediye"],nar:["bahce","balkon"],incir:["bahce"],mimoza:["bahce"],japonakcaagaci:["bahce","balkon"],simsir:["bahce","balkon"],kartopu:["bahce"],atesdikeni:["bahce"],kurtbagri:["bahce"],ihlamur:["bahce"],kanaryahurmasi:["bahce"],okaliptus:["bahce","balkon"],protea:["hediye","bahce"],mandevilla:["balkon"],badem:["bahce"],japonkirazi:["bahce"],kumzambagi:["bahce"],lotus:["bahce"],tuja:["bahce"],alstromerya:["bahce","balkon","hediye"],astilbe:["bahce"],sumbulteber:["bahce","balkon","hediye"],ebegumeci:["bahce"],peygambercicegi:["bahce","hediye"],sarikantaron:["bahce"],nemesya:["balkon"],diasya:["balkon"],afrikapapatyasi:["balkon","bahce"],bidens:["balkon"],skabiyoza:["bahce","hediye"],kediotu:["bahce"],kisyasemini:["bahce","balkon"],plumbago:["balkon","bahce"],plumeria:["balkon","ev"],dendrobium:["ev","hediye"],onsidyum:["ev","hediye"],terlikorkide:["ev","hediye"],vanda:["ev","hediye"],kokulumenekse:["bahce","balkon"],cancicegi:["ev","balkon","hediye"],horozibigi:["balkon","bahce"],gomfrena:["balkon","bahce"],rozetcicegi:["balkon"],vapurdumani:["balkon","bahce"],olmezcicek:["balkon","bahce","hediye"],sisliask:["bahce"],gaillardia:["bahce"],koreopsis:["bahce"],civanpercemi:["bahce"],floks:["bahce"],liatris:["bahce","hediye"],mesalezambagi:["bahce"],krokosmia:["bahce"],alevzambagi:["balkon","hediye"],akyildiz:["bahce","hediye"],maviyildiz:["bahce"],noelgulu:["bahce","hediye"],cadifindigi:["bahce"],funda:["balkon","bahce"],fenercicegi:["ev","balkon"],melekborusu:["balkon","bahce"],madagaskaryasemini:["ev","hediye"],klivya:["ev","hediye"],sussogani:["bahce"],kokulubezelye:["bahce","balkon","hediye"],kelebekcalisi:["bahce"],gelintaci:["bahce"],mahonya:["bahce"],torenya:["balkon"],zebrabitkisi:["ev","hediye"],ripsalis:["ev"],stromanthe:["ev"],kalpzinciri:["ev","hediye"],filayagi:["ev","hediye"],kusyuvasi:["ev"],venussaci:["ev"],rujbitkisi:["ev","hediye"],aeonium:["balkon","ev"],gasteria:["ev"],mamillarya:["ev","hediye"],hintinciri:["bahce","balkon"],orkidekaktusu:["ev","balkon"],kahve:["ev"],avokado:["ev","balkon"],muz:["bahce","ev"],ananas:["ev"],uzum:["bahce"],kivi:["bahce"],ahududu:["bahce","balkon"],yabanmersini:["balkon","bahce"],elma:["bahce"],dut:["bahce"],trabzonhurmasi:["bahce"],ceviz:["bahce"],marul:["balkon","bahce"],ispanak:["balkon","bahce"],salatalik:["balkon","bahce"],kabak:["bahce"],patlican:["balkon","bahce"],fasulye:["balkon","bahce"],havuc:["balkon","bahce"],turp:["balkon","bahce"],tere:["ev","balkon"],zencefil:["ev","balkon"],zerdecal:["ev","balkon"],mercankosk:["balkon","bahce"],tarhun:["balkon","bahce"],rezene:["bahce","balkon"],anason:["bahce"],isirgan:["bahce"],murver:["bahce"],cinar:["bahce"],mese:["bahce"],fistikcami:["bahce"],servi:["bahce"],salkimsogut:["bahce"],ginkgo:["bahce"],sedir:["bahce"],bahcebambusu:["bahce","balkon"],
  sogan:["balkon","bahce"],sarimsak:["balkon","bahce"],patates:["balkon","bahce"],bezelye:["balkon","bahce"],bakla:["balkon","bahce"],bamya:["balkon","bahce"],lahana:["balkon","bahce"],pirasa:["balkon","bahce"],kereviz:["balkon","bahce"],pancar:["balkon","bahce"],enginar:["bahce"],misir:["bahce"],karpuz:["bahce"],kavun:["bahce"],semizotu:["balkon","bahce"],kiraz:["bahce"],visne:["bahce"],seftali:["bahce"],kayisi:["bahce"],erik:["bahce"],armut:["bahce"],ayva:["bahce"],portakal:["balkon","bahce"],mandalina:["balkon","bahce"],bogurtlen:["bahce"],findik:["bahce"],antepfistigi:["bahce"],kestane:["bahce"],yenidunya:["bahce"],kizilcik:["bahce"],kusburnu:["bahce"],mango:["ev","balkon"],ejdermeyvesi:["ev","balkon"],akasya:["bahce"],atkestanesi:["bahce"],hus:["bahce"],karacam:["bahce"],ladin:["balkon","bahce"],igde:["bahce"],alic:["bahce"],oyaagaci:["balkon","bahce"],gulibrisim:["bahce"],forsitya:["bahce"],karayemis:["bahce"],agachatmi:["balkon","bahce"],kapari:["balkon","bahce"],safran:["balkon","bahce"],karahindiba:["balkon","bahce"],corekotu:["balkon","bahce"],pasira:["ev","hediye"],
  hasekikupesi:["balkon","bahce"],kizkalbi:["balkon","bahce"],kaliforniyahashhasi:["balkon","bahce"],nemofila:["balkon","bahce"],karagozlusuzan:["balkon","bahce"],solanumyasemini:["balkon","bahce"],kalibrahoa:["balkon","bahce"],angelonya:["balkon","bahce"],skaevola:["balkon","bahce"],pentas:["ev","balkon"],iksora:["ev","balkon"],medinilla:["ev","hediye"],streptokarpus:["ev","hediye"],ahimenes:["ev","balkon"],sinerarya:["ev","balkon","hediye"],kalseolarya:["ev","hediye"],ekzakum:["ev","hediye"],krosandra:["ev","balkon"],altinkarides:["ev","balkon"],karidescicegi:["ev","balkon"],helikonya:["ev","balkon"],okaris:["ev","hediye"],nerin:["balkon","bahce"],iksia:["balkon","bahce"],kamasya:["balkon","bahce"],tilkikuyrugu:["bahce"],kisakoniti:["bahce"],pulsatilla:["balkon","bahce"],helenyum:["balkon","bahce"],monarda:["balkon","bahce"],penstemon:["balkon","bahce"],gaura:["balkon","bahce"],bergenya:["balkon","bahce"],turnagagasi:["balkon","bahce"],platikodon:["balkon","bahce"],cigerotu:["balkon","bahce"],brunnera:["balkon","bahce"],veronika:["balkon","bahce"],maviadacayi:["balkon","bahce"],kedinanesi:["balkon","bahce"],mahmuzcicegi:["balkon","bahce"],armerya:["balkon","bahce"],obriyeta:["balkon","bahce"],iberis:["balkon","bahce"],alisum:["balkon","bahce"],damkorugu:["balkon","bahce"],buzcicegi:["balkon","bahce"],filbahri:["bahce"],vegela:["balkon","bahce"],fircacalisi:["balkon","bahce"],jakaranda:["bahce"],sarisalkim:["bahce"],ormangulu:["bahce"],piyeris:["balkon","bahce"]};
const isPetSafe=f=>!!f&&/zehirsiz/i.test(f.toxic||"");
const BULBS=["zambak","lale","sumbul","nergis","kardelen","terslale","muskari","cigdem","akyildiz","maviyildiz","sussogani"];

/* Sorun teşhisi: belirti -> ayrıntı -> olası neden + ne yapmalı. Genel bahçecilik bilgisidir. */
const DIAG=[
  {id:"sari",t:"Yapraklar sararıyor",q:"Hangisi daha çok uyuyor?",opts:[
    {t:"Alttaki yaşlı yapraklar sararıyor, toprak hep nemli",cause:"Fazla sulama; kökler havasız kalıyor",steps:["Toprağın üst 2–3 cm'si kuruyana kadar sulama.","Saksının altında delik olduğundan ve tabakta su beklemediğinden emin ol.","Toprak kokuyorsa ya da kökler kahverengi ve yumuşaksa bitkiyi çıkar, çürük kökleri kes, süzek toprağa al."]},
    {t:"Yapraklar sararıp kuruyor, toprak kupkuru",cause:"Susuzluk",steps:["Suyu alttan akana kadar derin sula; toprak çok kuruysa saksıyı 15–20 dakika su dolu bir kaba otur.","Sonra toprak üstten kuruyunca sula; az az ama sık sulama kökleri yüzeyde tutar."]},
    {t:"Yeni yapraklar sarı ama damarları yeşil",cause:"Demir eksikliği (çoğunlukla kireçli su ya da toprak)",steps:["Mümkünse yağmur suyu ya da bir gün bekletilmiş su kullan.","Şelatlı demir içeren bir gübre ver.","Asit seven bitkilerde (ortanca vb.) asidik toprak kullan."]},
    {t:"Bütün bitki soluk, uzun süredir gübre almadı",cause:"Besin (özellikle azot) eksikliği",steps:["Büyüme döneminde (ilkbahar–yaz) etiketteki dozun yarısıyla 2–4 haftada bir sıvı gübre ver.","Kışın gübrelemeyi azalt ya da bırak.","Toprak iki yıldan uzun süredir değişmediyse taze toprağa al."]},
    {t:"Yerini değiştirdikten sonra birden sarardı",cause:"Taşınma stresi",steps:["Bitkiyi yeni yerinde bırak; sürekli yer değiştirmek stresi artırır.","Kalorifer, klima ve cereyandan uzak tut.","Birkaç hafta gübre verme; yeni yapraklar sağlıklı gelirse sorun geçmiştir."]}]},
  {id:"uc",t:"Yaprak uçları ya da kenarları kahverengi",q:"Hangisi daha çok uyuyor?",opts:[
    {t:"Uçlar kuru ve gevrek, oda havası kuru",cause:"Düşük nem",steps:["Kaloriferden uzaklaştır.","Saksıyı ıslak çakıl dolu bir tabağa koy ya da bitkileri bir araya topla.","Kahverengi uçları, sağlıklı dokuya dokunmadan makasla düzelt."]},
    {t:"Toprağın yüzeyinde beyaz bir kabuk var",cause:"Tuz ve gübre birikimi",steps:["Saksıdan bol su geçirerek toprağı yıka (alttan akana kadar, birkaç kez).","Gübre dozunu azalt.","Beyaz kabuk tutmuş üst toprağı kazıyıp tazesiyle değiştir."]},
    {t:"Kenarlarda kahverengi lekeler, güneşli pencerede duruyor",cause:"Güneş yanığı",steps:["Öğle güneşinden koru; tül perde arkasına al.","Yanık yapraklar düzelmez; bitki yeni yaprak verince onları kesebilirsin."]}]},
  {id:"beyaz",t:"Yapraklarda beyaz toz ya da pamuk",q:"Neye benziyor?",opts:[
    {t:"Un serpilmiş gibi beyaz toz, parmakla siliniyor",cause:"Külleme (mantar hastalığı)",steps:["Hastalıklı yaprakları al ve çöpe at (kompost yapma).","Hava dolaşımını artır; yaprakları ıslatmadan, sabah sula.","Yayılıyorsa kükürtlü ya da potasyum bikarbonatlı bir bitki koruma ürünü kullan."]},
    {t:"Yaprak koltuklarında beyaz, pamuksu kümeler",cause:"Unlu bit",steps:["Bitkiyi diğerlerinden ayır.","Kümeleri alkole batırılmış pamuklu çubukla tek tek sil.","Birkaç gün arayla tekrarla; gerekirse arap sabunlu su ya da neem yağı püskürt."]},
    {t:"İnce ağlar ve yapraklarda minik noktalar",cause:"Kırmızı örümcek (akar)",steps:["Yaprakları, özellikle altlarını ılık suyla duşla.","Nemi artır; akarlar kuru havayı sever.","Arap sabunlu su ya da akarlara karşı bir ürünü birkaç kez uygula."]}]},
  {id:"bocek",t:"Yapraklar yapışkan ya da küçük böcekler var",q:"Hangisini görüyorsun?",opts:[
    {t:"Filiz uçlarında yeşil ya da siyah minik böcek kümeleri",cause:"Yaprak biti",steps:["Tazyikli suyla yıka ya da elle temizle.","Arap sabunlu su (1 litre suya 1 yemek kaşığı) püskürt; birkaç gün arayla tekrarla.","Bahçede uğur böceği gibi doğal düşmanlar varsa ilaçtan kaçın."]},
    {t:"Dokununca havalanan minik beyaz sinekler",cause:"Beyaz sinek",steps:["Sarı yapışkan tuzak as.","Yaprak altlarını arap sabunlu suyla yıka.","Yoğun durumda bitkiyi diğerlerinden ayır."]},
    {t:"Toprağın üstünde uçuşan küçük siyah sinekler",cause:"Mantar sineği (fazla nemli toprak)",steps:["Toprağın üstü iyice kurusun; sulamayı seyrelt.","Sarı yapışkan tuzak as.","Üst toprağı ince bir kum ya da çakıl tabakasıyla kapat."]}]},
  {id:"cicek",t:"Çiçek açmıyor",q:"Hangisi daha çok uyuyor?",opts:[
    {t:"Bitki sağlıklı, yaprak veriyor ama çiçek yok",cause:"Yetersiz ışık ya da fazla azotlu gübre",steps:["Daha aydınlık bir yere al; çoğu çiçekli bitki günde en az 4–6 saat parlak ışık ister.","Fosfor ve potasyumu yüksek bir çiçek gübresi kullan; azotlu gübreyi azalt."]},
    {t:"Soğanlı bir bitki, geçen yıl açmıştı",cause:"Soğan güç toplayamadı ya da soğuk dönem eksik",steps:["Çiçek sonrası yaprakları kendiliğinden sararana kadar kesme; soğan bu sürede beslenir.","Lale, sümbül, nergis gibi soğanlılar çiçek için birkaç hafta soğuk (yaklaşık 10 °C altı) ister.","Kalabalıklaşan öbekleri sonbaharda ayır."]},
    {t:"Yanlış zamanda budamış olabilirim",cause:"Çiçek tomurcukları budamayla gitti",steps:["Bazı bitkiler (ör. çoğu ortanca) geçen yılın dalında çiçek açar; bunları çiçeklenme biter bitmez buda.","Bu yıl yalnızca kurumuş dalları al; bir sonraki sezon çiçek gelir."]}]},
  {id:"sarkik",t:"Bitki sarkık, solgun",q:"Toprak nasıl?",opts:[
    {t:"Toprak kuru",cause:"Susuzluk",steps:["Derin sula; çoğu bitki birkaç saat içinde toparlanır.","Sıcak havada sabah erken ya da akşam sula."]},
    {t:"Toprak ıslak ama bitki yine de sarkık",cause:"Kök çürümesi",steps:["Sulamayı hemen kes.","Bitkiyi saksıdan çıkar; kahverengi, yumuşak, kötü kokan kökleri kes.","Temiz bir saksıda süzek, kuru toprağa dik; birkaç gün sulama."]},
    {t:"Sıcak bir günden sonra oldu",cause:"Sıcak stresi",steps:["Öğle saatlerinde gölgeye al.","Toprağı nemli tut ama tabakta su bırakma; akşam serinleyince toparlanır."]}]},
  {id:"dokulme",t:"Yapraklar dökülüyor",q:"Ne zaman başladı?",opts:[
    {t:"Yeni aldım ya da yerini değiştirdim",cause:"Uyum stresi",steps:["Yerini sabit tut, birkaç hafta bekle.","Fazla sulayarak telafi etmeye çalışma."]},
    {t:"Soğuk cam, kapı ya da klimanın yanında duruyor",cause:"Soğuk hava akımı ya da ani sıcaklık değişimi",steps:["Cereyandan ve soğuk camdan uzaklaştır.","Gece sıcaklığının bitkinin istediği aralıkta kaldığından emin ol."]},
    {t:"Kışın, ışık azken",cause:"Işık azlığı",steps:["En aydınlık pencereye taşı.","Kışın sulama ve gübreyi azalt; bitki yavaşlar."]}]},
  {id:"curuk",t:"Gövde dibi kararmış, yumuşak",q:null,opts:[
    {t:"Gövde dibi kararmış, yumuşak",cause:"Gövde ya da kök çürümesi (çoğunlukla fazla su)",steps:["Sulamayı kes.","Çürük kısmı, sağlam dokuya kadar temiz ve dezenfekte edilmiş bir bıçakla kes.","Kurtarılamıyorsa sağlıklı bir dalından çelik alarak bitkiyi yeniden üret.","Bir dahaki sefere süzek toprak ve delikli saksı kullan."]}]}
];
/* bitkiye özel not (varsa) */
function diagNote(did,oi,f){
  const id=f?.id; if(!id) return null;
  if(did==="sari"&&BULBS.includes(id)) return "Soğanlılarda çiçeklenmeden sonra yaprakların sararması doğaldır; yaprakları kendiliğinden kuruyana kadar kesme.";
  if(did==="sari"&&oi===2&&id==="ortanca") return "Ortanca kireçli suya çok hassastır; demir eksikliği en çok onda görülür.";
  if(did==="cicek"&&id==="orkide") return "Orkidede yeni çiçek dalı için gece sıcaklığının birkaç hafta 15–18 °C'ye düşmesi gerekir.";
  if(did==="cicek"&&id==="ortanca") return "Çoğu ortanca geçen yılın dalında çiçek açar; sonbaharda ya da ilkbaharda sert budama çiçeği götürür.";
  if(did==="cicek"&&BULBS.includes(id)) return "Bu bitki çiçek açmak için soğuk bir dönem ister.";
  if(did==="sarkik"&&oi===1&&(id==="lavanta"||id==="zeytin")) return "Bu bitki kuraklığı sever; en sık ölüm nedeni fazla sulamadır.";
  if(did==="uc"&&oi===0&&(id==="orkide"||id==="menekse")) return "Bu bitki nemli havayı sever; kışın kalorifer havası yaprak uçlarını kurutur.";
  if(did==="beyaz"&&oi===0&&["gul","sakayik","ortanca","kasimpati"].includes(id)) return "Bu bitkide külleme sık görülür; yapraklar arasında hava dolaşsın.";
  return null;
}
function healthBlock(f){
  const h=HEALTH[f.id];
  return el("section",{class:"block health",id:"health",hidden:!h},
    el("h3",{text:"Sağlık ve kullanım"}),
    h?el("div",null,
      el("ul",{class:"uses"},...h.uses.map(u=>el("li",{text:u}))),
      el("p",{class:"evidence"},el("span",{class:"lvl lvl-"+(h.level==="güçlü"?"hi":h.level==="sınırlı"?"mid":"no"),text:LEVEL_TEXT[h.level]})," ",h.note),
      el("div",{class:"caution"},svg(ICON.warn),el("p",null,el("b",{text:"Dikkat: "}),h.caution))):null,
    el("div",{id:"wikiuses"}),
    el("p",{class:"disclaimer",text:"Bilgi amaçlıdır, tıbbi tavsiye değildir. Hiçbir bitkiyi doktora ya da eczacıya danışmadan ilaç olarak kullanma; hamileysen, emziriyorsan, çocuklarda ya da düzenli ilaç kullanıyorsan özellikle dikkat et."}));
}
/* API'den ek bilgi: botanik kimlik, Vikipedi'nin kullanım / zehirlilik / hastalık bölümleri */
const INFO=new Map(); let infoToken=0;
async function loadInfo(f){
  const tok=++infoToken, box=document.getElementById("infoblocks"), usesBox=document.getElementById("wikiuses");
  const [latin,tr]=LOOKUP[f.id]||[String(f.latin||"").replace(/\bspp?\.?$/,"").split(/[\/(]/)[0].trim().split(" ").slice(0,2).join(" "),f.name];
  if(!/^[A-Za-z][A-Za-z .×-]{1,59}$/.test(latin)) return;
  const key=latin+"|"+tr;
  if(!INFO.has(key)) INFO.set(key,fetch(`/api/info?latin=${encodeURIComponent(latin)}&tr=${encodeURIComponent(tr)}`).then(r=>r.ok?r.json():null).catch(()=>null));
  const d=await INFO.get(key); if(tok!==infoToken||!d||!box) return;
  const okUrl=u=>/^https:\/\/([a-z]{2}\.wikipedia\.org|www\.wikidata\.org|www\.gbif\.org)\//.test(u||"")?u:null;
  const secs=(Array.isArray(d.sections)?d.sections:[]).filter(s=>["uses","toxicity","pests"].includes(s.kind)&&["tr","en"].includes(s.lang)).map(s=>({...s,title:clampStr(s.title,80),text:clampML(s.text,1000),url:okUrl(s.url)}));
  const secEl=s=>el("details",{class:"wsec"},
    el("summary",null,s.lang==="en"?`${s.title} (İngilizce Vikipedi)`:`${s.title} (Vikipedi)`),
    ...s.text.split("\n").map(t=>el("p",{text:t})),
    el("p",{class:"muted"},s.url?el("a",{href:s.url,target:"_blank",rel:"noopener noreferrer"},"Kaynağın tamamı (CC BY-SA)"):null,
      s.lang==="en"?" · Bu bölümün Türkçesi Vikipedi'de yok; çeviri için yapay zekâ özelliği açılınca otomatik çevrilecek.":""));
  const uses=secs.filter(s=>s.kind!=="pests"), pests=secs.filter(s=>s.kind==="pests");
  if(usesBox&&uses.length){ document.getElementById("health").hidden=false; } if(usesBox&&uses.length) usesBox.replaceChildren(el("p",{class:"muted small",text:"Vikipedi'den daha fazlası:"}),...uses.map(secEl));
  const facts=[["Familya",clampStr(d.family,60)],["Cins",clampStr(d.genus,60)],["Türkçe adları",(Array.isArray(d.names)?d.names:[]).map(n=>clampStr(n,40)).filter(Boolean).join(", ")],
    ["Koruma durumu (IUCN)",clampStr(d.iucn,60)],["Türkiye'deki gözlem kaydı",Number.isFinite(d.trCount)?`${new Intl.NumberFormat("tr-TR").format(d.trCount)} kayıt (GBIF)`:""]].filter(([,v])=>v);
  box.replaceChildren(...nodes(
    pests.length?el("section",{class:"block"},el("h3",{text:"Hastalık ve zararlılar"}),...pests.map(secEl)):null,
    facts.length?el("section",{class:"block"},el("h3",{text:"Botanik kimlik"}),
      el("dl",{class:"facts"},...facts.flatMap(([k,v])=>[el("dt",{text:k}),el("dd",{text:v})])),
      el("p",{class:"muted small"},"Kaynak: ",
        okUrl(d.gbifUrl)?el("a",{href:d.gbifUrl,target:"_blank",rel:"noopener noreferrer"},"GBIF"):"GBIF",
        okUrl(d.wikidataUrl)?[" · ",el("a",{href:d.wikidataUrl,target:"_blank",rel:"noopener noreferrer"},"Wikidata")]:null)):null));
}
function renderMeaning(){
  const m=document.getElementById("meaning"); if(!m||!current) return;
  const c=current.colors[currentColor];
  m.replaceChildren(el("b",{text:`${c.n} ${current.name.toLocaleLowerCase("tr")}`})," — ",c.m+".");
  m.style.background=`color-mix(in srgb, ${safeHex(c.hex)} 22%, var(--paper))`;
  renderRelated();
}
/* aynı renk ailesinden başka çiçekler: "Pembe" seçiliyse pembe lale, pembe karanfil… */
function renderRelated(){
  const box=document.getElementById("related"); if(!box||!current) return;
  const fam=familyOf(current.colors[currentColor].n);
  const hits=FLOWERS.filter(f=>f.id!==current.id&&(!petMode||isPetSafe(f))).map(f=>({f,i:f.colors.findIndex(c=>familyOf(c.n)===fam)})).filter(x=>x.i>=0).slice(0,6);
  if(!hits.length||fam==="Diğer"){ box.replaceChildren(); return; }
  box.replaceChildren(el("span",{class:"muted",text:`${fam} renkte başka çiçekler: `}),
    ...hits.map(({f,i})=>el("a",{class:"chip",href:plantPath(f,i),onclick:e=>{ e.preventDefault(); showFlower(f,i,{scroll:true}); }},
      el("i",{style:`background:${safeHex(f.colors[i].hex)}`}),f.name)));
}
/* bitkiyi paylaş: telefonda paylaşım menüsü, masaüstünde bağlantıyı kopyalar */
function shareButton(){
  const b=el("button",{type:"button",class:"btn ghost share",onclick:async()=>{
    const url=location.origin+plantPath(current,currentColor), c=current.colors[currentColor];
    const title=`${c.n} ${current.name.toLocaleLowerCase("tr")} — ${c.m}`;
    try{
      if(navigator.share){ await navigator.share({title,text:`${title} · Sera Defteri`,url}); return; }
      await navigator.clipboard.writeText(url); b.textContent="Bağlantı kopyalandı"; setTimeout(()=>{ b.textContent="Paylaş"; },2000);
    }catch(_){}
  }},"Paylaş");
  return b;
}
function pickColor(i){
  currentColor=i; swatches.querySelectorAll(".sw").forEach((b,k)=>b.setAttribute("aria-pressed",String(k===i)));
  stage&&stage.setColor(current.colors[i].hex); renderMeaning(); syncUrl("replace"); if(viewMode==="photo"){ chose3d=true; setMode("3d"); }
}

/* --- gerçek fotoğraflar (iNaturalist / Wikimedia Commons) + Vikipedi özeti --- */
let viewMode="photo", mediaToken=0, curPhotos=[], curPhoto=0;
const photoBox=document.getElementById("photo"), photoImg=document.getElementById("photoimg"), credit=document.getElementById("credit"), gallery=document.getElementById("gallery");
function setMode(m){
  viewMode=m;
  document.querySelectorAll("#stage .modes .chip").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===m)));
  photoBox.hidden = m!=="photo";
  document.querySelector("#stage .views").hidden = m==="photo";
  document.querySelector("#stage .hint").hidden = m==="photo";
  if(stage){ stage.paused = m==="photo"; if(!stage.paused) stage.loop(); }
  else if(m==="3d") ensureStage().then(s=>{ if(s&&viewMode==="3d"){ s.paused=false; s.resize(); s.loop(); } });
  stageHost.classList.toggle("is3d",m==="3d"); // 3B'de ad koyu renkle yazılır
  document.querySelectorAll("#mosaic button[data-k]").forEach(b=>b.setAttribute("aria-pressed",String(m==="photo"&&b.dataset.k===String(curPhoto))));
}
let chose3d=false; // kullanıcı bu bitkide 3B'yi kendisi seçtiyse geç gelen fotoğraflar onu geri çevirmez
document.querySelectorAll("#stage .modes .chip").forEach(b=>b.addEventListener("click",()=>{ if(b.dataset.mode==="photo"&&!curPhotos.length) return; chose3d=b.dataset.mode==="3d"; setMode(b.dataset.mode); }));
photoImg.addEventListener("load",()=>photoImg.classList.add("in"));
function preparePhoto(i){
  const p=curPhotos[i]; if(!p) return false; curPhoto=i;
  photoImg.classList.remove("in"); photoImg.src=p.src; photoImg.alt=`${current.name} fotoğrafı`;
  credit.replaceChildren("Fotoğraf: ",p.author,` · ${p.license} · `,el("a",{href:p.page,target:"_blank",rel:"noopener noreferrer"},p.source));
  return true;
}
function showPhoto(i){ if(preparePhoto(i)){ chose3d=false; setMode("photo"); } }
const mosaic=document.getElementById("mosaic"), heroBox=document.querySelector(".hero"), photosNote=document.getElementById("photosnote");
async function loadMedia(f){
  const tok=++mediaToken; curPhotos=[];
  heroBox.classList.add("loading"); mosaic.replaceChildren(...[0,1,2,3].map(()=>el("span",{class:"tile ph-skel"})));
  gallery.replaceChildren(el("p",{class:"muted",text:"Fotoğraflar yükleniyor…"})); photosNote.textContent="";
  const m=await plantMedia(f); if(tok!==mediaToken) return;
  heroBox.classList.remove("loading");
  curPhotos=m.photos;
  const w=document.getElementById("wiki");
  if(w && m.wiki && !f.enc) w.replaceChildren(el("p",{text:m.wiki.text}), m.wiki.url?el("a",{href:m.wiki.url,target:"_blank",rel:"noopener noreferrer",class:"muted"},"Vikipedi’de devamını oku (CC BY-SA)"):null);
  heroBox.classList.toggle("single",curPhotos.length<2);
  if(!curPhotos.length){
    mosaic.replaceChildren(); credit.textContent="";
    gallery.replaceChildren(el("p",{class:"muted",text:"Bu bitki için açık lisanslı fotoğraf bulunamadı; yukarıda 3B görünüm gösteriliyor."}));
    setMode("3d"); return;
  }
  // büyük fotoğrafın yanında 4'lü mozaik; sonuncusunda "+N fotoğraf"
  const rest=curPhotos.length-5;
  mosaic.replaceChildren(...curPhotos.slice(1,5).map((p,k)=>{ const i=k+1, last=k===3&&rest>0;
    return el("button",{class:"tile","data-k":String(i),"aria-label":last?`Bütün fotoğraflar (${curPhotos.length})`:`Fotoğraf ${i+1}: ${p.author}`,
      onclick:()=>last?openLightbox(i):showPhoto(i)},el("img",{src:p.thumb,alt:"",decoding:"async"}),last?el("span",{class:"more",text:`+${rest+1} fotoğraf`}):null); }));
  // bütün fotoğraflar: duvar düzeni, her birinin altında sahibi ve lisansı
  photosNote.textContent=`${curPhotos.length} açık lisanslı fotoğraf · iNaturalist ve Wikimedia Commons katılımcılarından`;
  gallery.replaceChildren(...curPhotos.map((p,i)=>el("figure",{class:"mitem"},
    el("button",{type:"button","aria-label":`Fotoğraf ${i+1}, büyüt`,onclick:()=>openLightbox(i)},el("img",{src:p.thumb,alt:`${f.name} fotoğrafı ${i+1}`,loading:"lazy"})),
    el("figcaption",null,`${p.author} · ${p.license} · `,el("a",{href:p.page,target:"_blank",rel:"noopener noreferrer"},p.source)))));
  if(chose3d&&viewMode==="3d"){ preparePhoto(0); setMode("3d"); } else showPhoto(0);
}

/* --- tam ekran galeri: büyük fotoğraf, önceki/sonraki, ok tuşları, her fotoğrafta atıf --- */
const lightbox=document.getElementById("lightbox");
function openLightbox(start=0){
  if(!curPhotos.length) return;
  let i=Math.max(0,Math.min(start,curPhotos.length-1));
  const img=el("img",{alt:""}), cap=el("p",{class:"lb-cap"}), count=el("span",{class:"lb-count"});
  const grid=el("div",{class:"lb-grid",role:"group","aria-label":"Küçük resimler"});
  const go=k=>{
    i=(k+curPhotos.length)%curPhotos.length; const p=curPhotos[i]; lightbox.dataset.i=String(i);
    img.src=p.src; img.alt=`${current.name} fotoğrafı ${i+1}`;
    cap.replaceChildren("Fotoğraf: ",p.author,` · ${p.license} · `,el("a",{href:p.page,target:"_blank",rel:"noopener noreferrer"},p.source));
    count.textContent=`${i+1} / ${curPhotos.length}`;
    [...grid.children].forEach((b,j)=>b.setAttribute("aria-current",j===i?"true":"false"));
    grid.children[i]?.scrollIntoView({block:"nearest",inline:"nearest"});
  };
  curPhotos.forEach((p,j)=>grid.append(el("button",{type:"button","aria-label":`Fotoğraf ${j+1}`,onclick:()=>go(j)},el("img",{src:p.thumb,alt:"",loading:"lazy"}))));
  lightbox.replaceChildren(
    el("div",{class:"lb-top"},el("b",{text:current.name}),count,el("button",{class:"close","aria-label":"Kapat",onclick:()=>lightbox.close()},"×")),
    el("div",{class:"lb-main"},
      el("button",{class:"lb-nav prev","aria-label":"Önceki fotoğraf",onclick:()=>go(i-1)},"‹"),
      img,
      el("button",{class:"lb-nav next","aria-label":"Sonraki fotoğraf",onclick:()=>go(i+1)},"›")),
    cap,grid);
  lightbox.onkeydown=e=>{ if(e.key==="ArrowRight"){ e.preventDefault(); go(i+1); } else if(e.key==="ArrowLeft"){ e.preventDefault(); go(i-1); } };
  // dokunmatik: sağa/sola kaydır
  let sx=null; img.addEventListener("pointerdown",e=>{ sx=e.clientX; }); img.addEventListener("pointerup",e=>{ if(sx!=null&&Math.abs(e.clientX-sx)>40) go(i+(e.clientX<sx?1:-1)); sx=null; });
  lightbox.showModal(); go(i);
}
lightbox.addEventListener("close",()=>{ const k=+lightbox.dataset.i||0; if(curPhotos[k]&&viewMode==="photo") showPhoto(k); }); // galeride son bakılan fotoğraf sahnede kalsın
photoImg.addEventListener("click",()=>openLightbox(curPhoto));

/* --- yapay zekâya soru --- */
let aiBusy=false, aiLast=0;
function aiReady(){ return !aiBusy && Date.now()-aiLast>4000; }
function askBox(f){
  const out=el("div",{class:"answer","aria-live":"polite"});
  const inp=el("input",{type:"text",maxlength:"240",placeholder:`Örn. ${f.name.toLocaleLowerCase("tr")} yapraklarım neden sararıyor?`,"aria-label":"Bitkin hakkında soru"});
  const btn=el("button",{class:"btn",type:"submit",text:"Sor"});
  const form=el("form",{onsubmit:async e=>{
    e.preventDefault(); const q=clampStr(inp.value,240); if(q.length<3) return;
    if(!aiReady()){ out.textContent="Bir önceki yanıt bitsin; birkaç saniye sonra tekrar deneyin."; return; }
    aiBusy=true; btn.disabled=true; out.textContent="Düşünüyor…";
    try{
      const r=await aiCall({mode:"ask",question:q,plant:{name:f.name,latin:f.latin,light:f.care.light[1],water:f.care.water[1],soil:f.care.soil,temp:f.care.temp}});
      out.textContent=clampStr(r.text,2000)||"Yanıt boş geldi, soruyu farklı sormayı dene.";
    }catch(err){
      out.textContent = err?.code==="rate_limited" ? "Çok sık soruldu; bir dakika bekleyip tekrar deneyin." : "Yanıt alınamadı. Bir süre sonra tekrar deneyin.";
    }finally{ aiBusy=false; aiLast=Date.now(); btn.disabled=false; }
  }},inp,btn);
  return el("div",{class:"ask"},el("h3",{text:"Bitkine dair bir şey mi soracaksın?"}),form,out);
}

/* --- rehberde olmayan bitki: yapay zekâdan kart --- */
async function aiPlant(name){
  name=clampStr(name,40);
  if(!aiReady()){ toastSheet("Bir önceki istek sürüyor; birkaç saniye sonra tekrar deneyin."); return; }
  aiBusy=true; toastSheet(`“${name}” için bakım kartı hazırlanıyor…`);
  try{
    // önce /api/care (Vikipedi + Wikidata + GBIF + AI, 30 gün önbellekli); o olmazsa doğrudan /api/ai
    let r=null;
    if(/^[A-Za-zÇĞİÖŞÜçğıöşüâîû .'-]{2,40}$/.test(name)){
      const res=await fetch(`/api/care?name=${encodeURIComponent(name)}`).catch(()=>null);
      if(res?.status===429) throw {code:"rate_limited"};
      if(res?.ok) r=await res.json().catch(()=>null);
    }
    if(!r?.plant) r=await aiCall({mode:"plant",name});
    const f=validateAIPlant(r.plant);
    if(!f){ toastSheet(`“${name}” adında bir bitki bulunamadı. Yazımı kontrol edebilirsin.`); return; }
    showFlower(f,0,{scroll:true});
  }catch(err){
    if(err?.code==="rate_limited"){ toastSheet("Çok sık istendi; bir dakika bekleyin."); return; }
    // yapay zekâ kapalıysa: kaynaklardan ansiklopedi kartı (bakım bilgisi olmadan)
    const enc=await encyclopediaCard(name);
    if(enc) showFlower(enc,0,{scroll:true});
    else toastSheet(`“${name}” için bilgi bulunamadı. Yazımı kontrol edebilir ya da Latince adıyla deneyebilirsin.`);
  }
  finally{ aiBusy=false; aiLast=Date.now(); }
}
/* Vikipedi + Wikidata + GBIF'ten, yapay zekâ olmadan: ad, Latince ad, familya, özet; fotoğraf ve ek bilgi showFlower'da yüklenir */
async function encyclopediaCard(name){
  if(!/^[A-Za-zÇĞİÖŞÜçğıöşüâîû .'-]{2,40}$/.test(name)) return null;
  const d=await fetch(`/api/lookup?name=${encodeURIComponent(name)}`).then(r=>r.ok?r.json():null).catch(()=>null);
  if(!d?.found) return null;
  const latin=clampStr(d.latin,80); if(!/^[A-Z][a-z-]+( [a-z×-]+){0,3}$/.test(latin)) return null;
  const blurb=clampStr(d.blurb,600);
  return {id:"enc-"+norm(latin).replace(/ /g,"-"),enc:true,name:clampStr(d.name,40)||latin,latin,
    kind:d.family?`Familya: ${clampStr(d.family,60)}`:"Bitki",
    blurb:(blurb||"Bu bitki için kısa açıklama bulunamadı.")+(d.blurbLang==="en"?" (İngilizce Vikipedi'den)":""),
    aliases:[],colors:[{n:"Doğal",hex:"#7E9A62",m:"bu bitki için çiçek dili kaydı yok"}],
    care:{light:[2,"—"],water:[2,"—"],soil:"—",temp:"—",humidity:"—",feed:"—"},good:[],bad:[],toxic:"—",shape:{t:"daisy",center:"#E2C04A"},
    sources:(Array.isArray(d.sources)?d.sources:[]).map(s=>clampStr(s,30)).slice(0,4)};
}

function validateAIPlant(v){ // yapay zekâ çıktısı güvenilmez veri sayılır
  if(!v||typeof v!=="object"||v.found!==true) return null;
  const s=(x,m)=>clampStr(x,m)||"—", lvl=x=>Math.max(1,Math.min(3,Math.round(+x)||2));
  const arr=(a,m)=>Array.isArray(a)?a.slice(0,5).map(x=>clampStr(x,m)).filter(Boolean):[];
  const colors=(Array.isArray(v.colors)?v.colors:[]).slice(0,6).map(c=>({n:s(c?.n,20),hex:safeHex(c?.hex,"#E9C4D0"),m:s(c?.m,80)}));
  if(!colors.length) colors.push({n:"Yeşil",hex:"#7E9A62",m:"doğa"});
  const C=v.care||{};
  return {id:"ai-"+norm(v.name||"bitki").replace(/ /g,"-"),ai:true,sources:arr(v.sources,20).filter(x=>["Vikipedi (TR)","Wikidata","GBIF","Wikipedia (EN)"].includes(x)),name:s(v.name,40),latin:s(v.latin,60),kind:s(v.kind,40),blurb:s(v.blurb,300),aliases:[],colors,
    care:{light:[lvl(C.light?.[0]),s(C.light?.[1],120)],water:[lvl(C.water?.[0]),s(C.water?.[1],120)],soil:s(C.soil,120),temp:s(C.temp,60),humidity:s(C.humidity,60),feed:s(C.feed,120)},
    good:arr(v.good,140),bad:arr(v.bad,140),toxic:s(v.toxic,220),shape:{t:SHAPES.includes(v.shape)?v.shape:"daisy",center:safeHex(v.center,"#E2C04A")}};
}
function toastSheet(msg){ sheet.replaceChildren(el("p",{class:"meaning",text:msg})); }

/* --- fotoğraftan tanıma (yapay zekâ ile görsel tanıma, /api/identify) --- */
// Latince cins adı -> rehberdeki bitki
const GENUS={};
for(const f of FLOWERS){ const l=(LOOKUP[f.id]?.[0]||f.latin||"").split(/[ /(]/)[0].toLowerCase(); if(l) GENUS[l]=f.id; }
GENUS.saintpaulia=GENUS.streptocarpus; // eski adıyla "Saintpaulia" dönebilir
const idBtn=document.getElementById("idbtn"), idFile=document.getElementById("idfile");
idBtn.addEventListener("click",()=>idFile.click());
idFile.addEventListener("change",async()=>{
  const file=idFile.files[0]; idFile.value=""; if(!file) return;
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){ toastSheet("Yalnızca JPG, PNG ya da WEBP fotoğraf yükleyebilirsin."); return; }
  if(file.size>15*1024*1024){ toastSheet("Fotoğraf 15 MB’tan büyük; daha küçük bir fotoğraf seç."); return; }
  idBtn.disabled=true; toastSheet("Fotoğraf inceleniyor…");
  try{
    const blob=await reencode(file); // küçültür, EXIF/konum bilgisini siler
    if(blob.size>5*1024*1024) throw {code:"too_large"};
    const fd=new FormData(); fd.append("image",blob,"bitki."+(blob.type==="image/webp"?"webp":"jpg"));
    const r=await fetch("/api/identify",{method:"POST",body:fd}); const d=await r.json().catch(()=>({}));
    if(!r.ok) throw {code:d.error||"unavailable"};
    showIdResults(Array.isArray(d.results)?d.results:[]);
  }catch(err){
    toastSheet(err?.code==="not_configured"?"Fotoğraftan tanıma henüz açılmadı. Bitkinin adını arama kutusuna yazabilirsin."
      :err?.code==="rate_limited"?"Çok sık denendi; bir dakika bekleyip tekrar dene."
      :"Fotoğraf tanınamadı. Bitkinin çiçeği ya da yaprağı net görünen başka bir fotoğraf dene.");
  }finally{ idBtn.disabled=false; }
});
function showIdResults(results){
  const rows=results.map(x=>({score:Math.max(0,Math.min(1,+x.score||0)),latin:clampStr(x.latin,80),genus:clampStr(x.genus,60),common:Array.isArray(x.common)?x.common.slice(0,3).map(c=>clampStr(c,40)).filter(Boolean):[]})).filter(x=>x.latin);
  if(!rows.length){ toastSheet("Bu fotoğrafta tanıdık bir bitki bulunamadı. Çiçeği ya da yaprağı yakından çekmeyi dene."); return; }
  sheet.replaceChildren(
    el("h2",{text:"Bu bitki şunlardan biri olabilir"}),
    el("p",{class:"muted"},el("span",{class:"ai-badge",text:"Yapay zekâ tahmini — doğrulayın"})," Yüzde, ne kadar emin olduğunu gösterir."),
    el("ul",{class:"idlist"},...rows.map(x=>{
      const fid=GENUS[(x.genus||x.latin.split(" ")[0]).toLowerCase()], f=fid&&BY_ID[fid];
      return el("li",null,
        el("div",null,el("b",{text:x.common[0]||x.latin}),el("div",{class:"latin",text:x.latin})),
        el("span",{class:"pct",text:`%${Math.round(x.score*100)}`}),
        f?el("button",{class:"btn",type:"button",onclick:()=>showFlower(f,0,{scroll:true})},`${f.name} rehberini aç`)
         :el("button",{class:"btn ghost",type:"button",onclick:()=>aiPlant(/^[A-Za-z .-]{2,40}$/.test(x.latin)?x.latin:(x.common[0]||x.latin))},"Bakım kartı iste"));
    })));
}

/* --- arama kutusu (ortak bileşen) --- */
function combo(input,list,{source,render,choose,fallback}){
  let items=[], sel=-1;
  const close=()=>{ list.hidden=true; input.setAttribute("aria-expanded","false"); input.removeAttribute("aria-activedescendant"); sel=-1; };
  const paint=()=>{ [...list.children].forEach((li,i)=>li.setAttribute("aria-selected",String(i===sel))); if(sel>=0){ input.setAttribute("aria-activedescendant",list.children[sel].id); list.children[sel].scrollIntoView({block:"nearest"});} };
  const open=()=>{
    const q=input.value; items=source(q);
    if(!q.trim()){ close(); return; }
    if(!items.length && fallback) items=[fallback(q)];
    list.replaceChildren(...items.map((it,i)=>{ const li=el("li",{role:"option",id:list.id+"-"+i,onmousedown:e=>{e.preventDefault(); pick(i);}}); render(li,it,q); return li; }));
    list.hidden=!items.length; input.setAttribute("aria-expanded",String(!!items.length)); sel=items.length?0:-1; paint();
  };
  const pick=i=>{ const it=items[i]; if(!it) return; close(); choose(it,input); };
  input.addEventListener("input",open);
  input.addEventListener("focus",()=>{ if(input.value.trim()) open(); });
  input.addEventListener("blur",()=>setTimeout(close,120));
  input.addEventListener("keydown",e=>{
    if(e.key==="ArrowDown"){ e.preventDefault(); if(list.hidden) open(); else { sel=Math.min(items.length-1,sel+1); paint(); } }
    else if(e.key==="ArrowUp"){ e.preventDefault(); sel=Math.max(0,sel-1); paint(); }
    else if(e.key==="Enter"){ e.preventDefault(); if(list.hidden) open(); if(sel>=0) pick(sel); }
    else if(e.key==="Escape"){ close(); }
  });
}
function hl(text,q){ // eşleşen öneki <mark> ile vurgula (DOM düğümleriyle)
  const nt=norm(text), nq=norm(q).split(" ")[0]; const out=document.createDocumentFragment();
  // norm() uzunluğu korur mu? Türkçe harfler tek karakter kalır; boşluk/simge farkı olabilir — güvenli yaklaşım:
  const words=text.split(/(\s+)/); let done=false;
  for(const w of words){ const nw=norm(w); if(!done && nq && nw.startsWith(nq) && w.length>=nq.length){ out.append(el("mark",{text:w.slice(0,nq.length)}),w.slice(nq.length)); done=true; } else out.append(w); }
  return out;
}
function guideMatches(q){
  let hiddenToxic=0; // evcil hayvan dostu modunda gizlenen zehirli bitkiler
  const nq=norm(q), ids=gTrie.search(q);
  const colorHit=f=>f.colors.findIndex(c=>{ const nc=norm(c.n); return nq.split(" ").some(t=>t.length>1&&nc.startsWith(t)); });
  return ids.map(id=>BY_ID[id]).map(f=>{
    const nn=norm(f.name), ci=colorHit(f);
    const rank = nn.startsWith(nq)?0 : nn.split(" ").some(w=>nq.split(" ").some(t=>w.startsWith(t)))?1 : f.aliases.some(a=>norm(a).startsWith(nq))?2 : 3;
    return {f,ci,rank};
  }).sort((a,b)=>a.rank-b.rank||a.f.name.localeCompare(b.f.name,"tr")).filter(x=>!petMode||isPetSafe(x.f)||(hiddenToxic++,false)).slice(0,8).concat(hiddenToxic?[{pethidden:hiddenToxic}]:[]);
}
combo(document.getElementById("q"),document.getElementById("sugg"),{
  source:guideMatches,
  render:(li,it,q)=>{
    if(it.pethidden){ li.append(svg(ICON.paw),el("span",{class:"muted",text:`${it.pethidden} bitki evcil hayvanlar için zehirli olduğu için gizlendi · göstermek için tıkla`})); return; }
    if(it.ai){ li.append(el("span",{class:"dot",style:"background:var(--pollen)"}),el("span",{class:"ai",text:`“${clampStr(q,40)}” rehberde yok — yapay zekâdan bakım kartı iste`})); return; }
    const c=it.f.colors[it.ci>=0?it.ci:0];
    li.append(el("span",{class:"dot",style:`background:${safeHex(c.hex)}`}),el("span",null,hl(it.f.name,q)),el("small",{text:it.ci>=0?`${c.n.toLocaleLowerCase("tr")} · ${c.m}`:it.f.latin}));
  },
  choose:(it,input)=>{
    if(it.pethidden){ setPetMode(false); input.dispatchEvent(new Event("input")); input.focus(); return; }
    if(it.ai){ aiPlant(input.value); return; }
    input.value=it.f.name; showFlower(it.f,it.ci>=0?it.ci:0,{scroll:true});
  },
  fallback:q=>({ai:true,q})
});

/* =========================================================
   7. RENKLERİN DİLİ
   ========================================================= */
const COLOR_FAMILIES=[["Beyaz","#F6F3EA"],["Kırmızı","#B8263C"],["Pembe","#EE9DB5"],["Sarı","#F4CF2E"],["Turuncu","#EE7F3B"],["Mor","#7D4FA6"],["Mavi","#5B78C9"]];
let colorFilter="";
function familyOf(n){ const x=norm(n); if(["bordo","kirmizi"].includes(x)) return "Kırmızı"; if(["lila","mor"].includes(x)) return "Mor"; if(["mercan","turuncu"].includes(x)) return "Turuncu"; if(["krem","beyaz"].includes(x)) return "Beyaz"; return COLOR_FAMILIES.find(([c])=>norm(c)===x)?.[0]||"Diğer"; }
function renderColors(){
  const bar=document.getElementById("colorbar");
  bar.replaceChildren(el("button",{class:"chip","aria-pressed":String(!colorFilter),onclick:()=>{colorFilter="";renderColors();}},"Hepsi"),
    ...COLOR_FAMILIES.map(([n,h])=>el("button",{class:"chip","aria-pressed":String(colorFilter===n),onclick:()=>{colorFilter=n;renderColors();}},el("i",{style:`background:${h}`}),n)));
  const rows=[];
  FLOWERS.forEach(f=>{ if(petMode&&!isPetSafe(f)) return; f.colors.forEach((c,i)=>{ if(!colorFilter||familyOf(c.n)===colorFilter) rows.push({f,c,i}); }); });
  rows.sort((a,b)=>a.c.n.localeCompare(b.c.n,"tr")||a.f.name.localeCompare(b.f.name,"tr"));
  document.getElementById("lex").replaceChildren(...rows.map(({f,c,i})=>el("button",{class:"entry",onclick:()=>{ location.hash="rehber"; showFlower(f,i,{scroll:true}); }},
    el("span",{class:"c",style:`background:${safeHex(c.hex)}`}),
    el("span",null,el("span",{class:"nm",text:`${c.n} ${f.name.toLocaleLowerCase("tr")}`}),el("br"),el("span",{class:"m",text:c.m})))));
}


let stillStage=null; const STILLS=new Map(); let thumbsWaiting=false;
function flowerThumb(species,color){
  const f=BY_ID[species];
  if(f&&CAN_GL&&!HAS_GL){
    // 3B kütüphanesi henüz yok: yükle, gelince görünen listeleri yeniden çiz
    if(!thumbsWaiting){ thumbsWaiting=true; loadThree().then(ok=>{ thumbsWaiting=false; if(!ok) return;
      if(document.getElementById("v-pazar").classList.contains("on")) renderMarket();
      if(document.getElementById("v-panel").classList.contains("on")) renderPanel(); }); }
    return el("span",{class:"nophoto",text:"3B önizleme hazırlanıyor…"});
  }
  if(f&&HAS_GL){
    const c=(f.colors.find(x=>norm(x.n)===norm(color))||f.colors[0]), key=f.id+c.hex;
    if(!STILLS.has(key)){ try{ stillStage=stillStage||new FlowerStage(null,{still:true}); STILLS.set(key,stillStage.still(f,c.hex)); }catch(e){ STILLS.set(key,""); } }
    const url=STILLS.get(key);
    if(url) return el("span",{class:"still"},el("img",{src:url,alt:""}),el("span",{class:"tag",text:"3B önizleme"}));
  }
  return el("span",{class:"nophoto",text:"Fotoğraf eklenmemiş"});
}

/* =========================================================
   8. PAZAR (çiçekçilerin ürünleri — Supabase)
   ========================================================= */
let PRODUCTS=[], mTrie=new Trie(), mQuery="", marketState="loading";
const UUID_RE=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
function cleanProduct(x){ // veritabanından gelen veri de güvenilmez sayılır
  if(!x||!UUID_RE.test(x.id||"")||!x.shop||!UUID_RE.test(x.shop.id||"")) return null;
  const name=clampStr(x.name,60), price=Number(x.price); if(!name||!isFinite(price)) return null;
  return {id:x.id,name,price,cat:CATS.includes(x.cat)?x.cat:"Diğer",species:BY_ID[x.species]?x.species:"",color:clampStr(x.color,20),
    stock:Math.max(0,Math.floor(+x.stock||0)),desc:clampStr(x.description,600),photos:(Array.isArray(x.photos)?x.photos:[]).filter(p=>PHOTO_RE.test(p)).slice(0,4),
    created:Date.parse(x.created_at)||0, shop:cleanShop(x.shop)};
}
/* çiçekçi bilgisi: adres, çalışma saatleri (pazartesiden pazara 7 öğe, "09:00-19:00" ya da kapalı için "") ve konum */
const SHOP_COLS="id,name,city,phone,about,address,hours,lat,lon";
const HOUR_RE=/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/;
const DAYS=["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"];
function cleanShop(s){
  const phone=clampStr(s.phone,20), lat=Number(s.lat), lon=Number(s.lon);
  const hours=Array.isArray(s.hours)&&s.hours.length===7&&s.hours.every(h=>h===""||HOUR_RE.test(h))?[...s.hours]:[];
  const geo=s.lat!=null&&s.lon!=null&&lat>=35&&lat<=43&&lon>=25&&lon<=45;
  return {id:s.id,name:clampStr(s.name,60)||"Çiçekçi",city:clampStr(s.city,30),phone:/^[+0-9 ()-]{7,20}$/.test(phone)?phone:"",about:clampStr(s.about,300),
    address:clampStr(s.address,200),hours,lat:geo?lat:null,lon:geo?lon:null};
}
/* İstanbul saatine göre şu an açık mı? (gece yarısını aşan saatler de: "18:00-02:00") */
function openNow(hours,now=new Date()){
  if(hours.length!==7) return null;
  const parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Istanbul",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).map(p=>[p.type,p.value]));
  const d=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(parts.weekday), m=(+parts.hour)*60+(+parts.minute);
  const span=h=>{ if(!h) return null; const [a,b]=h.split("-").map(t=>{ const [x,y]=t.split(":"); return +x*60+ +y; }); return [a,b]; };
  const today=span(hours[d]), prev=span(hours[(d+6)%7]);
  if(today&&(today[0]<today[1]?m>=today[0]&&m<today[1]:m>=today[0])) return {open:true,until:hours[d].slice(6)};
  if(prev&&prev[0]>=prev[1]&&m<prev[1]) return {open:true,until:hours[(d+6)%7].slice(6)};
  for(let k=0;k<7;k++){ const i=(d+k)%7, s=span(hours[i]); if(s&&(k>0||s[0]>m)) return {open:false,next:(k===0?"bugün ":k===1?"yarın ":DAYS[i]+" ")+hours[i].slice(0,5)}; }
  return {open:false,next:""};
}
function shopDetails(s){ // saatler, adres, harita; dış metinler yalnızca textContent ile
  const st=openNow(s.hours), bits=[];
  if(st) bits.push(el("p",{class:"openbadge "+(st.open?"on":"off"),text:st.open?`Şu an açık · kapanış ${st.until}`:`Şu an kapalı${st.next?" · açılış "+st.next:""}`}));
  if(s.hours.length===7){
    const today=(new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Istanbul"})).getDay()+6)%7;
    bits.push(el("details",{class:"hours"},el("summary",{text:"Çalışma saatleri"}),
      el("dl",null,...DAYS.flatMap((d,i)=>[el("dt",{class:i===today?"today":"",text:d}),el("dd",{class:i===today?"today":"",text:s.hours[i]?s.hours[i].replace("-"," – "):"Kapalı"})]))));
  }
  if(s.address) bits.push(el("p",{class:"addr",text:s.address+(s.city&&!norm(s.address).includes(norm(s.city))?", "+s.city:"")}));
  if(s.lat!=null){
    const d=0.004, bbox=[s.lon-d,s.lat-d*0.75,s.lon+d,s.lat+d*0.75].map(v=>v.toFixed(5)).join(",");
    bits.push(el("div",{class:"map"},el("iframe",{title:`${s.name} haritada`,loading:"lazy",referrerpolicy:"no-referrer",sandbox:"allow-scripts allow-same-origin",
      src:`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${s.lat.toFixed(6)},${s.lon.toFixed(6)}`})),
      el("p",{class:"muted small"},el("a",{href:`https://www.openstreetmap.org/directions?to=${s.lat.toFixed(6)},${s.lon.toFixed(6)}`,target:"_blank",rel:"noopener noreferrer"},"Yol tarifi al")," · Harita: © OpenStreetMap katkıcıları"));
  }
  return bits.length?el("div",{class:"shopinfo"},...bits):null;
}
const photoURL=p=>PHOTO_BASE+p.split("/").map(encodeURIComponent).join("/");
async function loadMarket(){
  if(!sb){ marketState="error"; renderMarket(); return; }
  const {data,error}=await sb.from("products").select("id,name,cat,species,color,price,stock,description,photos,created_at,shop:shops("+SHOP_COLS+")").order("created_at",{ascending:false}).limit(500);
  if(error){ marketState="error"; renderMarket(); return; }
  PRODUCTS=(data||[]).map(cleanProduct).filter(Boolean); marketState="ok"; checkFavStock();
  mTrie=new Trie();
  for(const p of PRODUCTS){ const f=BY_ID[p.species]; [p.name,p.cat,p.color,p.shop.name,p.shop.city,f?.name,...(f?.aliases||[]),p.color+" "+(f?.name||"")].forEach(t=>t&&mTrie.insert(t,p.id)); }
  const cities=[...new Set(PRODUCTS.map(p=>p.shop.city).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"tr"));
  const fc=document.getElementById("fcity"), keep=fc.value;
  fc.replaceChildren(el("option",{value:""},"Tüm şehirler"),...cities.map(c=>el("option",{value:c},c))); fc.value=cities.includes(keep)?keep:"";
  renderMarket();
}
/* --- favoriler: yalnızca bu tarayıcıda; ürün kimliği -> son görülen stok (yeniden stoğa girince haber vermek için) --- */
const FAV_KEY="sera.favs";
let favs=(()=>{ try{ const o=JSON.parse(localStorage.getItem(FAV_KEY)||"{}"); const r={};
  if(o&&typeof o==="object") for(const [k,v] of Object.entries(o)) if(UUID_RE.test(k)) r[k]={stock:Math.max(0,Math.floor(+v?.stock||0))};
  return r; }catch(e){ return {}; } })();
const isFav=id=>Object.prototype.hasOwnProperty.call(favs,id);
function saveFavs(){ try{ localStorage.setItem(FAV_KEY,JSON.stringify(favs)); }catch(e){} paintFavCount(); }
function paintFavCount(){ const n=Object.keys(favs).length, c=document.getElementById("favcount"); if(c) c.textContent=n?`(${n})`:""; }
function toggleFav(p){
  if(isFav(p.id)) delete favs[p.id]; else favs[p.id]={stock:p.stock};
  saveFavs();
  document.querySelectorAll(`.favbtn[data-id="${p.id}"]`).forEach(b=>paintFavBtn(b,p));
  if(document.getElementById("ffav").checked) renderMarket();
}
function paintFavBtn(b,p){ const on=isFav(p.id); b.setAttribute("aria-pressed",String(on)); b.setAttribute("aria-label",on?`${p.name} favorilerden çıkar`:`${p.name} favorilere ekle`); b.title=on?"Favorilerden çıkar":"Favorilere ekle"; }
function favBtn(p,cls="favbtn"){
  const b=el("button",{type:"button",class:cls,"data-id":p.id,onclick:e=>{ e.stopPropagation(); toggleFav(p); }},
    svg(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.6 3.3 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`));
  paintFavBtn(b,p); return b;
}
// vitrin yüklenince: tükenmişken favorilenen ürün yeniden stoktaysa bildir; silinen ürünleri listeden at
function checkFavStock(){
  const byId=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
  const back=PRODUCTS.filter(p=>isFav(p.id)&&favs[p.id].stock===0&&p.stock>0);
  for(const id of Object.keys(favs)){ if(byId[id]) favs[id].stock=byId[id].stock; else delete favs[id]; }
  saveFavs();
  const box=document.getElementById("favnote");
  if(!back.length){ box.replaceChildren(); return; }
  box.replaceChildren(el("div",{class:"favnote"},
    el("p",null,el("strong",{text:back.length===1?"Favorindeki ürün yeniden stokta: ":`Favorilerindeki ${back.length} ürün yeniden stokta: `}),
      ...back.slice(0,5).flatMap((p,i)=>[i?", ":"",el("button",{type:"button",class:"linkbtn",onclick:()=>openProduct(p)},`${p.name} (${p.shop.name})`)])),
    el("button",{type:"button",class:"close","aria-label":"Bildirimi kapat",onclick:()=>box.replaceChildren()},"×")));
}
let shopFilter=null, shopInfo=null; // /dukkan/:id sayfasındayken o çiçekçinin kimliği
function filteredProducts(){
  let list=PRODUCTS;
  if(shopFilter) list=list.filter(p=>p.shop.id===shopFilter);
  if(mQuery.trim()){ const ids=new Set(mTrie.search(mQuery)); list=list.filter(p=>ids.has(p.id)); }
  const cat=document.getElementById("fcat").value, city=document.getElementById("fcity").value, sort=document.getElementById("fsort").value;
  if(cat) list=list.filter(p=>p.cat===cat); if(city) list=list.filter(p=>p.shop.city===city);
  if(document.getElementById("fstock").checked) list=list.filter(p=>p.stock>0);
  if(document.getElementById("ffav").checked) list=list.filter(p=>isFav(p.id));
  if(petMode) list=list.filter(p=>isPetSafe(BY_ID[p.species])); // türü bilinmeyen ürünler de gizlenir
  const by=sort==="cheap"?(a,b)=>a.price-b.price:sort==="dear"?(a,b)=>b.price-a.price:(a,b)=>b.created-a.created;
  // tükenenler her zaman sona
  return [...list].sort((a,b)=>(a.stock>0?0:1)-(b.stock>0?0:1)||by(a,b));
}
// WhatsApp: hazır mesajla açılır (metin URL'de kodlanır; kişisel veri içermez)
const waLink=(phone,msg="")=>{ const d=String(phone||"").replace(/\D/g,""); return d.length>=10?`https://wa.me/${d}${msg?"?text="+encodeURIComponent(msg):""}`:null; };
const waProductMsg=p=>`Merhaba, Sera Defteri’nde gördüğüm “${p.name}” (${fmtTL(p.price)}) için yazıyorum. Hâlâ mevcut mu?\n${location.origin}/dukkan/${p.shop.id}`;
const waShopMsg=s=>`Merhaba ${s.name}, sizi Sera Defteri’nde gördüm. Bir sorum olacaktı:`;
/* çiçekçi sayfası başlığı */
function renderShopHead(){
  const box=document.getElementById("shophead");
  if(!shopFilter){ box.replaceChildren(); document.getElementById("h-pazar").hidden=false; return; }
  document.getElementById("h-pazar").hidden=true;
  const s=shopInfo||PRODUCTS.find(p=>p.shop.id===shopFilter)?.shop;
  if(!s){ box.replaceChildren(el("p",{class:"muted",text:"Çiçekçi yükleniyor…"})); return; }
  document.title=`${s.name}${s.city?", "+s.city:""} — ${SITE_TITLE}`;
  const wa=waLink(s.phone,waShopMsg(s));
  box.replaceChildren(el("div",{class:"shophead"},
    el("a",{href:"/#pazar",class:"linkbtn small",onclick:e=>{ e.preventDefault(); history.pushState(null,"","/#pazar"); route(); }},"Tüm çiçekçiler"),
    el("h1",{class:"big flush",text:s.name}),
    el("p",{class:"muted",text:[s.city,s.phone].filter(Boolean).join(" · ")}),
    s.about?el("p",{class:"about",text:s.about}):null,
    s.hours?shopDetails(s):null,
    el("div",{class:"row"},
      wa?el("a",{class:"btn",href:wa,target:"_blank",rel:"noopener noreferrer",onclick:()=>{ const p=PRODUCTS.find(x=>x.shop.id===s.id); if(p) bumpStat(p.id,"wa"); }},"WhatsApp’tan yaz"):null,
      el("button",{class:"btn ghost",type:"button",onclick:async e=>{
        const url=location.origin+`/dukkan/${s.id}`;
        try{ if(navigator.share) await navigator.share({title:s.name,url}); else { await navigator.clipboard.writeText(url); e.target.textContent="Bağlantı kopyalandı"; } }catch(_){}
      }},"Dükkânı paylaş"))));
}
async function openShop(id,{push=true}={}){
  if(!UUID_RE.test(id||"")) return;
  if(push) history.pushState(null,"",`/dukkan/${id}`);
  route();
}
/* --- yakınımdaki çiçekçiler: konumu olan dükkânlar haritada ve mesafeye göre listede ---
   Ziyaretçinin konumu yalnızca bu tarayıcıda mesafe hesabı için kullanılır; hiçbir yere gönderilmez, saklanmaz. */
const LEAFLET_JS="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js", LEAFLET_JS_SRI="sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH";
const LEAFLET_CSS="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css", LEAFLET_CSS_SRI="sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H";
let leafletP=null, nearShops=null, nearMe=null, nearMap=null, nearLayer=null, nearOpenOnly=false;
function loadLeaflet(){
  return leafletP??=new Promise(res=>{
    if(window.L){ res(true); return; }
    const css=el("link",{rel:"stylesheet",href:LEAFLET_CSS,integrity:LEAFLET_CSS_SRI,crossorigin:"anonymous"});
    const s=document.createElement("script"); s.src=LEAFLET_JS; s.integrity=LEAFLET_JS_SRI; s.crossOrigin="anonymous";
    s.onload=()=>res(!!window.L); s.onerror=()=>{ leafletP=null; res(false); };
    document.head.append(css,s);
  });
}
const kmBetween=(a,b)=>{ const R=6371, r=x=>x*Math.PI/180, dLa=r(b.lat-a.lat), dLo=r(b.lon-a.lon);
  const h=Math.sin(dLa/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };
const fmtKm=k=>k<1?`${Math.round(k*1000/50)*50} m`:`${k<10?k.toFixed(1).replace(".",","):Math.round(k)} km`;
async function loadNearShops(){
  if(nearShops||!sb) return;
  const {data,error}=await sb.from("shops").select(SHOP_COLS).not("lat","is",null).limit(500);
  nearShops=error?[]:(data||[]).filter(s=>UUID_RE.test(s.id||"")).map(cleanShop).filter(s=>s.lat!=null);
}
function nearbyList(){
  let list=(nearShops||[]).map(s=>({s,st:openNow(s.hours),km:nearMe?kmBetween(nearMe,s):null,n:PRODUCTS.filter(p=>p.shop.id===s.id&&p.stock>0).length}));
  if(nearOpenOnly) list=list.filter(x=>x.st?.open);
  return list.sort((a,b)=>a.km!=null?a.km-b.km:((b.st?.open?1:0)-(a.st?.open?1:0))||a.s.name.localeCompare(b.s.name,"tr"));
}
function renderNearby(){
  const box=document.getElementById("nearby");
  if(box.hidden) return;
  const head=el("div",{class:"nearby-head"},el("h2",{id:"h-nearby",text:"Yakınımdaki çiçekçiler"}),
    el("div",{class:"row"},
      el("button",{class:"btn small",type:"button",onclick:locateMe},nearMe?"Konumumu yenile":"Konumumu kullan"),
      el("label",{class:"chip check"},el("input",{type:"checkbox",checked:nearOpenOnly,onchange:e=>{ nearOpenOnly=e.target.checked; renderNearby(); }})," Yalnızca şu an açık olanlar")));
  const note=el("p",{class:"muted small",id:"nearnote","aria-live":"polite",text:nearMe?"Çiçekçiler sana olan uzaklığa göre sıralandı. Konumun yalnızca bu tarayıcıda kullanılır, hiçbir yere gönderilmez.":"Konumunu paylaşırsan en yakın çiçekçiler üstte çıkar. Konumun yalnızca bu tarayıcıda kullanılır, hiçbir yere gönderilmez."});
  if(nearShops===null){ box.replaceChildren(head,el("p",{class:"muted",text:"Çiçekçiler yükleniyor…"})); return; }
  const list=nearbyList();
  const mapBox=el("div",{class:"nearmap",role:"region","aria-label":"Çiçekçiler haritası"});
  const items=list.length?el("ol",{class:"nearlist"},...list.map(({s,st,km,n})=>{
    const wa=waLink(s.phone,waShopMsg(s));
    return el("li",null,
      el("div",{class:"nm"},el("a",{href:`/dukkan/${s.id}`,onclick:e=>{ e.preventDefault(); openShop(s.id); }},s.name),km!=null?el("span",{class:"km",text:fmtKm(km)}):null),
      el("div",{class:"muted small",text:[s.address||s.city,n?`${n} ürün vitrinde`:""].filter(Boolean).join(" · ")}),
      st?el("span",{class:"openbadge "+(st.open?"on":"off"),text:st.open?`Açık · kapanış ${st.until}`:`Kapalı${st.next?" · açılış "+st.next:""}`}):null,
      el("div",{class:"row"},
        el("a",{class:"linkbtn",href:`https://www.openstreetmap.org/directions?${nearMe?`from=${nearMe.lat.toFixed(5)},${nearMe.lon.toFixed(5)}&`:""}to=${s.lat.toFixed(6)},${s.lon.toFixed(6)}`,target:"_blank",rel:"noopener noreferrer"},"Yol tarifi"),
        wa?el("a",{class:"linkbtn",href:wa,target:"_blank",rel:"noopener noreferrer"},"WhatsApp"):null));
  })):el("div",{class:"empty"},el("h3",{text:nearOpenOnly?"Şu an açık çiçekçi yok":"Haritada henüz çiçekçi yok"}),el("p",{text:nearOpenOnly?"Filtreyi kaldırıp yarın açılacakları görebilirsin.":"Çiçekçiler panelden adreslerini ekledikçe burada görünecek."}));
  box.replaceChildren(head,note,el("div",{class:"nearby-body"},mapBox,items));
  drawNearMap(mapBox,list);
}
async function drawNearMap(mapBox,list){
  if(!list.length&&!nearMe){ mapBox.hidden=true; return; }
  if(!await loadLeaflet()){ mapBox.replaceChildren(el("p",{class:"muted",text:"Harita yüklenemedi; liste aşağıda."})); return; }
  if(!mapBox.isConnected) return;
  if(nearMap){ nearMap.remove(); nearMap=null; }
  nearMap=L.map(mapBox,{scrollWheelZoom:false,attributionControl:true});
  // OSM karo kullanım kuralı geçerli bir Referer ister; sayfanın genel no-referrer ayarı yalnızca karolar için gevşetilir
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,referrerPolicy:"strict-origin-when-cross-origin",
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'}).addTo(nearMap);
  nearLayer=L.featureGroup().addTo(nearMap);
  for(const {s,st,km} of list){
    const pop=el("div",{class:"nearpop"},el("strong",{text:s.name}),el("div",{text:[km!=null?fmtKm(km):"",st?(st.open?"Şu an açık":"Şu an kapalı"):""].filter(Boolean).join(" · ")}),
      el("a",{href:`/dukkan/${s.id}`,onclick:e=>{ e.preventDefault(); openShop(s.id); }},"Dükkânı gör"));
    L.circleMarker([s.lat,s.lon],{radius:9,weight:2,color:"#1D3A2A",fillColor:st?.open?"#6E9A5B":st?"#C9CFC9":"#D46F8C",fillOpacity:.95}).bindPopup(pop).addTo(nearLayer); // içerik DOM düğümü: innerHTML yok
  }
  if(nearMe) L.circleMarker([nearMe.lat,nearMe.lon],{radius:7,weight:3,color:"#fff",fillColor:"#2F6FD6",fillOpacity:1}).bindTooltip("Sen buradasın").addTo(nearLayer);
  const b=nearLayer.getBounds();
  if(nearMe&&list.length){ // kendi konumun + 25 km içindeki en yakın 5 çiçekçi (hiçbiri yoksa en yakını)
    const close=list.filter(x=>x.km<=25).slice(0,5);
    nearMap.fitBounds(L.latLngBounds([[nearMe.lat,nearMe.lon],...(close.length?close:list.slice(0,1)).map(x=>[x.s.lat,x.s.lon])]),{padding:[30,30],maxZoom:15});
  } else if(b.isValid()) nearMap.fitBounds(b,{padding:[30,30],maxZoom:14}); else nearMap.setView([39,35],5);
}
function locateMe(){
  const note=document.getElementById("nearnote");
  if(!navigator.geolocation){ note.textContent="Tarayıcın konum paylaşmayı desteklemiyor."; return; }
  note.textContent="Konum alınıyor…";
  navigator.geolocation.getCurrentPosition(p=>{
    nearMe={lat:p.coords.latitude,lon:p.coords.longitude}; renderNearby();
  },err=>{
    note.textContent=err.code===1?"Konum izni verilmedi. Liste açık olanlara ve ada göre sıralı.":"Konum alınamadı, biraz sonra tekrar dene.";
  },{enableHighAccuracy:false,timeout:10000,maximumAge:300000});
}
document.getElementById("nearbybtn").addEventListener("click",async e=>{
  const box=document.getElementById("nearby"), open=box.hidden;
  box.hidden=!open; e.currentTarget.setAttribute("aria-expanded",String(open)); e.currentTarget.setAttribute("aria-pressed",String(open));
  if(!open){ if(nearMap){ nearMap.remove(); nearMap=null; } return; }
  renderNearby(); await loadNearShops(); renderNearby();
});

function renderMarket(){
  const grid=document.getElementById("mgrid"), status=document.getElementById("mstatus");
  renderShopHead();
  if(marketState==="loading"){ status.textContent="Vitrin yükleniyor…"; return; }
  if(marketState==="error"){ status.textContent=""; grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Vitrin şu an yüklenemedi"}),el("p",{text:"Bağlantını kontrol edip sayfayı yenile."}))); return; }
  const list=filteredProducts();
  status.textContent = PRODUCTS.length ? `${list.length} ürün` : "";
  if(shopFilter&&!list.length&&!mQuery.trim()){ grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Bu çiçekçinin vitrinde ürünü yok"}),el("p",{text:"Daha sonra tekrar bak ya da diğer çiçekçilere göz at."}))); return; }
  if(!PRODUCTS.length){ grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Vitrin henüz boş"}),el("p",{text:"İlk ürünü sen ekle: Çiçekçi paneline geç, hesabını aç, dükkânını tanıt ve elindeki çiçekleri listele."}),el("a",{class:"btn",href:"#panel",style:"display:inline-block;text-decoration:none"},"Çiçekçi paneline geç"))); return; }
  if(!list.length&&document.getElementById("ffav").checked&&!Object.keys(favs).length){ grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Henüz favorin yok"}),el("p",{text:"Beğendiğin ürünün köşesindeki kalbe dokun; burada toplansın. Favoriler yalnızca bu tarayıcıda saklanır."}))); return; }
  if(!list.length){ grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Bu aramaya uyan ürün yok"}),el("p",{text:"Başka bir renk ya da şehir dene, veya filtreleri temizle."}))); return; }
  grid.replaceChildren(...list.map(p=>el("div",{class:"stakewrap"},favBtn(p),el("button",{class:"stake"+(p.stock>0?"":" out"),onclick:()=>openProduct(p),"aria-label":`${p.name}, ${p.shop.name}, ${fmtTL(p.price)}${p.stock>0?"":", tükendi"}`},
    el("div",{class:"ph"},p.photos[0]?el("img",{src:photoURL(p.photos[0]),alt:"",loading:"lazy"}):flowerThumb(p.species,p.color),p.stock>0?null:el("span",{class:"soldout",text:"Tükendi"})),
    el("div",{class:"body"},el("div",{class:"nm",text:p.name}),el("div",{class:"shop",text:[p.shop.name,p.shop.city].filter(Boolean).join(", ")}),el("div",{class:"price",text:fmtTL(p.price)}))))));
}
combo(document.getElementById("mq"),document.getElementById("msugg"),{
  source:q=>{ const ids=new Set(mTrie.search(q)); return PRODUCTS.filter(p=>ids.has(p.id)).slice(0,8); },
  render:(li,p,q)=>{ const f=BY_ID[p.species]; const c=f?.colors.find(x=>norm(x.n)===norm(p.color))||f?.colors[0]; li.append(el("span",{class:"dot",style:`background:${safeHex(c?.hex,"#9BB58A")}`}),el("span",null,hl(p.name,q)),el("small",{text:`${p.shop.name} · ${fmtTL(p.price)}`})); },
  choose:(p,input)=>{ input.value=p.name; mQuery=p.name; renderMarket(); openProduct(p); }
});
document.getElementById("mq").addEventListener("input",e=>{ mQuery=e.target.value; renderMarket(); });
["fcat","fcity","fsort","fstock","ffav"].forEach(id=>document.getElementById(id).addEventListener("change",renderMarket));
document.getElementById("fcat").append(...CATS.map(c=>el("option",{value:c},c)));
document.getElementById("fcat").addEventListener("change",paintCats);

/* --- kategori şeridi: Openverse görselleri (yalnızca süs; atıf zorunlu) --- */
let catsBuilt=false;
function paintCats(){ const v=document.getElementById("fcat").value; document.querySelectorAll("#mcats .cat").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cat===v))); }
async function buildCats(){
  if(catsBuilt) return; catsBuilt=true;
  const box=document.getElementById("mcats"), credits=document.getElementById("mcredits");
  const tiles=CATS.map(c=>{ const ph=el("span",{class:"ph"}); const b=el("button",{class:"cat",type:"button","data-cat":c,"aria-pressed":"false",onclick:()=>{ const s=document.getElementById("fcat"); s.value=s.value===c?"":c; paintCats(); renderMarket(); }},ph,el("span",{class:"nm",text:c})); return {c,b,ph}; });
  box.replaceChildren(...tiles.map(t=>t.b)); paintCats();
  const got=await Promise.all(tiles.map(t=>fetch(`/api/stock?cat=${encodeURIComponent(t.c)}`).then(r=>r.ok?r.json():{photos:[]}).catch(()=>({photos:[]}))));
  const used=[];
  got.forEach((d,i)=>{
    const p=(Array.isArray(d.photos)?d.photos:[]).find(x=>/^https:\/\/api\.openverse\.org\//.test(x?.src||"")&&/^https:\/\//.test(x?.page||""));
    if(!p) return;
    tiles[i].ph.append(el("img",{src:p.src,alt:"",loading:"lazy"}));
    used.push({author:clampStr(p.author,60)||"Bilinmiyor",license:clampStr(p.license,20),page:p.page});
  });
  if(used.length) credits.replaceChildren("Kategori görselleri: ",...used.flatMap((u,i)=>[i?", ":"",el("a",{href:u.page,target:"_blank",rel:"noopener noreferrer"},u.author),u.license?` (${u.license})`:""])," · ",el("a",{href:"https://openverse.org",target:"_blank",rel:"noopener noreferrer"},"Openverse"));
}

/* --- ürün detayı (fotoğraflar + 3B) --- */
const pmodal=document.getElementById("pmodal"); let mStage=null; const big=el("div",{class:"big"});
function openProduct(p){
  const f=BY_ID[p.species];
  const thumbs=el("div",{class:"thumbs",role:"group","aria-label":"Görseller"});
  const views=[]; p.photos.forEach(id=>views.push({t:"img",id})); if(f&&CAN_GL) views.push({t:"3d"});
  if(!views.length) views.push({t:"svg"});
  let cur=0;
  const show=i=>{
    cur=i;
    [...thumbs.children].forEach((b,k)=>b.setAttribute("aria-pressed",String(k===i)));
    const v=views[i]; big.querySelectorAll(":scope > img, :scope > span").forEach(n=>n.remove());
    if(mStage){ mStage.renderer.domElement.style.display = v.t==="3d"?"block":"none"; mStage.paused = v.t!=="3d"; if(!mStage.paused) mStage.loop(); }
    if(v.t==="img") big.append(el("img",{src:photoURL(v.id),alt:`${p.name} fotoğrafı`}));
    if(v.t==="svg"){ const s=flowerThumb(p.species,p.color); s.style.cssText="position:absolute;inset:0;display:grid;place-items:center"; big.append(s); }
  };
  views.forEach((v,i)=>thumbs.append(el("button",{"aria-pressed":"false","aria-label":v.t==="3d"?"3B görünüm":`Fotoğraf ${i+1}`,onclick:()=>show(i)},v.t==="img"?el("img",{src:photoURL(v.id),alt:""}):v.t==="3d"?"3B":flowerThumb(p.species,p.color))));
  const wa=waLink(p.shop.phone,waProductMsg(p));
  bumpStat(p.id,"view");
  pmodal.replaceChildren(
    el("button",{class:"close","aria-label":"Kapat",onclick:()=>pmodal.close()},"×"),
    el("div",{class:"modal-in"},
      el("div",{class:"modal-media"},big,thumbs),
      el("div",{class:"modal-info"},
        el("div",{class:"muted",text:p.cat}),
        el("div",{class:"titlerow"},el("h2",{id:"pm-title",text:p.name}),favBtn(p,"favbtn inline")),
        el("div",{class:"price",text:fmtTL(p.price)}),
        p.desc?el("p",{text:p.desc}):null,
        el("dl",null,
          el("dt",{text:"Çiçekçi"}),el("dd",null,el("a",{href:`/dukkan/${p.shop.id}`,onclick:e=>{ e.preventDefault(); pmodal.close(); openShop(p.shop.id); }},p.shop.name)),
          p.shop.city?[el("dt",{text:"Şehir"}),el("dd",{text:p.shop.city})]:null,
          p.color?[el("dt",{text:"Renk"}),el("dd",{text:p.color})]:null,
          el("dt",{text:"Stok"}),el("dd",{text:p.stock>0?`${p.stock} adet`:"Tükendi"}),
          p.shop.phone?[el("dt",{text:"Telefon"}),el("dd",{text:p.shop.phone})]:null),
        p.shop.about?el("p",{class:"muted",text:p.shop.about}):null,
        shopDetails(p.shop),
        el("div",{class:"row"},
          wa?el("a",{class:"btn",href:wa,target:"_blank",rel:"noopener noreferrer",style:"text-decoration:none",onclick:()=>bumpStat(p.id,"wa")},"WhatsApp’tan yaz"):null,
          shopFilter!==p.shop.id?el("button",{class:"btn ghost",type:"button",onclick:()=>{ pmodal.close(); openShop(p.shop.id); }},"Çiçekçinin diğer ürünleri"):null,
          f?el("button",{class:"btn ghost",onclick:()=>{ pmodal.close(); location.hash="rehber"; const ci=f.colors.findIndex(x=>norm(x.n)===norm(p.color)); showFlower(f,Math.max(0,ci)); }},`${f.name} bakımını gör`):null),
        reportBox(p),
        // moderasyon: yetki veritabanında (RLS) denetlenir; düğme yalnızca kolaylık
        isAdmin&&p.shop.id!==uid()?el("button",{class:"btn ghost danger",type:"button",onclick:async e=>{
          if(!confirm(`“${p.name}” vitrinden kaldırılsın mı? Bu geri alınamaz.`)) return;
          e.target.disabled=true;
          const {error}=await sb.from("products").delete().eq("id",p.id);
          if(!error&&p.photos.length) await sb.storage.from("product-photos").remove(p.photos);
          if(error){ e.target.disabled=false; e.target.textContent="Kaldırılamadı"; return; }
          pmodal.close(); loadMarket();
        }},"Yönetici: ürünü kaldır"):null)));
  pmodal.showModal();
  if(mStage) mStage.renderer.domElement.style.display="none"; // önceki üründen kalan sahne
  show(0);
  if(f&&CAN_GL) loadThree().then(ok=>{
    if(!ok||!pmodal.open) return;
    if(!mStage){ mStage=new FlowerStage(big); }
    mStage.resize(); const ci=f.colors.findIndex(x=>norm(x.n)===norm(p.color)); mStage.build(f,f.colors[Math.max(0,ci)].hex); mStage.visible=true;
    show(cur);
  });
}
pmodal.addEventListener("click",e=>{ if(e.target===pmodal) pmodal.close(); });

/* --- basit istatistik: ürün görüntülenmesi ve WhatsApp tıklaması (kişisel veri tutulmaz) --- */
function bumpStat(id,kind){
  if(!sb||!UUID_RE.test(id)||!["view","wa"].includes(kind)) return;
  const k=`st:${kind}:${id}`;
  try{ if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,"1"); }catch(e){} // oturum başına bir kez
  sb.from("product_events").insert({product_id:id,kind}).then(()=>{},()=>{});
}

/* --- "Bu ürünü bildir": herkes gönderebilir, yalnızca yöneticiler okur (RLS) --- */
const REPORT_REASONS=["Sahte ya da yanıltıcı","Uygunsuz içerik","Yasak ya da korunan bitki","Fiyat ya da stok yanlış","Diğer"];
const reportedKey=id=>"rep:"+id;
function alreadyReported(id){ try{ return sessionStorage.getItem(reportedKey(id))==="1"; }catch(e){ return false; } }
function reportBox(p){
  const wrap=el("div",{class:"report"});
  if(alreadyReported(p.id)){ wrap.append(el("p",{class:"muted",text:"Bu ürünü bildirdin, teşekkürler."})); return wrap; }
  const open=el("button",{type:"button",class:"linkbtn small",onclick:()=>{
    const reason=el("select",{id:"rp-reason"},...REPORT_REASONS.map(r=>el("option",{value:r},r)));
    const note=el("textarea",{id:"rp-note",maxlength:"300",placeholder:"İstersen kısaca açıkla (en fazla 300 karakter)"});
    const msg=el("p",{class:"err","aria-live":"polite"}), send=el("button",{class:"btn ghost",type:"submit",text:"Bildirimi gönder"});
    wrap.replaceChildren(el("form",{class:"report-form",onsubmit:async e=>{
      e.preventDefault(); msg.textContent=""; send.disabled=true;
      const {error}=await sb.from("product_reports").insert({product_id:p.id,reason:REPORT_REASONS.includes(reason.value)?reason.value:"Diğer",note:clampStr(note.value,300)});
      send.disabled=false;
      if(error){ msg.textContent=/Çok fazla/.test(error.message)?"Bu ürün için çok fazla bildirim geldi; daha sonra tekrar dene.":"Bildirim gönderilemedi, tekrar dene."; return; }
      try{ sessionStorage.setItem(reportedKey(p.id),"1"); }catch(e){}
      wrap.replaceChildren(el("p",{class:"muted",role:"status",text:"Teşekkürler. Bildirimin yöneticilere iletildi."}));
    }},
      el("div",{class:"field"},el("label",{for:"rp-reason",text:"Neden bildiriyorsun?"}),reason),
      el("div",{class:"field"},el("label",{for:"rp-note",text:"Not"}),note),
      el("div",{class:"row"},send,el("button",{type:"button",class:"linkbtn small",onclick:()=>wrap.replaceWith(reportBox(p))},"Vazgeç")),msg));
    reason.focus();
  }},"Bu ürünü bildir");
  wrap.append(open); return wrap;
}
pmodal.addEventListener("close",()=>{ if(mStage) mStage.paused=true; });

/* =========================================================
   9. ÇİÇEKÇİ PANELİ (Supabase oturumu)
   ========================================================= */
let myShop=null, myProducts=[], busy=false, flash="", authMode="login", isAdmin=false, editId=null, reports=[], myStats={}, myDaily=[], statsPick="";
function setFlash(m){ flash=m; }
async function loadMine(){
  if(!sb||!uid()){ myShop=null; myProducts=[]; isAdmin=false; reports=[]; return; }
  const [a,s,p]=await Promise.all([
    sb.from("admins").select("user_id").eq("user_id",uid()).maybeSingle(),
    sb.from("shops").select(SHOP_COLS).eq("id",uid()).maybeSingle(),
    sb.from("products").select("id,name,cat,species,color,price,stock,description,photos,created_at").eq("shop_id",uid()).order("created_at",{ascending:false})
  ]);
  isAdmin=!!a.data;
  myShop=s.data?{...cleanShop(s.data),name:clampStr(s.data.name,60)}:null;
  myProducts=(p.data||[]).map(x=>cleanProduct({...x,shop:{id:uid(),name:myShop?.name||""}})).filter(Boolean);
  // istatistik: ürün başına görüntülenme ve WhatsApp tıklaması (görünüm RLS'e uyar: yalnızca kendi ürünlerin)
  myStats={};
  if(myProducts.length){
    const st=await sb.from("product_stats").select("product_id,views,wa_clicks").in("product_id",myProducts.map(x=>x.id));
    for(const r of st.data||[]) if(UUID_RE.test(r.product_id||"")) myStats[r.product_id]={views:Math.max(0,+r.views||0),wa:Math.max(0,+r.wa_clicks||0)};
    const d=await sb.from("product_stats_daily").select("product_id,day,views,wa_clicks").in("product_id",myProducts.map(x=>x.id)).limit(5000);
    myDaily=(d.data||[]).filter(r=>UUID_RE.test(r.product_id||"")&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(r.day||"")).map(r=>({id:r.product_id,day:r.day,v:Math.max(0,+r.views||0),w:Math.max(0,+r.wa_clicks||0)}));
  } else myDaily=[];
  reports=[];
  if(isAdmin){
    const r=await sb.from("product_reports").select("id,reason,note,created_at,product:products(id,name,photos,shop:shops(name))").order("created_at",{ascending:false}).limit(100);
    reports=(r.data||[]).filter(x=>UUID_RE.test(x.id||"")&&x.product&&UUID_RE.test(x.product.id||"")).map(x=>({
      id:x.id,reason:REPORT_REASONS.includes(x.reason)?x.reason:"Diğer",note:clampStr(x.note,300),created:Date.parse(x.created_at)||0,
      product:{id:x.product.id,name:clampStr(x.product.name,60),photos:(Array.isArray(x.product.photos)?x.product.photos:[]).filter(ph=>PHOTO_RE.test(ph)),shop:clampStr(x.product.shop?.name,60)}}));
  }
}
/* çiçek anlamları: veritabanındaki sürüm app.js'teki yedeğin yerine geçer */
async function loadMeanings(){
  if(!sb) return;
  const {data,error}=await sb.from("flower_meanings").select("flower_id,color,meaning");
  if(error||!Array.isArray(data)) return; // olmazsa koddaki anlamlar kalır
  let changed=false;
  for(const r of data){
    const f=BY_ID[r.flower_id]; if(!f) continue;
    const c=f.colors.find(x=>x.n===r.color); const m=clampStr(r.meaning,120);
    if(c&&m&&c.m!==m){ c.m=m; gTrie.insert(m,f.id); changed=true; }
  }
  if(!changed) return;
  renderMeaning();
  if(document.getElementById("v-renkler").classList.contains("on")) renderColors();
}
/* yönetici: çiçek anlamlarını düzenle */
function meaningsCard(){
  const msg=el("p",{class:"ok",role:"status"});
  return el("div",{class:"card meanings"},
    el("h3",{text:"Çiçek anlamları"}),
    el("p",{class:"muted",text:"Her rengin çiçek dilindeki anlamı. Kaydettiğin değişiklik rehberde ve Renklerin dili bölümünde hemen görünür."}),
    msg,
    ...FLOWERS.map(f=>el("details",null,el("summary",{text:`${f.name} (${f.colors.length} renk)`}),
      ...f.colors.map(c=>{
        const inp=el("input",{maxlength:"120",value:c.m,"aria-label":`${c.n} ${f.name} anlamı`});
        const save=el("button",{class:"btn ghost",type:"button",onclick:async()=>{
          const m=clampStr(inp.value,120); if(m.length<2){ msg.className="err"; msg.textContent="Anlam en az 2 karakter olmalı."; return; }
          save.disabled=true;
          const {error}=await sb.from("flower_meanings").upsert({flower_id:f.id,color:c.n,meaning:m},{onConflict:"flower_id,color"});
          save.disabled=false;
          if(error){ msg.className="err"; msg.textContent=`${c.n} ${f.name} kaydedilemedi.`; return; }
          c.m=m; gTrie.insert(m,f.id); renderMeaning(); msg.className="ok"; msg.textContent=`${c.n} ${f.name.toLocaleLowerCase("tr")}: “${m}” kaydedildi.`;
        }},"Kaydet");
        return el("div",{class:"mrow"},el("span",{class:"c",style:`background:${safeHex(c.hex)}`}),el("span",{class:"n",text:c.n}),inp,save);
      }))));
}
/* yönetici: bildirilen ürünler */
function reportsCard(){
  const fmt=t=>new Intl.DateTimeFormat("tr-TR",{dateStyle:"medium",timeStyle:"short"}).format(t);
  const act=async(e,fn)=>{ if(busy) return; busy=true; e.target.disabled=true; const msg=await fn(); busy=false; setFlash(msg); await loadMine(); renderPanel(); loadMarket(); };
  return el("div",{class:"card reports"},
    el("h3",{text:`Bildirimler (${reports.length})`}),
    reports.length?el("ul",{class:"mine"},...reports.map(r=>el("li",null,
      el("div",{class:"t"},r.product.photos[0]?el("img",{src:photoURL(r.product.photos[0]),alt:""}):null),
      el("div",null,el("b",{text:`${r.product.name} · ${r.product.shop||"Çiçekçi"}`}),
        el("div",{class:"muted",text:`${r.reason} · ${fmt(r.created)}`}),r.note?el("div",{text:r.note}):null),
      el("div",{class:"acts"},
        el("button",{class:"btn ghost danger",type:"button",onclick:e=>{
          if(!confirm(`“${r.product.name}” vitrinden kaldırılsın mı? Bu geri alınamaz.`)) return;
          act(e,async()=>{ const {error}=await sb.from("products").delete().eq("id",r.product.id); if(error) return "Ürün kaldırılamadı.";
            if(r.product.photos.length) await sb.storage.from("product-photos").remove(r.product.photos); return "Ürün kaldırıldı; bildirimleri de kapandı."; });
        }},"Ürünü kaldır"),
        el("button",{class:"btn ghost",type:"button",onclick:e=>act(e,async()=>{ const {error}=await sb.from("product_reports").delete().eq("id",r.id); return error?"Bildirim kapatılamadı.":"Bildirim kapatıldı."; })},"Bildirimi kapat"))))):
      el("p",{class:"muted",text:"Bekleyen bildirim yok."}));
}
/* --- şifremi unuttum: e-postaya sıfırlama bağlantısı --- */
function resetForm(box){
  const email=el("input",{id:"r-email",type:"email",autocomplete:"email",required:true,maxlength:"120"});
  const err=el("p",{class:"err","aria-live":"polite"}), btn=el("button",{class:"btn",type:"submit",text:"Sıfırlama bağlantısı gönder"});
  box.replaceChildren(el("form",{class:"card narrow",onsubmit:async e=>{
    e.preventDefault(); err.textContent="";
    const em=clampStr(email.value,120);
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ err.textContent="Geçerli bir e-posta adresi yaz."; return; }
    btn.disabled=true;
    try{
      const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+"/#panel"});
      if(error&&/rate|seconds/i.test(error.message)){ err.textContent="Çok sık deneme yapıldı; birkaç dakika sonra tekrar dene."; return; }
      // hesabın var olup olmadığını belli etmemek için her durumda aynı mesaj
      box.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Gelen kutunu kontrol et"}),
        el("p",{text:`${em} adresiyle bir hesap varsa, şifreni yenilemen için bir bağlantı gönderdik. Bağlantı bir saat geçerli.`}),
        el("button",{class:"btn ghost",onclick:()=>{authMode="login";renderPanel();}},"Giriş ekranına dön")));
    }finally{ btn.disabled=false; }
  }},
    el("h3",{text:"Şifreni mi unuttun?"}),
    el("p",{class:"muted",text:"Hesabının e-posta adresini yaz; şifreni yenilemen için bir bağlantı gönderelim."}),
    el("div",{class:"field"},el("label",{for:"r-email",text:"E-posta"}),email),
    btn,err,
    el("p",{class:"muted"},el("button",{type:"button",class:"linkbtn",onclick:()=>{authMode="login";renderPanel();}},"Giriş ekranına dön"))));
}
/* --- sıfırlama bağlantısından gelindi: yeni şifre --- */
function newPassForm(box){
  const p1=el("input",{id:"n-pass",type:"password",autocomplete:"new-password",required:true,minlength:"8",maxlength:"72"});
  const p2=el("input",{id:"n-pass2",type:"password",autocomplete:"new-password",required:true,minlength:"8",maxlength:"72"});
  const err=el("p",{class:"err","aria-live":"polite"}), btn=el("button",{class:"btn",type:"submit",text:"Yeni şifreyi kaydet"});
  box.replaceChildren(el("form",{class:"card narrow",onsubmit:async e=>{
    e.preventDefault(); err.textContent="";
    if(p1.value.length<8){ err.textContent="Şifre en az 8 karakter olmalı."; return; }
    if(p1.value!==p2.value){ err.textContent="İki şifre aynı değil."; return; }
    btn.disabled=true;
    try{
      const {error}=await sb.auth.updateUser({password:p1.value});
      if(error){ err.textContent=/same|different/i.test(error.message)?"Yeni şifre eskisiyle aynı olamaz.":/weak|password/i.test(error.message)?"Bu şifre çok zayıf; daha uzun ve tahmin edilmesi zor bir şifre seç.":"Şifre değiştirilemedi. Bağlantının süresi dolmuş olabilir; yeniden sıfırlama iste."; return; }
      authMode="login"; setFlash("Şifren değiştirildi."); renderPanel();
    }finally{ btn.disabled=false; }
  }},
    el("h3",{text:"Yeni şifre belirle"}),
    el("div",{class:"field"},el("label",{for:"n-pass",text:"Yeni şifre"}),p1,el("span",{class:"help",text:"En az 8 karakter."})),
    el("div",{class:"field"},el("label",{for:"n-pass2",text:"Yeni şifre (tekrar)"}),p2),
    btn,err));
}
function authForm(box){
  if(authMode==="reset"){ resetForm(box); return; }
  const email=el("input",{id:"a-email",type:"email",autocomplete:"email",required:true,maxlength:"120"});
  const pass=el("input",{id:"a-pass",type:"password",autocomplete:authMode==="login"?"current-password":"new-password",required:true,minlength:"8",maxlength:"72"});
  const err=el("p",{class:"err","aria-live":"polite"}), btn=el("button",{class:"btn",type:"submit",text:authMode==="login"?"Giriş yap":"Hesap oluştur"});
  const agree=el("input",{type:"checkbox",id:"a-agree"});
  const consent=authMode==="signup"?el("label",{class:"consent",for:"a-agree"},agree,el("span",null,
    el("a",{href:"/kosullar",target:"_blank",rel:"noopener"},"Kullanım koşullarını")," kabul ediyorum; ",
    el("a",{href:"/gizlilik",target:"_blank",rel:"noopener"},"Aydınlatma Metni"),"’ni okudum. Dükkân adım, şehrim ve telefonumun sitede herkese açık görüneceğini biliyorum.")):null;
  const form=el("form",{class:"card",style:"max-width:440px",onsubmit:async e=>{
    e.preventDefault(); err.textContent="";
    const em=clampStr(email.value,120), pw=pass.value;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ err.textContent="Geçerli bir e-posta adresi yaz."; return; }
    if(pw.length<8){ err.textContent="Şifre en az 8 karakter olmalı."; return; }
    if(authMode==="signup"&&!agree.checked){ err.textContent="Devam etmek için kullanım koşullarını kabul etmen gerekiyor."; agree.focus(); return; }
    btn.disabled=true;
    try{
      if(authMode==="login"){
        const {error}=await sb.auth.signInWithPassword({email:em,password:pw});
        if(error) err.textContent = /confirm/i.test(error.message) ? "E-posta adresin henüz onaylanmamış. Gelen kutundaki bağlantıya tıkla." : "E-posta ya da şifre hatalı.";
      }else{
        // onayın kaydı: hangi sürümü ne zaman kabul ettiği kullanıcı bilgisinde saklanır
        const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+"/#panel",data:{terms_version:1,privacy_version:1,consent_at:new Date().toISOString()}}});
        if(error) err.textContent = /rate|seconds/i.test(error.message) ? "Çok sık deneme yapıldı; birkaç dakika sonra tekrar dene." : /password/i.test(error.message) ? "Bu şifre çok zayıf; daha uzun ve tahmin edilmesi zor bir şifre seç." : "Hesap oluşturulamadı: "+clampStr(error.message,120);
        else if(!data.session){ box.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Gelen kutunu kontrol et"}),el("p",{text:`${em} adresine bir onay bağlantısı gönderdik. Bağlantıya tıkladıktan sonra buraya dönüp giriş yapabilirsin.`}),el("button",{class:"btn ghost",onclick:()=>{authMode="login";renderPanel();}},"Giriş ekranına dön"))); return; }
      }
    }finally{ btn.disabled=false; }
  }},
    el("h3",{text:authMode==="login"?"Çiçekçi girişi":"Çiçekçi hesabı oluştur"}),
    el("div",{class:"field"},el("label",{for:"a-email",text:"E-posta"}),email),
    el("div",{class:"field"},el("label",{for:"a-pass",text:"Şifre"}),pass,el("span",{class:"help",text:"En az 8 karakter."}),
      authMode==="login"?el("button",{type:"button",class:"linkbtn small",onclick:()=>{authMode="reset";renderPanel();}},"Şifremi unuttum"):null),
    consent,btn,err,
    el("p",{class:"muted"},authMode==="login"?"Hesabın yok mu? ":"Zaten hesabın var mı? ",
      el("button",{type:"button",class:"linkbtn",onclick:()=>{authMode=authMode==="login"?"signup":"login";renderPanel();}},authMode==="login"?"Hesap oluştur":"Giriş yap")));
  box.replaceChildren(form);
}
/* --- çiçekçi istatistikleri: son 30 gün, iki ayrı çubuk grafik (tek eksen kuralı: görüntülenme ve WhatsApp ayrı ölçekte) --- */
const SVGNS="http://www.w3.org/2000/svg";
function sEl(tag,attrs={},...kids){ const n=document.createElementNS(SVGNS,tag); for(const [k,v] of Object.entries(attrs)) if(v!=null) n.setAttribute(k,String(v)); n.append(...kids); return n; }
const istDay=d=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
const fmtDay=s=>new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(s+"T00:00:00Z"));
const fmtN=n=>new Intl.NumberFormat("tr-TR").format(n);
function statSeries(pick){
  const today=Date.now(), days=[];
  for(let i=59;i>=0;i--) days.push(istDay(new Date(today-i*86400000)));
  const idx=Object.fromEntries(days.map((d,i)=>[d,i])), v=Array(60).fill(0), w=Array(60).fill(0);
  for(const r of myDaily){ if(pick&&r.id!==pick) continue; const i=idx[r.day]; if(i==null) continue; v[i]+=r.v; w[i]+=r.w; }
  return {days:days.slice(30),v:v.slice(30),w:w.slice(30),pv:v.slice(0,30).reduce((s,x)=>s+x,0),pw:w.slice(0,30).reduce((s,x)=>s+x,0)};
}
function statTile(label,now,prev,note){
  let delta=null;
  if(prev>0){ const p=Math.round((now-prev)/prev*100); delta=p===0?"önceki 30 günle aynı":`önceki 30 güne göre ${p>0?"+":"−"}%${Math.abs(p)}`; }
  else if(now>0) delta="önceki 30 günde hiç yoktu";
  return el("div",{class:"stile"},el("div",{class:"slabel",text:label}),el("div",{class:"sval",text:note??fmtN(now)}),delta?el("div",{class:"sdelta",text:delta}):null);
}
function barChart(title,unit,days,vals,cls){
  const W=600,H=150,P={l:34,r:8,t:12,b:22}, n=vals.length, max=Math.max(1,...vals);
  const nice=max<=4?max:Math.ceil(max/4)*4, iw=W-P.l-P.r, ih=H-P.t-P.b, step=iw/n, bw=Math.max(3,step*.62);
  const y=v=>P.t+ih-(v/nice)*ih, total=vals.reduce((s,x)=>s+x,0);
  const g=sEl("svg",{viewBox:`0 0 ${W} ${H}`,class:"bars "+cls,role:"img","aria-label":`${title}: son 30 günde toplam ${fmtN(total)}, en yüksek gün ${fmtN(max)}`});
  for(const t of [0,nice/2,nice]){ const yy=y(t);
    g.append(sEl("line",{x1:P.l,x2:W-P.r,y1:yy,y2:yy,class:t?"grid":"base"}),sEl("text",{x:P.l-6,y:yy+4,"text-anchor":"end",class:"tick"},fmtN(Math.round(t)))); }
  const tip=el("div",{class:"ctip",hidden:true});
  vals.forEach((v,i)=>{
    const x=P.l+i*step+(step-bw)/2;
    if(v>0){ const top=y(v), h=P.t+ih-top, r=Math.min(4,bw/2,h); // yalnızca üst köşeler yuvarlak, taban düz
      g.append(sEl("path",{class:"bar",d:`M${x},${P.t+ih}V${top+r}Q${x},${top} ${x+r},${top}H${x+bw-r}Q${x+bw},${top} ${x+bw},${top+r}V${P.t+ih}Z`})); }
    const hit=sEl("rect",{x:P.l+i*step,y:P.t,width:step,height:ih,class:"hit"});
    hit.addEventListener("pointerenter",()=>{ tip.textContent=`${fmtDay(days[i])}: ${fmtN(v)} ${unit}`; tip.hidden=false;
      const bx=(P.l+i*step+step/2)/W*100; tip.style.left=`${Math.min(88,Math.max(12,bx))}%`; hit.classList.add("on"); });
    hit.addEventListener("pointerleave",()=>{ tip.hidden=true; hit.classList.remove("on"); });
    g.append(hit);
  });
  [0,Math.floor(n/2),n-1].forEach(i=>g.append(sEl("text",{x:P.l+i*step+step/2,y:H-6,"text-anchor":i===0?"start":i===n-1?"end":"middle",class:"tick"},fmtDay(days[i]))));
  return el("figure",{class:"chart"},el("figcaption",null,el("span",{text:title}),el("span",{class:"muted",text:`toplam ${fmtN(total)}`})),el("div",{class:"cwrap"},g,tip));
}
function statsCard(){
  const s=statSeries(statsPick), tv=s.v.reduce((a,b)=>a+b,0), tw=s.w.reduce((a,b)=>a+b,0);
  const pick=el("select",{id:"statpick","aria-label":"Ürün seç",onchange:e=>{ statsPick=UUID_RE.test(e.target.value)?e.target.value:""; renderPanel(); }},
    el("option",{value:""},"Tüm ürünler"),...myProducts.map(p=>el("option",{value:p.id,selected:p.id===statsPick},p.name)));
  const head=el("div",{class:"stats-head"},el("h3",{text:"Son 30 gün"}),pick);
  if(!tv&&!tw&&!s.pv&&!s.pw) return el("section",{class:"card statscard"},head,el("p",{class:"muted",text:"Henüz görüntülenme yok. Ürünlerin vitrinde açıldıkça ve WhatsApp’tan yazıldıkça burada günlük grafik oluşur."}));
  // en çok bakılan ürünler (30 gün)
  const since=s.days[0], top={};
  for(const r of myDaily) if(r.day>=since){ top[r.id]??={v:0,w:0}; top[r.id].v+=r.v; top[r.id].w+=r.w; }
  const ranked=myProducts.filter(p=>top[p.id]?.v).sort((a,b)=>top[b.id].v-top[a.id].v).slice(0,5);
  return el("section",{class:"card statscard","aria-labelledby":"h-stats"},
    el("div",{class:"stats-head"},el("h3",{id:"h-stats",text:"Son 30 gün"}),pick),
    el("div",{class:"stiles"},
      statTile("Görüntülenme",tv,s.pv),
      statTile("WhatsApp tıklaması",tw,s.pw),
      statTile("Yazışmaya dönüşme",0,0,tv?`%${(tw/tv*100).toLocaleString("tr-TR",{maximumFractionDigits:1})}`:"—")),
    barChart("Günlük görüntülenme","görüntülenme",s.days,s.v,"c-views"),
    barChart("Günlük WhatsApp tıklaması","tıklama",s.days,s.w,"c-wa"),
    !statsPick&&ranked.length?el("div",{class:"toplist"},el("h4",{text:"En çok bakılanlar"}),el("ol",null,...ranked.map(p=>el("li",null,el("span",{text:p.name}),el("span",{class:"muted",text:`${fmtN(top[p.id].v)} görüntülenme · ${fmtN(top[p.id].w)} WhatsApp`}))))):null,
    el("details",{class:"stable"},el("summary",{text:"Tablo olarak gör"}),
      el("table",null,el("thead",null,el("tr",null,el("th",{text:"Gün"}),el("th",{text:"Görüntülenme"}),el("th",{text:"WhatsApp"}))),
        el("tbody",null,...s.days.map((d,i)=>[d,i]).reverse().filter(([,i])=>s.v[i]||s.w[i]).map(([d,i])=>el("tr",null,el("td",{text:fmtDay(d)}),el("td",{text:fmtN(s.v[i])}),el("td",{text:fmtN(s.w[i])})))))),
    el("p",{class:"muted small",text:"Sayılar kişisel veri içermez: yalnızca ürün, olay türü ve zaman tutulur. Günler İstanbul saatine göredir."}));
}
function renderPanel(){
  const box=document.getElementById("panelbox");
  if(!sb){ box.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Panel şu an açılamıyor"}),el("p",{text:"Bağlantını kontrol edip sayfayı yenile."}))); return; }
  if(!uid()){ if(authMode==="newpass") authMode="login"; authForm(box); return; }
  if(authMode==="newpass"){ newPassForm(box); return; }
  const s=myShop||{name:"",city:"",phone:"",about:"",address:"",hours:[],lat:null,lon:null};
  const fName=el("input",{id:"s-name",required:true,maxlength:"60",value:s.name}), fCity=el("input",{id:"s-city",maxlength:"30",value:s.city,placeholder:"Örn. İzmir"}),
        fPhone=el("input",{id:"s-phone",maxlength:"20",value:s.phone,placeholder:"+90 5xx xxx xx xx",inputmode:"tel"}), fAbout=el("textarea",{id:"s-about",maxlength:"300"},s.about),
        fAddr=el("input",{id:"s-addr",maxlength:"200",value:s.address,placeholder:"Mahalle, cadde, no",autocomplete:"street-address"});
  // çalışma saatleri: her gün için açık kutusu + açılış/kapanış
  const useHours=el("input",{type:"checkbox",id:"s-usehours",checked:s.hours.length===7});
  const dayRows=DAYS.map((d,i)=>{
    const h=s.hours[i]||"", on=el("input",{type:"checkbox",checked:s.hours.length!==7||!!h,"aria-label":`${d} açık`});
    const from=el("input",{type:"time",value:h?h.slice(0,5):"09:00","aria-label":`${d} açılış`}), to=el("input",{type:"time",value:h?h.slice(6):"19:00","aria-label":`${d} kapanış`});
    const sync=()=>{ from.disabled=to.disabled=!on.checked; }; on.addEventListener("change",sync); sync();
    return {row:el("div",{class:"dayrow"},el("label",{class:"check"},on," ",d),from,el("span",{text:"–"}),to),get:()=>on.checked&&HOUR_RE.test(`${from.value}-${to.value}`)?`${from.value}-${to.value}`:""};
  });
  const hoursBox=el("div",{class:"hoursedit"},...dayRows.map(r=>r.row));
  const syncHours=()=>{ hoursBox.hidden=!useHours.checked; }; useHours.addEventListener("change",syncHours); syncHours();
  // konum: adres yazılınca sunucudaki /api/geocode (OpenStreetMap) ile bulunur; kayıtlı konum yalnızca onaylanınca değişir
  let geo=s.lat!=null?{lat:s.lat,lon:s.lon}:null;
  const geoNote=el("p",{class:"muted small","aria-live":"polite",text:geo?"Konum kayıtlı; dükkân sayfasında harita gösterilir.":"Konum yok: harita gösterilmez."});
  const geoBtns=el("div",{class:"row"},
    el("button",{type:"button",class:"btn ghost small",onclick:async e=>{
      const q=[fAddr.value,fCity.value].map(v=>v.trim()).filter(Boolean).join(", ");
      if(q.length<5){ geoNote.textContent="Önce adresi ve şehri yaz."; return; }
      e.target.disabled=true; geoNote.textContent="Konum aranıyor…";
      try{
        const r=await fetch(`/api/geocode?q=${encodeURIComponent(q.slice(0,200))}`); const d=r.ok?await r.json():null;
        if(d?.found&&Number.isFinite(d.lat)&&Number.isFinite(d.lon)){ geo={lat:d.lat,lon:d.lon}; geoNote.textContent=`Bulundu: ${clampStr(d.label,200)}. Kaydettiğinde haritada bu nokta gösterilir.`; }
        else geoNote.textContent=r.status===429?"Çok sık denendi; biraz sonra tekrar dene.":"Bu adres bulunamadı. Mahalle ve cadde adını kontrol et.";
      }catch(_){ geoNote.textContent="Konum aranamadı, bağlantını kontrol et."; }
      e.target.disabled=false;
    }},"Adresten konumu bul"),
    el("button",{type:"button",class:"linkbtn",onclick:()=>{ geo=null; geoNote.textContent="Konum kaldırılacak: kaydettiğinde harita gösterilmez."; }},"Konumu kaldır"));
  const sErr=el("p",{class:"err","aria-live":"polite"});
  const shopForm=el("form",{class:"card",onsubmit:async e=>{
    e.preventDefault(); if(busy) return;
    const hours=useHours.checked?dayRows.map(r=>r.get()):[];
    const row={id:uid(),name:clampStr(fName.value,60),city:clampStr(fCity.value,30),phone:clampStr(fPhone.value,20),about:clampStr(fAbout.value,300),
      address:clampStr(fAddr.value,200),hours:hours.every(h=>!h)?[]:hours,lat:geo?.lat??null,lon:geo?.lon??null};
    if(row.name.length<2){ sErr.textContent="Dükkân adı en az 2 karakter olmalı."; return; }
    if(row.phone && !/^[+0-9 ()-]{7,20}$/.test(row.phone)){ sErr.textContent="Telefon yalnızca rakam, boşluk, +, ( ) ve - içerebilir."; return; }
    if(useHours.checked&&dayRows.some((r,i)=>!r.get()&&r.row.querySelector("input[type=checkbox]").checked)){ sErr.textContent="Açık günler için açılış ve kapanış saatini gir."; return; }
    busy=true; const {error}=await sb.from("shops").upsert(row); busy=false;
    if(error){ sErr.textContent="Kaydedilemedi, tekrar dene."; return; }
    setFlash(myShop?"Dükkân bilgileri kaydedildi.":"Dükkânın açıldı. Şimdi ürün ekleyebilirsin."); await loadMine(); renderPanel(); loadMarket();
  }},
    el("h3",{text:"Dükkân bilgileri"}),
    el("div",{class:"field"},el("label",{for:"s-name",text:"Dükkân adı"}),fName),
    el("div",{class:"two"},el("div",{class:"field"},el("label",{for:"s-city",text:"Şehir"}),fCity),el("div",{class:"field"},el("label",{for:"s-phone",text:"Telefon"}),fPhone)),
    el("div",{class:"field"},el("label",{for:"s-about",text:"Kısa tanıtım"}),fAbout),
    el("div",{class:"field"},el("label",{for:"s-addr",text:"Adres"}),fAddr,geoBtns,geoNote),
    el("div",{class:"field"},el("label",{class:"check"},useHours," Çalışma saatlerini göster"),hoursBox),
    el("button",{class:"btn",type:"submit",text:myShop?"Bilgileri kaydet":"Dükkânı aç"}),sErr,
    el("p",{class:"muted",style:"margin-top:18px"},session.user.email||"", " · ",el("button",{type:"button",class:"linkbtn",onclick:async()=>{ await sb.auth.signOut(); }},"Çıkış yap")),
    myShop?el("div",{class:"danger-zone"},
      el("p",{class:"muted",text:"Dükkânını silersen dükkân bilgilerin, bütün ürünlerin ve ürün fotoğrafların hemen silinir. Bu geri alınamaz."}),
      el("button",{type:"button",class:"btn ghost danger",onclick:async e=>{
        if(busy) return;
        if(!confirm(`“${myShop.name}” dükkânı, ${myProducts.length} ürünü ve fotoğraflarıyla birlikte silinsin mi? Bu geri alınamaz.`)) return;
        busy=true; e.target.disabled=true;
        const photos=myProducts.flatMap(p=>p.photos);
        const {error}=await sb.from("shops").delete().eq("id",uid()); // ürünler veritabanında birlikte silinir (on delete cascade)
        if(!error&&photos.length) await sb.storage.from("product-photos").remove(photos);
        busy=false; editId=null;
        setFlash(error?"Dükkân silinemedi, tekrar dene.":"Dükkânın, ürünlerin ve fotoğrafların silindi. Hesabının tamamen kapatılmasını istersen Aydınlatma Metni’ndeki adrese yazabilirsin.");
        await loadMine(); renderPanel(); loadMarket();
      }},"Dükkânımı sil")):null);

  const right=el("div",{class:"card"});
  if(!myShop){ right.append(el("h3",{text:"Ürünler"}),el("p",{class:"muted",text:"Önce dükkân bilgilerini kaydet; sonra ürün ekleyebilirsin."})); }
  else{
    // düzenleme: aynı form, mevcut ürünün değerleriyle dolar
    const ed=editId?myProducts.find(x=>x.id===editId)||null:null; if(!ed) editId=null;
    let keep=ed?[...ed.photos]:[]; // korunacak mevcut fotoğraflar
    const pName=el("input",{id:"p-name",maxlength:"60",required:true,placeholder:"Örn. Beyaz zambak demeti"});
    const pCat=el("select",{id:"p-cat"},...CATS.map(c=>el("option",{value:c},c)));
    const pSp=el("select",{id:"p-sp"},el("option",{value:""},"Rehberde yok / diğer"),...FLOWERS.map(f=>el("option",{value:f.id},f.name)));
    const pColor=el("select",{id:"p-color"});
    const fillColors=()=>{ const f=BY_ID[pSp.value]; pColor.replaceChildren(el("option",{value:""},"—"),...(f?f.colors:COLOR_FAMILIES.map(([n])=>({n}))).map(c=>el("option",{value:c.n},c.n))); };
    pSp.addEventListener("change",fillColors); fillColors();
    const pPrice=el("input",{id:"p-price",type:"number",min:"0",max:"1000000",step:"0.01",required:true,inputmode:"decimal"});
    const pStock=el("input",{id:"p-stock",type:"number",min:"0",max:"9999",step:"1",value:"1"});
    const pDesc=el("textarea",{id:"p-desc",maxlength:"600",placeholder:"Boy, saksı çapı, kaç dal, bakım notu…"});
    const pFiles=el("input",{id:"p-files",type:"file",accept:"image/jpeg,image/png,image/webp",multiple:true});
    const prev=el("div",{class:"previews"}), pErr=el("p",{class:"err","aria-live":"polite"});
    const slots=()=>4-keep.length;
    const fileHelp=el("span",{class:"help"});
    const paintFileHelp=()=>{ fileHelp.textContent=`JPG, PNG ya da WEBP. Yüklemeden önce küçültülür, konum bilgisi silinir. ${slots()?`${slots()} fotoğraf daha ekleyebilirsin.`:"4 fotoğraf sınırı doldu; yeni eklemek için birini kaldır."}`; pFiles.disabled=!slots(); };
    const paintPrev=()=>{ prev.replaceChildren(...[...pFiles.files].slice(0,slots()).filter(f=>/^image\/(jpeg|png|webp)$/.test(f.type)).map(f=>el("img",{src:URL.createObjectURL(f),alt:""}))); };
    pFiles.addEventListener("change",paintPrev);
    // mevcut fotoğraflar: her birinin "kaldır" düğmesi
    const keepBox=el("div",{class:"keep"});
    const paintKeep=()=>{
      keepBox.replaceChildren(...keep.map(p=>el("span",{class:"kp"},el("img",{src:photoURL(p),alt:""}),
        el("button",{type:"button",class:"x","aria-label":"Bu fotoğrafı kaldır",onclick:()=>{ keep=keep.filter(x=>x!==p); paintKeep(); paintFileHelp(); paintPrev(); }},"×"))));
    };
    if(ed){
      pName.value=ed.name; pCat.value=ed.cat; pSp.value=ed.species; fillColors(); pColor.value=ed.color;
      pPrice.value=String(ed.price); pStock.value=String(ed.stock); pDesc.value=ed.desc;
      paintKeep();
    }
    paintFileHelp();
    const addBtn=el("button",{class:"btn warm",type:"submit",text:ed?"Değişiklikleri kaydet":"Ürünü ekle"});
    const idleText=addBtn.textContent;
    const prodForm=el("form",{id:"prodform",onsubmit:async e=>{
      e.preventDefault(); pErr.textContent=""; if(busy) return;
      const name=clampStr(pName.value,60), price=Number(pPrice.value), stock=Math.floor(Number(pStock.value)||0);
      if(name.length<2){ pErr.textContent="Ürün adı en az 2 karakter olmalı."; return; }
      if(!isFinite(price)||price<0||price>1e6){ pErr.textContent="Fiyat 0 ile 1.000.000 TL arasında olmalı."; return; }
      if(stock<0||stock>9999){ pErr.textContent="Stok 0 ile 9999 arasında olmalı."; return; }
      const files=[...pFiles.files].slice(0,slots());
      for(const f of files){ if(!/^image\/(jpeg|png|webp)$/.test(f.type)){ pErr.textContent=`“${f.name}” desteklenmiyor. JPG, PNG ya da WEBP seç.`; return; } if(f.size>15*1024*1024){ pErr.textContent=`“${f.name}” 15 MB’tan büyük.`; return; } }
      busy=true; addBtn.disabled=true; addBtn.textContent=files.length?"Fotoğraflar yükleniyor…":ed?"Kaydediliyor…":"Ekleniyor…";
      const uploaded=[];
      try{
        for(const f of files){
          const blob=await reencode(f), ext=blob.type==="image/webp"?"webp":"jpg";
          const path=`${uid()}/${crypto.randomUUID()}.${ext}`;
          const {error}=await sb.storage.from("product-photos").upload(path,blob,{contentType:blob.type,cacheControl:"31536000",upsert:false});
          if(error) throw {step:"upload"}; uploaded.push(path);
        }
        const row={name,cat:pCat.value,species:pSp.value,color:clampStr(pColor.value,20),price,stock,description:clampStr(pDesc.value,600),photos:[...keep,...uploaded]};
        if(ed){
          // RLS başka birinin ürününü sessizce 0 satırla geçer; dönen satırla doğrula
          const {data,error}=await sb.from("products").update(row).eq("id",ed.id).eq("shop_id",uid()).select("id");
          if(error||!data?.length) throw {step:"update",msg:error?.message};
          const dropped=ed.photos.filter(p=>!keep.includes(p));
          if(dropped.length) await sb.storage.from("product-photos").remove(dropped);
          editId=null; setFlash("Ürün güncellendi.");
        }else{
          const {error}=await sb.from("products").insert({shop_id:uid(),...row});
          if(error) throw {step:"insert",msg:error.message};
          setFlash("Ürün vitrine eklendi.");
        }
        await loadMine(); renderPanel(); loadMarket();
      }catch(err){
        if(uploaded.length) await sb.storage.from("product-photos").remove(uploaded);
        pErr.textContent = err.step==="upload" ? "Fotoğraf yüklenemedi. Dosyayı küçültüp tekrar dene." : /200/.test(err.msg||"") ? "Bir dükkânda en fazla 200 ürün olabilir." : ed ? "Değişiklikler kaydedilemedi, tekrar dene." : "Ürün eklenemedi, tekrar dene.";
      }finally{ busy=false; addBtn.disabled=false; addBtn.textContent=idleText; }
    }},
      el("h3",{text:ed?`Ürünü düzenle: ${ed.name}`:"Yeni ürün"}),
      el("div",{class:"field"},el("label",{for:"p-name",text:"Ürün adı"}),pName),
      el("div",{class:"two"},el("div",{class:"field"},el("label",{for:"p-cat",text:"Kategori"}),pCat),el("div",{class:"field"},el("label",{for:"p-sp",text:"Bitki türü"}),pSp,el("span",{class:"help",text:"Seçersen vitrinde 3B görünüm ve bakım rehberi bağlanır."}))),
      el("div",{class:"two"},el("div",{class:"field"},el("label",{for:"p-color",text:"Renk"}),pColor),el("div",{class:"field"},el("label",{for:"p-price",text:"Fiyat (TL)"}),pPrice)),
      el("div",{class:"two"},el("div",{class:"field"},el("label",{for:"p-stock",text:"Stok"}),pStock),el("div")),
      el("div",{class:"field"},el("label",{for:"p-desc",text:"Açıklama"}),pDesc),
      el("div",{class:"field"},el("label",{for:"p-files",text:"Fotoğraflar (en fazla 4)"}),ed?keepBox:null,pFiles,fileHelp,prev),
      el("div",{class:"row"},addBtn,ed?el("button",{type:"button",class:"btn ghost",onclick:()=>{ editId=null; renderPanel(); }},"Vazgeç"):null),pErr);
    const mine=el("ul",{class:"mine"},...myProducts.map(it=>el("li",{class:it.id===editId?"editing":null},
      el("div",{class:"t"},it.photos[0]?el("img",{src:photoURL(it.photos[0]),alt:""}):flowerThumb(it.species,it.color)),
      el("div",null,el("b",{text:it.name}),el("div",{class:"muted",text:`${fmtTL(it.price)} · ${it.stock>0?`stok ${it.stock}`:"tükendi"}`}),
        el("div",{class:"stats",text:`${myStats[it.id]?.views||0} görüntülenme · ${myStats[it.id]?.wa||0} WhatsApp tıklaması`})),
      el("div",{class:"acts"},
        el("button",{class:"btn ghost",type:"button","aria-label":`${it.name} ürününü düzenle`,onclick:()=>{
          if(busy) return; editId=it.id; renderPanel();
          document.getElementById("prodform")?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"}); document.getElementById("p-name")?.focus({preventScroll:true});
        }},"Düzenle"),
        el("button",{class:"btn ghost",type:"button","aria-label":`${it.name} ürününü kaldır`,onclick:async e=>{
          if(busy) return;
          if(!confirm(`“${it.name}” vitrinden kaldırılsın mı? Bu geri alınamaz.`)) return;
          busy=true; e.target.disabled=true;
          const {error}=await sb.from("products").delete().eq("id",it.id);
          if(!error && it.photos.length) await sb.storage.from("product-photos").remove(it.photos);
          if(!error && editId===it.id) editId=null;
          busy=false; setFlash(error?"Ürün kaldırılamadı.":"Ürün kaldırıldı."); await loadMine(); renderPanel(); loadMarket();
        }},"Kaldır")))));
    right.append(prodForm,el("h3",{style:"margin-top:30px",text:`Vitrindeki ürünlerin (${myProducts.length})`}),myProducts.length?mine:el("p",{class:"muted",text:"Henüz ürün yok."}));
  }
  const fl=flash; flash="";
  box.replaceChildren(fl?el("p",{class:"ok",role:"status",style:"font-size:1.05rem;margin:0 0 16px",text:fl}):"",el("div",{class:"panel"},shopForm,right),myShop&&myProducts.length?statsCard():"",isAdmin?reportsCard():"",isAdmin?meaningsCard():"");
}
// Görseli yeniden kodla: boyutu küçült, EXIF/konum ve gömülü veriyi at
async function reencode(file,max=1600){
  const bmp=await createImageBitmap(file); const k=Math.min(1,max/Math.max(bmp.width,bmp.height));
  const c=document.createElement("canvas"); c.width=Math.round(bmp.width*k); c.height=Math.round(bmp.height*k);
  c.getContext("2d").drawImage(bmp,0,0,c.width,c.height); bmp.close&&bmp.close();
  const b=await new Promise(r=>c.toBlob(r,"image/webp",.86)); if(b&&b.type==="image/webp"&&b.size<5e6) return b;
  return await new Promise(r=>c.toBlob(r,"image/jpeg",.82));
}

/* =========================================================
   8b. ARAÇLAR: evcil hayvan dostu mod, "Bana uygun bitki bul", sorun teşhisi
   ========================================================= */
let petMode=(()=>{ try{ return localStorage.getItem("sera.pet")==="1"; }catch(e){ return false; } })();
function setPetMode(on){
  petMode=!!on; try{ localStorage.setItem("sera.pet",petMode?"1":"0"); }catch(e){}
  document.querySelectorAll("input.petmode").forEach(c=>{ c.checked=petMode; });
  renderRelated();
  if(document.getElementById("v-renkler").classList.contains("on")) renderColors();
  if(document.getElementById("v-pazar").classList.contains("on")) renderMarket();
  if(document.getElementById("v-bitkiler").classList.contains("on")) renderBrowse();
  if(document.getElementById("v-ozel-gunler").classList.contains("on")) renderOccasions();
}
document.querySelectorAll("input.petmode").forEach(c=>{ c.checked=petMode; c.addEventListener("change",()=>setPetMode(c.checked)); });

const toolDlg=document.getElementById("tooldlg");
toolDlg?.addEventListener("click",e=>{ if(e.target===toolDlg) toolDlg.close(); }); // eski önbellekli sayfa + yeni kod durumunda çökmesin
function toolFrame(title,...body){
  toolDlg.replaceChildren(el("button",{class:"close","aria-label":"Kapat",onclick:()=>toolDlg.close()},"×"),
    el("div",{class:"tool-in"},el("h2",{id:"tool-title",text:title}),...nodes(body)));
  if(!toolDlg.open) toolDlg.showModal();
  toolDlg.querySelector(".tool-in button, .tool-in a")?.focus();
}
const choiceList=(opts,pick)=>el("div",{class:"choices"},...opts.map(o=>el("button",{type:"button",class:"choice",onclick:()=>pick(o.v)},o.t,o.d?el("small",{text:o.d}):null)));
async function thumbFor(f,img){ const m=await plantMedia(f); if(m.photos[0]) img.src=m.photos[0].thumb; }

/* --- Bana uygun bitki bul --- */
const FAMILY_NAMES=COLOR_FAMILIES.map(([n])=>n);
function openFinder(){
  const a={place:null,light:2,water:2,pet:petMode,color:""};
  const steps=[
    {k:"place",q:"Bitki nerede duracak?",opts:[{v:"ev",t:"Ev içinde"},{v:"balkon",t:"Balkon ya da teras"},{v:"bahce",t:"Bahçede"},{v:"hediye",t:"Hediye edeceğim",d:"Kesme çiçek ya da saksı"}]},
    {k:"light",q:"Orası ne kadar aydınlık?",skip:()=>a.place==="hediye",opts:[{v:1,t:"Az",d:"Kuzey cephe ya da pencereden uzak"},{v:2,t:"Orta",d:"Aydınlık oda, dolaylı ışık"},{v:3,t:"Bol",d:"Günde birkaç saat doğrudan güneş"}]},
    {k:"water",q:"Sulamaya ne kadar vaktin var?",skip:()=>a.place==="hediye",opts:[{v:1,t:"Az",d:"Unutkanım, ara sıra sularım"},{v:2,t:"Orta",d:"Haftada bir sularım"},{v:3,t:"Çok",d:"Sık sularım, ilgilenmeyi severim"}]},
    {k:"pet",q:"Evde kedi ya da köpek var mı?",opts:[{v:true,t:"Var",d:"Yalnızca zehirsiz bitkileri öner"},{v:false,t:"Yok"}]},
    {k:"color",q:"Bir renk tercihin var mı?",opts:[{v:"",t:"Fark etmez"},...FAMILY_NAMES.map(n=>({v:n,t:n}))]}
  ];
  const ask=i=>{
    while(i<steps.length&&steps[i].skip?.()) i++;
    if(i>=steps.length) return showFinderResults(a);
    const st=steps[i], total=steps.filter(s=>!s.skip?.()).length, nr=steps.slice(0,i+1).filter(s=>!s.skip?.()).length;
    toolFrame("Sana uygun bitkiyi bulalım",el("p",{class:"muted",text:`Soru ${nr} / ${total}`}),el("h3",{text:st.q}),
      choiceList(st.opts,v=>{ a[st.k]=v; ask(i+1); }),
      i>0?el("button",{type:"button",class:"linkbtn small",onclick:()=>{ let j=i-1; while(j>0&&steps[j].skip?.()) j--; ask(j); }},"Geri"):null);
  };
  ask(0);
}
function scorePlant(f,a){
  const why=[]; let s=0;
  if(a.pet&&!isPetSafe(f)) return null;
  if(!(PLACES[f.id]||[]).includes(a.place)) return null;
  if(a.place!=="hediye"){
    const L=f.care.light[0], W=f.care.water[0];
    if(L>a.light){ s-=3*(L-a.light); } else if(L===a.light){ s+=2; why.push("Işık isteği seçtiğin yere uyuyor"); } else { s-=1; }
    if(W>a.water){ s-=2*(W-a.water); } else if(W===1&&a.water===1){ s+=2; why.push("Az suyla idare eder"); } else if(W===a.water){ s+=1; why.push("Sulama temposu sana uyar"); } else if(a.water-W>1){ s-=1; why.push("Fazla sulamaya dikkat"); }
  } else why.push("Hediyelik olarak sık tercih edilir");
  if(a.color){ const has=f.colors.some(c=>familyOf(c.n)===a.color); if(has){ s+=2; why.push(`${a.color} renkleri var`); } else s-=2; }
  if(isPetSafe(f)) why.push("Kedi ve köpekler için zehirsiz");
  return {f,s,why};
}
function showFinderResults(a){
  const rows=FLOWERS.map(f=>scorePlant(f,a)).filter(Boolean).sort((x,y)=>y.s-x.s).slice(0,5);
  const notes=[];
  if(a.light===1&&a.place!=="hediye") notes.push("Rehberdeki bitkilerin hiçbiri gerçekten az ışığı sevmiyor; aşağıdakiler en iyi idare edenler. Yine de onları evin en aydınlık köşesine koy.");
  if(a.pet) notes.push("Yalnızca kedi ve köpekler için zehirsiz kabul edilen bitkiler gösteriliyor.");
  const label=s=>s>=3?"Çok uygun":s>=0?"Uygun":"Biraz zahmetli";
  toolFrame(rows.length?"Sana uygun bitkiler":"Uygun bitki bulunamadı",
    ...notes.map(t=>el("p",{class:"muted",text:t})),
    rows.length?el("ul",{class:"finder-res"},...rows.map(({f,s,why})=>{
      const img=el("img",{alt:"",loading:"lazy"}); thumbFor(f,img);
      const inMarket=PRODUCTS.filter(p=>p.species===f.id&&p.stock>0).length;
      return el("li",null,el("span",{class:"fr-ph"},img),
        el("div",null,el("b",{text:f.name}),el("span",{class:"fit fit-"+(s>=3?"hi":s>=0?"mid":"lo"),text:label(s)}),
          el("ul",{class:"why"},...why.map(w=>el("li",{text:w}))),
          el("div",{class:"row"},
            el("button",{class:"btn",type:"button",onclick:()=>{ toolDlg.close(); location.hash="rehber"; showFlower(f,0,{scroll:true}); }},"Bakımını gör"),
            inMarket?el("button",{class:"btn ghost",type:"button",onclick:()=>{ toolDlg.close(); mQuery=f.name; document.getElementById("mq").value=f.name; location.hash="pazar"; }},`Çiçekçilerde (${inMarket})`):null)));
    })):el("p",{text:"Seçimlerine tam uyan bir bitki rehberde yok. Işık ya da yer seçimini değiştirerek yeniden dene."}),
    el("div",{class:"row"},el("button",{class:"btn ghost",type:"button",onclick:openFinder},"Baştan başla")));
}

/* --- Sorun teşhisi --- */
function openDiagnosis(f=null){
  const plant=f&&BY_ID[f.id]?f:null;
  const head=plant?el("p",{class:"muted",text:`${plant.name} için`}):null;
  toolFrame("Bitkinde ne sorun var?",head,el("h3",{text:"Ne görüyorsun?"}),
    choiceList(DIAG.map(d=>({v:d.id,t:d.t})),id=>{
      const d=DIAG.find(x=>x.id===id);
      if(d.opts.length===1) return showDiag(d,0,plant);
      toolFrame(d.t,head,el("h3",{text:d.q}),choiceList(d.opts.map((o,i)=>({v:i,t:o.t})),i=>showDiag(d,i,plant)),
        el("button",{type:"button",class:"linkbtn small",onclick:()=>openDiagnosis(plant)},"Geri"));
    }),
    el("p",{class:"disclaimer",text:"Genel bahçecilik bilgisidir; birden fazla neden aynı belirtiyi verebilir."}));
}
function showDiag(d,i,plant){
  const o=d.opts[i], note=diagNote(d.id,i,plant);
  toolFrame("Olası neden",
    el("p",{class:"diag-cause",text:o.cause}),
    note?el("div",{class:"caution"},svg(ICON.warn),el("p",null,el("b",{text:`${plant.name}: `}),note)):null,
    el("h3",{text:"Ne yapmalı?"}),
    el("ol",{class:"diag-steps"},...o.steps.map(t=>el("li",{text:t}))),
    plant?el("p",{class:"muted"},"Bu bitkinin bakımı: ",el("span",{text:`ışık — ${plant.care.light[1]}; su — ${plant.care.water[1]}`})):null,
    el("div",{class:"row"},
      el("button",{class:"btn ghost",type:"button",onclick:()=>openDiagnosis(plant)},"Başka bir belirti"),
      el("button",{class:"btn",type:"button",onclick:()=>toolDlg.close()},"Tamam")));
}
/* --- İki bitkiyi karşılaştır: aynı satırda bakım, zehirlilik, yer ve renkler; adres #karsilastir=a,b ile paylaşılır --- */
const PLACE_NAMES={ev:"Ev içi",balkon:"Balkon",bahce:"Bahçe",hediye:"Hediye"};
const LEVEL=["","Az","Orta","Bol"];
function easeScore(f){ return (f.care.light[0]>=3?1:0)+(f.care.water[0]>=3?1:0)+((PLACES[f.id]||[]).includes("ev")?0:1); } // 0 kolay … 3 zahmetli
const EASE_TEXT=["Kolay","Orta","Biraz zahmetli","Zahmetli"];
let cmpPrevHash="";
function openCompare(a=null,b=null){
  a=BY_ID[a?.id||a]||current||FLOWERS[0];
  b=BY_ID[b?.id||b]||FLOWERS.find(f=>f.id!==a.id&&(PLACES[f.id]||[]).some(p=>(PLACES[a.id]||[]).includes(p)))||FLOWERS[1];
  if(b.id===a.id) b=FLOWERS.find(f=>f.id!==a.id);
  if(!location.hash.startsWith("#karsilastir=")) cmpPrevHash=location.hash;
  try{ history.replaceState(null,"",`${location.pathname}#karsilastir=${a.id},${b.id}`); }catch(_){}
  const sorted=[...FLOWERS].sort((x,y)=>x.name.localeCompare(y.name,"tr"));
  const picker=(f,other,set)=>{ const s=el("select",{"aria-label":"Bitki seç",onchange:e=>set(BY_ID[e.target.value])},...sorted.map(x=>el("option",{value:x.id,selected:x.id===f.id,disabled:x.id===other.id},x.name))); return s; };
  const head=f=>{ const img=el("img",{alt:"",loading:"lazy"}); thumbFor(f,img); return el("div",{class:"cmp-head"},el("span",{class:"cmp-ph"},img),el("b",{text:f.name}),el("i",{class:"muted",text:f.latin})); };
  const diff=(x,y,more,less)=>x===y?null:el("p",{class:"cmp-note",text:x>y?more:less});
  const pet=f=>{ const safe=isPetSafe(f); return el("div",{class:"cmp-pet "+(safe?"safe":"bad")},svg(safe?ICON.paw:ICON.warn),el("span",{text:safe?"Kedi ve köpekler için zehirsiz":(f.toxic||"Bilgi yok")})); };
  const row=(label,fa,fb,note=null)=>[el("div",{class:"cmp-l",text:label}),el("div",{class:"cmp-c"},fa),el("div",{class:"cmp-c"},fb),note?el("div",{class:"cmp-n"},note):null];
  const swatches=f=>el("div",{class:"cmp-sw"},...f.colors.map(c=>el("span",{class:"c",title:`${c.n}: ${c.m}`,style:`background:${safeHex(c.hex)}`},el("span",{class:"sr",text:c.n}))));
  const lvl=(f,k)=>el("div",null,gauge(k==="light"?"sun":"drop",f.care[k][0]),el("div",{class:"small",text:`${LEVEL[f.care[k][0]]} · ${f.care[k][1]}`}));
  const both=(a.colors.map(c=>c.n)).filter(n=>b.colors.some(c=>c.n===n));
  toolFrame("İki bitkiyi karşılaştır",
    el("div",{class:"cmp-pick"},picker(a,b,x=>openCompare(x,b)),
      el("button",{type:"button",class:"chip",title:"Yer değiştir","aria-label":"Bitkilerin yerini değiştir",onclick:()=>openCompare(b,a)},"⇄"),
      picker(b,a,x=>openCompare(a,x))),
    el("div",{class:"cmp",role:"table","aria-label":`${a.name} ve ${b.name} karşılaştırması`},
      el("div",{class:"cmp-l"}),head(a),head(b),
      ...row("Tür",el("span",{text:a.kind}),el("span",{text:b.kind})),
      ...row("Bakım",el("span",{class:"lvl lvl-"+["hi","hi","mid","no"][easeScore(a)],text:EASE_TEXT[easeScore(a)]}),el("span",{class:"lvl lvl-"+["hi","hi","mid","no"][easeScore(b)],text:EASE_TEXT[easeScore(b)]})),
      ...row("Işık",lvl(a,"light"),lvl(b,"light"),diff(a.care.light[0],b.care.light[0],`${a.name} daha çok ışık ister.`,`${b.name} daha çok ışık ister.`)),
      ...row("Su",lvl(a,"water"),lvl(b,"water"),diff(a.care.water[0],b.care.water[0],`${a.name} daha sık sulanır.`,`${b.name} daha sık sulanır.`)),
      ...row("Sulama hatırlatması",el("span",{text:`${WATER_DAYS[a.care.water[0]]||7} günde bir`}),el("span",{text:`${WATER_DAYS[b.care.water[0]]||7} günde bir`})),
      ...row("Toprak",el("span",{text:a.care.soil}),el("span",{text:b.care.soil})),
      ...row("Sıcaklık",el("span",{text:a.care.temp}),el("span",{text:b.care.temp})),
      ...row("Nem",el("span",{text:a.care.humidity}),el("span",{text:b.care.humidity})),
      ...row("Evcil hayvan",pet(a),pet(b),isPetSafe(a)!==isPetSafe(b)?el("p",{class:"cmp-note",text:`Kedin ya da köpeğin varsa ${isPetSafe(a)?a.name:b.name} daha güvenli.`}):null),
      ...row("Nerede olur",el("span",{text:(PLACES[a.id]||[]).map(p=>PLACE_NAMES[p]).join(", ")||"—"}),el("span",{text:(PLACES[b.id]||[]).map(p=>PLACE_NAMES[p]).join(", ")||"—"})),
      ...row("Renkler",swatches(a),swatches(b),both.length?el("p",{class:"cmp-note",text:`İkisinde de var: ${both.join(", ")}`}):null)),
    el("div",{class:"row"},
      el("button",{class:"btn",type:"button",onclick:()=>{ toolDlg.close(); location.hash="rehber"; showFlower(a,0,{scroll:true}); }},`${a.name} bakımı`),
      el("button",{class:"btn",type:"button",onclick:()=>{ toolDlg.close(); location.hash="rehber"; showFlower(b,0,{scroll:true}); }},`${b.name} bakımı`),
      el("button",{class:"btn ghost",type:"button",onclick:async e=>{
        const url=`${location.origin}/#karsilastir=${a.id},${b.id}`;
        try{ if(navigator.share) await navigator.share({title:`${a.name} mı ${b.name} mı?`,url}); else { await navigator.clipboard.writeText(url); e.target.textContent="Bağlantı kopyalandı"; } }catch(_){}
      }},"Karşılaştırmayı paylaş")));
}
toolDlg?.addEventListener("close",()=>{ if(location.hash.startsWith("#karsilastir=")) try{ history.replaceState(null,"",location.pathname+cmpPrevHash); }catch(_){} });
document.getElementById("comparebtn")?.addEventListener("click",()=>openCompare(current));
document.getElementById("finderbtn")?.addEventListener("click",openFinder);
document.getElementById("diagbtn")?.addEventListener("click",()=>openDiagnosis(current&&BY_ID[current.id]?current:null));

/* =========================================================
   8c. TÜM BİTKİLER ve KOLEKSİYONLAR (/koleksiyon/:ad)
   ========================================================= */
const COLLECTIONS={
  "az-isik":{t:"Az ışıkta yaşayanlar",d:"Kuzeye bakan odalar ve pencereden uzak köşeler için: az ışığa en dayanıklı bitkiler.",f:f=>f.care.light[0]===1},
  "unutkanlar":{t:"Unutkanlar için",d:"Seyrek sulamayla yaşayan, kuraklığa dayanıklı bitkiler. Fazla su bunları öldürür, azı değil.",f:f=>f.care.water[0]===1},
  "evcil-dostu":{t:"Kedi ve köpek dostu",d:"Kedi ve köpekler için zehirsiz kabul edilen bitkiler. Yine de hayvanının bitkiyi kemirmesine izin verme.",f:f=>isPetSafe(f)},
  "ev-bitkileri":{t:"Ev bitkileri",d:"İç mekânda, saksıda yetişen bitkiler.",f:f=>(PLACES[f.id]||[]).includes("ev")},
  "gunesli-balkon":{t:"Güneşli balkon",d:"Günde birkaç saat doğrudan güneş alan balkon ve teraslar için.",f:f=>(PLACES[f.id]||[]).includes("balkon")&&f.care.light[0]===3},
  "bahce":{t:"Bahçe için",d:"Toprağa dikilip yıllarca yetişebilen bitkiler.",f:f=>(PLACES[f.id]||[]).includes("bahce")},
  "hediyelik":{t:"Hediyelik",d:"Kesme çiçek ya da saksı olarak hediye edilebilecekler.",f:f=>(PLACES[f.id]||[]).includes("hediye")},
  "mutfak":{t:"Mutfak bitkileri",d:"Pencere önünde yetişen, yemeğe ve çaya giren bitkiler.",f:f=>["feslegen","nane","biberiye","lavanta","zeytin","kekik","adacayi","limon","maydanoz","dereotu","roka","melisa","kisnis","frenksogani","limonotu","defne","stevya","caypapatyasi","zencefil","zerdecal","mercankosk","tarhun","rezene","anason","tere"].includes(f.id)},
  "kokulu":{t:"Kokulu bitkiler",d:"Kokusuyla odayı ya da balkonu dolduranlar.",f:f=>["yasemin","lavanta","gul","sumbul","zambak","nergis","feslegen","biberiye","nane","sardunya","frezya","sebboy","gardenya","leylak","igde","filbahri","monarda","alisum","akasya","hanimeli","morsalkim","manolya","kekik","adacayi","hoya","yildizyasemini","ihlamur","mersin","aksamsefasi","mimoza","husnuyusuf","sumbulteber","kokulumenekse","madagaskaryasemini","plumeria","kokulubezelye","melekborusu","kelebekcalisi","cadifindigi","mahonya","murver","kahve"].includes(f.id)},
  "kisin-acanlar":{t:"Kışın açanlar",d:"Kasım–şubat arasında renk veren bitkiler.",f:f=>["ataturkcicegi","siklamen","kalanso","kasimpati","orkide","kardelen","hercai","cuhacicegi","amarilis","kamelya","acelya","yilbasikaktusu","mimoza","cigdem","noelgulu","cadifindigi","funda","kisyasemini","mahonya","klivya"].includes(f.id)},
  "sebze-meyve":{t:"Sebze ve meyveler",d:"Bahçede, balkonda ya da saksıda yetişen, sofraya gelen bitkiler.",f:f=>/sebze|meyve/i.test(f.kind)||f.id==="muz"},
  "sukulentler":{t:"Sukulent ve kaktüsler",d:"Suyunu yaprağında ve gövdesinde saklayanlar. Çoğu bol ışık ve az su ister.",f:f=>/sukulent|kaktüs/i.test(f.kind)},
  "sarilicilar":{t:"Sarılan ve sarkanlar",d:"Pergola, tel ve çit saranlar ile askılı saksıdan sarkanlar.",f:f=>/sarılıcı|sarkan/i.test(f.kind)},
  "agaclar":{t:"Ağaçlar",d:"Bahçeye gölge, çiçek ya da meyve veren ağaçlar. Dikmeden önce büyüyünce kaplayacağı yeri hesapla.",f:f=>/ağaç|ağacı|palmiye/i.test(f.kind)&&(PLACES[f.id]||[]).includes("bahce")},
  "soganlilar":{t:"Soğanlı çiçekler",d:"Sonbaharda dikilip baharda açanlar; çiçek için kışın soğuğa ihtiyaç duyarlar.",f:f=>BULBS.includes(f.id)}
};
let browseColl=null, bLight=0, bWater=0, bQuery="", bPlace="", bSort="name";
// ad, Latince ad, diğer adlar ve tür içinde; yazılan her kelime bir kelimenin başıyla eşleşmeli
const browseText=new Map(FLOWERS.map(f=>[f.id," "+norm([f.name,f.latin,f.kind,...f.aliases].join(" "))]));
const browseHit=(f,q)=>norm(q).split(" ").every(t=>!t||browseText.get(f.id).includes(" "+t));
{ // arama kutusu ve seçimler sayfada sabit durur; yazarken odak kaybolmaz
  let t=0; const q=document.getElementById("bq");
  q?.addEventListener("input",()=>{ clearTimeout(t); t=setTimeout(()=>{ bQuery=q.value; renderBrowse(); },180); });
  document.getElementById("bplace")?.addEventListener("change",e=>{ bPlace=e.target.value; renderBrowse(); });
  document.getElementById("bsort")?.addEventListener("change",e=>{ bSort=e.target.value; renderBrowse(); });
}
function clearBrowse(){
  bLight=bWater=0; bQuery=bPlace="";
  for(const id of ["bq","bplace"]){ const x=document.getElementById(id); if(x) x.value=""; }
  if(petMode) setPetMode(false); else renderBrowse();
}
const LIGHT_OPTS=[[0,"Hepsi"],[1,"Az ışık"],[2,"Orta"],[3,"Bol güneş"]], WATER_OPTS=[[0,"Hepsi"],[1,"Az su"],[2,"Orta"],[3,"Sık sulama"]];
let browseObserver=null;
function browseThumb(f,img){
  // fotoğraf, kart ekrana yaklaşınca yüklenir (40 bitkinin hepsi birden istenmez)
  browseObserver ??= new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; browseObserver.unobserve(e.target);
    const fl=BY_ID[e.target.dataset.id]; if(fl) plantMedia(fl).then(m=>{ if(m.photos[0]){ e.target.src=m.photos[0].thumb; e.target.alt=`${fl.name} fotoğrafı`; } }); }),{rootMargin:"300px"});
  img.dataset.id=f.id; browseObserver.observe(img);
}
function renderBrowse(){
  const coll=browseColl&&COLLECTIONS[browseColl];
  document.getElementById("h-bitkiler").textContent=coll?coll.t:"Bütün bitkiler";
  document.getElementById("browse-lead").textContent=coll?coll.d:`Rehberdeki ${FLOWERS.length} bitkinin hepsi. Işığa, suya ve evcil hayvan dostu olmasına göre süzebilirsin.`;
  if(document.getElementById("v-bitkiler").classList.contains("on")) document.title=coll?`${coll.t} — ${SITE_TITLE}`:`Bütün bitkiler — ${SITE_TITLE}`;
  const go=(path,e)=>{ e.preventDefault(); history.pushState(null,"",path); route(); };
  document.getElementById("colls").replaceChildren(
    el("a",{class:"chip","aria-current":coll?null:"page",href:"/#bitkiler",onclick:e=>go("/#bitkiler",e)},"Hepsi"),
    ...Object.entries(COLLECTIONS).map(([k,c])=>el("a",{class:"chip","aria-current":browseColl===k?"page":null,href:`/koleksiyon/${k}`,onclick:e=>go(`/koleksiyon/${k}`,e)},c.t)));
  const seg=(label,opts,val,set)=>el("div",{class:"seg",role:"group","aria-label":label},el("span",{class:"seg-l",text:label}),
    ...opts.map(([v,t])=>el("button",{type:"button",class:"chip","aria-pressed":String(val===v),onclick:()=>{ set(v); renderBrowse(); }},t)));
  const pet=el("label",{class:"chip check petchip"},el("input",{type:"checkbox",class:"petmode",onchange:e=>setPetMode(e.target.checked)}),"Evcil hayvan dostu");
  pet.querySelector("input").checked=petMode;
  document.getElementById("bfilters").replaceChildren(seg("Işık",LIGHT_OPTS,bLight,v=>{bLight=v;}),seg("Sulama",WATER_OPTS,bWater,v=>{bWater=v;}),pet);
  let list=FLOWERS.filter(f=>(!coll||coll.f(f))&&(!bLight||f.care.light[0]===bLight)&&(!bWater||f.care.water[0]===bWater)&&(!bPlace||(PLACES[f.id]||[]).includes(bPlace))&&browseHit(f,bQuery));
  const before=list.length;
  if(petMode) list=list.filter(isPetSafe);
  if(bSort==="new") list.reverse(); // FLOWERS eklenme sırasındadır
  else list.sort((a,b)=>(bSort==="easy"?easeScore(a)-easeScore(b):0)||a.name.localeCompare(b.name,"tr"));
  document.getElementById("bcount").textContent=`${list.length} bitki`+(petMode&&before>list.length?` · ${before-list.length} zehirli bitki gizlendi`:"");
  const grid=document.getElementById("pgrid");
  if(!list.length){ grid.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Bu seçime uyan bitki yok"}),el("p",{text:bQuery?`“${clampStr(bQuery,40)}” ve seçtiğin süzgeçlerle eşleşen bitki bulunamadı.`:"Süzgeçlerden birini gevşetmeyi dene."}),el("button",{type:"button",class:"btn",onclick:clearBrowse},"Aramayı ve süzgeçleri temizle"))); return; }
  grid.replaceChildren(...list.map((f,i)=>{
    const img=el("img",{alt:"",decoding:"async"});
    // ilk 8 kart hemen; gerisi ekrana yaklaşınca
    if(i<8) plantMedia(f).then(m=>{ if(m.photos[0]){ img.src=m.photos[0].thumb; img.alt=`${f.name} fotoğrafı`; } }); else browseThumb(f,img);
    return el("a",{class:"pcard",href:`/bitki/${f.id}`,onclick:e=>{ e.preventDefault(); history.pushState(null,"",plantPath(f,0)); showFlower(f,0,{history:"none"}); route(); scrollTo({top:0}); }},
      el("span",{class:"pc-ph"},img,isPetSafe(f)?el("span",{class:"pc-pet",title:"Kedi ve köpekler için zehirsiz"},svg(ICON.paw)):null),
      el("span",{class:"pc-body"},el("b",{text:f.name}),el("i",{text:f.latin}),
        el("span",{class:"pc-kind",text:f.kind}),
        el("span",{class:"pc-meta"},gauge("sun",f.care.light[0]),gauge("drop",f.care.water[0]))));
  }));
}

/* =========================================================
   8d. MEVSİM TAKVİMİ — SEASONS metinlerinden iş listesi
   Metin cümleciklere bölünür; her cümlecik anlattığı işe yazılır. "no" kalıbı,
   işi yapmamayı söyleyen ya da kelimesi başka anlama gelen cümlecikleri eler.
   ========================================================= */
/* takvim-basla */
const CAL_TASKS=[
  {k:"ekim",t:"Ek ve dik",yes:/(^|\s)(ek|dik)(?=$|[\s,(])|dikim zamanı|ekim zamanı|soğan dikimi|tohum ekimi|dikim ve/i,no:/ek bir şey|gelecek yıl başka/i},
  {k:"hasat",t:"Topla",yes:/hasa[dt]|(^|\s)topla(nır)?(?=$|[\s,(])/i,no:/hastalıklı/i},
  {k:"budama",t:"Buda",yes:/(^|\s)buda(ma|ması|yıp|yabilirsin)?(?=$|[\s,:(])|(^|\s)uç al|kısalt|dalları seyrelt|seyreltme budaması/i,no:/budama yapma|bahara bırak/i},
  {k:"saksi",t:"Saksı değiştir, böl, çoğalt",yes:/saksı (değiş|yenile)|(^|\s)böl(?=$|[\s,])|bölerek|bölme|çelik(le|leri| al| kök)|çoğaltma zamanı/i,no:/kışlat$/i},
  {k:"gubre",t:"Gübrele",yes:/gübre|kompost/i,no:/gübresiz|gübre(leme)?yi (kes|bırak|azalt)|gübre verme(?=$|\s)/i},
  {k:"koruma",t:"Soğuktan koru",yes:/(dondan|donda|soğuktan|soğukta|malçla|geç dondan).*(koru|ört)|içeri(ye)? al|korunaklı|malç|donmayan|(^|\s)ört(?=$|[\s,])|donda örtü/i,no:/ilk dondan sonra|korur$|toprakla ört/i}
];
function calendarTasks(season,ids){
  const out=CAL_TASKS.map(t=>({k:t.k,t:t.t,items:[]}));
  for(const id of ids) for(const raw of (SEASONS[id]?.[season]||"").split(/[.;]\s+|[.;]$/)){
    const c=raw.trim(); if(!c) continue;
    CAL_TASKS.forEach((t,i)=>{ if(t.yes.test(c)&&!t.no.test(c)) out[i].items.push({id,text:c[0].toLocaleUpperCase("tr")+c.slice(1)}); });
  }
  return out.filter(t=>t.items.length);
}
/* takvim-bitir */
let calSeason=null, calPlace="", calMine=false;
const calOpen=new Set(); // "tümünü göster" denmiş işler
const CAL_FIRST=9;
function renderCalendar(){
  calSeason??=seasonOf();
  const mine=new Set(loadMy().map(x=>x.id)); if(!mine.size) calMine=false;
  document.title=`${SEASON_NAMES[calSeason]} bahçe takvimi — ${SITE_TITLE}`;
  document.getElementById("h-takvim").textContent=calSeason===seasonOf()?"Bu mevsim ne yapmalı?":`${SEASON_NAMES[calSeason]} işleri`;
  const seg=(label,opts,val,set)=>el("div",{class:"seg",role:"group","aria-label":label},el("span",{class:"seg-l",text:label}),
    ...opts.map(([v,t])=>el("button",{type:"button",class:"chip","aria-pressed":String(val===v),onclick:e=>{ set(v); calOpen.clear(); renderCalendar();
      document.querySelector(`#calfilters [aria-label="${label}"] [aria-pressed="true"]`)?.focus(); }},t)));
  const only=el("label",{class:"chip check"},el("input",{type:"checkbox",onchange:e=>{ calMine=e.target.checked; renderCalendar(); document.querySelector("#calfilters input")?.focus(); }}),"Yalnızca bitkilerim");
  only.querySelector("input").checked=calMine;
  document.getElementById("calfilters").replaceChildren(...nodes(
    seg("Mevsim",Object.entries(SEASON_NAMES),calSeason,v=>{calSeason=v;}),
    seg("Yer",[["","Hepsi"],["ev","Ev"],["balkon","Balkon"],["bahce","Bahçe"]],calPlace,v=>{calPlace=v;}),
    mine.size?only:null));
  const list=FLOWERS.filter(f=>(!calMine||mine.has(f.id))&&(!calPlace||(PLACES[f.id]||[]).includes(calPlace))).sort((a,b)=>a.name.localeCompare(b.name,"tr"));
  const tasks=calendarTasks(calSeason,list.map(f=>f.id));
  document.getElementById("calcount").textContent=tasks.length?`${new Set(tasks.flatMap(t=>t.items.map(i=>i.id))).size} bitki için iş var`:"";
  const open=(f,e)=>{ e.preventDefault(); history.pushState(null,"",plantPath(f,0)); showFlower(f,0,{history:"none"}); route(); scrollTo({top:0}); };
  const box=document.getElementById("calbox");
  if(!tasks.length){ box.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Bu mevsim özel bir iş yok"}),el("p",{text:"Seçtiğin bitkiler için ekim, budama ya da hasat notu yok. Sulamaya bakım kartındaki gibi devam et."}))); return; }
  box.replaceChildren(...tasks.map(t=>{
    const all=calOpen.has(t.k)||t.items.length<=CAL_FIRST+3, shown=all?t.items:t.items.slice(0,CAL_FIRST);
    return el("section",{class:"cal-task","aria-labelledby":"cal-"+t.k},
      el("h2",{id:"cal-"+t.k},t.t,el("span",{class:"muted",text:String(t.items.length)})),
      el("ul",{class:"cal-list"},...shown.map(i=>{ const f=BY_ID[i.id];
        return el("li",{class:mine.has(f.id)?"mine":null},el("a",{href:`/bitki/${f.id}`,onclick:e=>open(f,e)},f.name),mine.has(f.id)?el("span",{class:"cal-mine",text:"Bitkilerimde"}):null,el("p",{text:i.text})); })),
      all?null:el("button",{type:"button",class:"btn ghost",onclick:()=>{ calOpen.add(t.k); renderCalendar(); document.querySelectorAll(`#cal-${t.k} + ul a`)[CAL_FIRST]?.focus({preventScroll:true}); }},`${t.items.length-CAL_FIRST} bitki daha göster`));
  }));
}

/* =========================================================
   8e. ÖZEL GÜN REHBERİ — hangi gün, hangi çiçek; anlamlar bitkinin renk verisinden gelir
   ========================================================= */
/* ozelgun-basla */
const nthSunday=(y,m,n)=>{ const first=new Date(y,m,1).getDay(); return new Date(y,m,1+(7-first)%7+(n-1)*7); };
// p: [bitki, renk adı, neden]
const OCCASIONS=[
  {k:"sevgililer",t:"Sevgililer Günü",on:y=>new Date(y,1,14),d:"Kırmızı gül klasiktir ama tek seçenek değil. O hafta çiçekçiler yoğun olur; birkaç gün önceden ayırt.",
    p:[["gul","Kırmızı","En bilinen aşk çiçeği."],["lale","Kırmızı","Güle göre sade; şubat tam mevsimi."],["orkide","Pembe","Buketten çok daha uzun, haftalarca açık kalır."],["antoryum","Kırmızı","Kalp biçimli, evde yaşamaya devam eder."],["karanfil","Kırmızı","Vazoda en uzun dayananlardan."]]},
  {k:"kadinlar",t:"Dünya Kadınlar Günü",on:y=>new Date(y,2,8),d:"Birçok ülkede 8 Mart'ın simgesi mimozadır.",
    p:[["mimoza","Sarı","Günün geleneksel çiçeği."],["lale","Mor","Mart ayında mevsiminde."],["frezya","Sarı","Hoş kokulu ve zarif."],["gerbera","Turuncu","Canlı renkli, neşeli bir seçim."]]},
  {k:"anneler",t:"Anneler Günü",on:y=>nthSunday(y,4,2),d:"Mayısın ikinci pazarı. Saksı bitkisi, buketten uzun ömürlü bir hatıra olur.",
    p:[["karanfil","Pembe","Bu günün geleneksel çiçeği."],["sakayik","Pembe","Mayıs, en güzel zamanı."],["orkide","Beyaz","Haftalarca çiçekte kalır."],["ortanca","Pembe","Çiçeği geçince bahçeye dikilebilir."],["menekse","Mor","Pencere önünde yıl boyu açar."]]},
  {k:"babalar",t:"Babalar Günü",on:y=>nthSunday(y,5,3),d:"Haziranın üçüncü pazarı. Bakımı kolay ya da işe yarayan bitkiler iyi gider.",
    p:[["zeytin","Yeşil","Yıllarca yaşar, balkonda da olur."],["aycicegi","Sarı","Haziranda mevsiminde."],["biberiye","Yeşil","Mangalın yanına yakışır."],["zz","Yeşil","Sulamayı unutana göre."],["sukulent","Mavi-yeşil","Masa üstünde az ilgi ister."]]},
  {k:"ogretmenler",t:"Öğretmenler Günü",on:y=>new Date(y,10,24),d:"Sınıfça alınacaksa tek bir saksı, küçük buketlerden daha kalıcı olur.",
    p:[["kasimpati","Sarı","Kasım ayının çiçeği."],["gerbera","Pembe","Hayranlık anlatan tek dal bile yeter."],["orkide","Mor","Birlikte alınacak kalıcı bir hediye."],["menekse","Mor","Masaya sığan küçük saksı."]]},
  {k:"yilbasi",t:"Yılbaşı",on:y=>new Date(y,11,31),d:"Kışın açan saksılar sofrayı süsler, yeni yılda da büyür.",
    p:[["ataturkcicegi","Kırmızı","Yılbaşının simgesi; soğukta bekletme, taşırken sar."],["yilbasikaktusu","Pembe","Aralık ayında açar."],["amarilis","Kırmızı","Büyük ve gösterişli."],["siklamen","Kırmızı","Serin odayı sever."],["bambu","Yeşil","Yeni yıla şans dileği."]]},
  {k:"dogumgunu",t:"Doğum günü",d:"Sevdiği rengi biliyorsan ondan başla; bilmiyorsan neşeli renkler güvenlidir.",
    p:[["gerbera","Sarı","Neşeli ve uzun ömürlü."],["gul","Pembe","Hayranlık ve minnet."],["lale","Sarı","Kış sonu ve bahar doğum günleri için."],["orkide","Pembe","Uzun süre kalacak bir hediye."]]},
  {k:"yeniev",t:"Yeni ev",d:"Ev sahibinin bakım tecrübesini bilmiyorsan zor ölen bir bitki seç.",
    p:[["zeytin","Yeşil","Balkonu ya da bahçesi olana."],["paraagaci","Yeşil","Bolluk ve bereket dileği."],["pasakilici","Sarı kenarlı","Az ışıkta, az suyla yaşar."],["kurdele","Yeşil-beyaz","Kolay çoğalır, evcil hayvana zararsız."],["feslegen","Yeşil","Mutfağa küçük bir hediye."]]},
  {k:"yeniis",t:"Yeni iş ve açılış",d:"Ofiste gün ışığı azdır; dayanıklı, büyük yapraklılar uzun kalır.",
    p:[["bambu","Yeşil","Şans dileği, masaya sığar."],["zz","Yeşil","Az ışığa ve tatil haftalarına dayanır."],["kaucuk","Koyu yeşil","Girişe yakışan boylu bitki."],["orkide","Mor","Resmî ve şık."]]},
  {k:"gecmisolsun",t:"Geçmiş olsun",d:"Hastaneler çiçek kabul etmeyebilir, önce sor. Yoğun kokulu ve çok polenli çiçeklerden kaçın.",
    p:[["gerbera","Turuncu","Neredeyse kokusuz, neşeli."],["orkide","Beyaz","Kokusu hafif, bakımı az."],["sukulent","Mavi-yeşil","Kokusuz ve küçük; eve de götürülür."],["menekse","Mor","Kokusuz küçük saksı."]]},
  {k:"ozur",t:"Özür ve gönül alma",d:"Çiçeğin yanına iki satır not eklemek, büyük buketten etkilidir.",
    p:[["sumbul","Mor","Çiçek dilinde açıkça af dileme."],["lale","Beyaz","Af ve saygı."],["ortanca","Mavi","Anlayış ve af."],["barisicegi","Beyaz","Adı üstünde."]]},
  {k:"bassagligi",t:"Başsağlığı",d:"Sade ve beyaz ağırlıklı seçimler uygundur. Aile çelenk yerine bağış istiyorsa ona uy.",
    p:[["gala","Beyaz","Sade ve ağırbaşlı."],["orkide","Beyaz","Zarafet ve saygı."],["zambak","Beyaz","Geleneksel taziye çiçeği; kedili eve gönderme."],["kasimpati","Beyaz","Birçok kültürde anma çiçeği."]]}
];
function nextOccasions(now){ // tarihi olanlar, en yakından başlayarak
  const day=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  return OCCASIONS.filter(o=>o.on).map(o=>{ let d=o.on(day.getFullYear()); if(d<day) d=o.on(day.getFullYear()+1); return {o,d,left:Math.round((d-day)/864e5)}; }).sort((a,b)=>a.left-b.left);
}
/* ozelgun-bitir */
const leftText=n=>n===0?"Bugün":n===1?"Yarın":`${n} gün kaldı`;
let occKey=null;
function renderOccasions(){
  const up=nextOccasions(new Date()), order=[...up.map(x=>x.o),...OCCASIONS.filter(o=>!o.on)];
  occKey??=order[0].k;
  const o=OCCASIONS.find(x=>x.k===occKey), when=up.find(x=>x.o===o);
  document.title=`Özel gün rehberi — ${SITE_TITLE}`;
  const pet=el("label",{class:"chip check"},el("input",{type:"checkbox",class:"petmode",onchange:e=>{ setPetMode(e.target.checked); document.querySelector("#occchips input")?.focus(); }}),"Evcil hayvan dostu");
  pet.querySelector("input").checked=petMode;
  document.getElementById("occchips").replaceChildren(
    ...order.map(x=>el("button",{type:"button",class:"chip","aria-pressed":String(x===o),onclick:()=>{ occKey=x.k; renderOccasions(); document.querySelector('#occchips [aria-pressed="true"]')?.focus(); }},x.t)),pet);
  const picks=o.p.map(([id,color,why])=>({f:BY_ID[id],ci:Math.max(0,BY_ID[id].colors.findIndex(c=>c.n===color)),why})), shown=petMode?picks.filter(x=>isPetSafe(x.f)):picks;
  const open=(x,e)=>{ e.preventDefault(); history.pushState(null,"",plantPath(x.f,x.ci)); showFlower(x.f,x.ci,{history:"none"}); route(); scrollTo({top:0}); };
  const shop=x=>{ mQuery=x.f.name; document.getElementById("mq").value=x.f.name; for(const id of ["fcat","fcity"]) document.getElementById(id).value=""; for(const id of ["fstock","ffav"]) document.getElementById(id).checked=false; location.hash="pazar"; };
  document.getElementById("occbox").replaceChildren(...nodes(
    el("h2",null,o.t,when?el("span",{class:"muted",text:`${new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"long",weekday:"long"}).format(when.d)} · ${leftText(when.left)}`}):null),
    el("p",{class:"occ-tip",text:o.d}),
    shown.length?el("div",{class:"pgrid"},...shown.map(x=>{ const c=x.f.colors[x.ci], img=el("img",{alt:"",decoding:"async"}); browseThumb(x.f,img);
      return el("article",{class:"pcard occ"},
        el("span",{class:"pc-ph"},img,isPetSafe(x.f)?el("span",{class:"pc-pet",title:"Kedi ve köpekler için zehirsiz"},svg(ICON.paw)):null),
        el("div",{class:"pc-body"},el("a",{class:"occ-nm",href:plantPath(x.f,x.ci),onclick:e=>open(x,e)},x.f.name),
          el("span",{class:"occ-color"},el("span",{class:"dot",style:`background:${safeHex(c.hex)}`}),`${c.n}: ${c.m}`),
          el("p",{text:x.why}),
          el("button",{type:"button",class:"linkbtn small",onclick:()=>shop(x),"aria-label":`${x.f.name}: çiçekçilerde ara`},"Çiçekçilerde ara"))); }))
      :el("div",{class:"empty"},el("h3",{text:"Bu gün için evcil hayvan dostu önerimiz yok"}),el("p",{text:"Süzgeci kapatırsan bütün önerileri görürsün."})),
    petMode&&picks.length>shown.length&&shown.length?el("p",{class:"muted",text:`${picks.length-shown.length} zehirli bitki gizlendi.`}):null));
}
function paintOccasionLink(){
  const a=document.getElementById("occlink"), n=nextOccasions(new Date())[0]; if(!a) return;
  a.textContent=n.left<=30?`${n.o.t} çiçekleri: ${leftText(n.left).toLocaleLowerCase("tr")}`:"Özel gün rehberi";
  a.onclick=()=>{ if(n.left<=30) occKey=n.o.k; };
}

/* =========================================================
   9a. KAYDIRINCA SAÇILAN TAÇ YAPRAKLAR (2B tuval, hafif)
   Aşağı kaydırdıkça seçili çiçeğin renginde yapraklar sahneden kopup ekrana dağılır.
   prefers-reduced-motion açıksa hiç çalışmaz; sekme gizliyken durur.
   ========================================================= */
const Petals=(()=>{
  if(reduced) return {burst(){}};
  const cv=el("canvas",{class:"petals","aria-hidden":"true"}); document.body.append(cv);
  const ctx=cv.getContext("2d"); let W=0,H=0,dpr=1,list=[],raf=0,lastY=scrollY,carry=0;
  const MAX=80;
  const fit=()=>{ dpr=Math.min(devicePixelRatio||1,2); W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
  fit(); addEventListener("resize",fit);
  const palette=()=>{ if(!current) return ["#D46F8C","#E9AE35"]; const sel=safeHex(current.colors[currentColor].hex); return [sel,sel,sel,...current.colors.map(c=>safeHex(c.hex))]; };
  const lighten=(hex,k)=>{ const n=parseInt(hex.slice(1),16); const f=v=>Math.round(v+(255-v)*k); return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`; };
  function spawn(n){
    // yapraklar sahneden (görünüyorsa) ya da ekranın üstünden kopar
    const r=stageHost.getBoundingClientRect(), fromStage=r.bottom>0&&r.top<H&&document.getElementById("v-rehber").classList.contains("on");
    const pal=palette();
    for(let i=0;i<n&&list.length<MAX;i++){
      const x=fromStage?r.left+r.width*(.3+Math.random()*.4):Math.random()*W, y=fromStage?r.top+r.height*(.25+Math.random()*.3):-20;
      const a=Math.random()*Math.PI*2, sp=fromStage?1.5+Math.random()*3:0;
      list.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(fromStage?1:0)+.4,rot:Math.random()*6.3,vr:(Math.random()-.5)*.08,sway:Math.random()*6.3,
        s:7+Math.random()*9,c:pal[(Math.random()*pal.length)|0],age:0});
    }
    if(!raf) raf=requestAnimationFrame(tick);
  }
  function drawPetal(p){
    const flip=Math.cos(p.sway*1.3); // dönerken ince görünür: sahte 3B
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.scale(1,.35+.65*Math.abs(flip));
    const g=ctx.createLinearGradient(0,-p.s,0,p.s); g.addColorStop(0,lighten(p.c,.55)); g.addColorStop(1,p.c);
    ctx.fillStyle=g; ctx.globalAlpha=Math.min(1,p.age/8)*Math.max(0,Math.min(1,(H+20-p.y)/80));
    ctx.beginPath(); ctx.moveTo(0,-p.s);
    ctx.bezierCurveTo(p.s*.85,-p.s*.55,p.s*.6,p.s*.75,0,p.s); ctx.bezierCurveTo(-p.s*.6,p.s*.75,-p.s*.85,-p.s*.55,0,-p.s);
    ctx.fill(); ctx.globalAlpha*=.25; ctx.strokeStyle=lighten(p.c,.8); ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(0,-p.s*.7); ctx.lineTo(0,p.s*.8); ctx.stroke(); // damar
    ctx.restore();
  }
  function tick(){
    raf=0; if(document.hidden){ list=[]; ctx.clearRect(0,0,W,H); return; }
    ctx.clearRect(0,0,W,H);
    for(const p of list){ p.age++; p.sway+=.05; p.vx*=.985; p.vy=p.vy*.985+.045; p.x+=p.vx+Math.sin(p.sway)*.7; p.y+=p.vy; p.rot+=p.vr; drawPetal(p); }
    list=list.filter(p=>p.y<H+40&&p.x>-60&&p.x<W+60);
    if(list.length) raf=requestAnimationFrame(tick);
  }
  addEventListener("scroll",()=>{
    const dy=scrollY-lastY; lastY=scrollY;
    const v=document.querySelector("section.view.on")?.id;
    if(dy<=0||(v!=="v-rehber"&&v!=="v-renkler")) return;
    carry+=Math.min(dy,240)/38; const n=carry|0; carry-=n; if(n) spawn(n);
  },{passive:true});
  return {burst:n=>spawn(n)};
})();

/* =========================================================
   9b. BİTKİLERİM — sulama hatırlatıcısı (yalnızca bu tarayıcıda)
   ========================================================= */
const MY_KEY="sera.bitkilerim.v1", DAY=864e5;
const WATER_DAYS={1:14,2:7,3:3}; // bakım kartındaki su düzeyi -> varsayılan sulama aralığı (gün)
const INTERVALS=[2,3,4,5,7,10,14,21];
function cleanMy(raw){ // tarayıcıdaki kayıt da, yedek dosyası da güvenilmez sayılır
  const seen=new Set();
  return (Array.isArray(raw)?raw:[]).filter(x=>x&&typeof x.id==="string"&&Object.hasOwn(BY_ID,x.id)&&!seen.has(x.id)&&seen.add(x.id)).filter(x=>x&&BY_ID[x.id]).slice(0,60).map(x=>({
      id:x.id, ci:Math.max(0,Math.min(BY_ID[x.id].colors.length-1,Math.floor(+x.ci||0))),
      every:INTERVALS.includes(+x.every)?+x.every:WATER_DAYS[BY_ID[x.id].care.water[0]]||7,
      last:validTime(x.last)?+x.last:Date.now(), added:validTime(x.added)?+x.added:Date.now(), ...(x.in===true?{in:true}:{})})); // in: "içeri aldım" denmiş
}
const validTime=t=>Number.isFinite(+t)&&+t>0&&+t<=Date.now()+DAY;
function loadMy(){ try{ return cleanMy(JSON.parse(localStorage.getItem(MY_KEY)||"[]")); }catch(e){ return []; } }
function saveMy(list){ try{ localStorage.setItem(MY_KEY,JSON.stringify(list)); }catch(e){} paintDueBadge(); pushSync(); }
const startOfDay=t=>{ const d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); };
const nextDue=x=>startOfDay(x.last)+x.every*DAY;
const daysLeft=x=>Math.round((nextDue(x)-startOfDay(Date.now()))/DAY);
function paintDueBadge(){
  const n=loadMy().filter(x=>daysLeft(x)<=0).length, b=document.getElementById("duebadge");
  b.hidden=!n; b.textContent=n?String(n):""; b.setAttribute("aria-label",n?`${n} bitki bugün su istiyor`:"");
}
function myPlantButton(f){
  const has=()=>loadMy().some(x=>x.id===f.id);
  const btn=el("button",{type:"button",class:"btn ghost",onclick:()=>{
    let list=loadMy();
    if(has()){ location.hash="bitkilerim"; return; }
    list.push({id:f.id,ci:currentColor,every:WATER_DAYS[f.care.water[0]]||7,last:Date.now(),added:Date.now()});
    saveMy(list); paint();
  }});
  const paint=()=>{ btn.textContent=has()?"Bitkilerimde ✓ — listeye git":"Bitkilerime ekle"; };
  paint();
  return el("div",{class:"myplant"},btn,el("button",{type:"button",class:"btn ghost",onclick:()=>openCompare(f)},"Başka bir bitkiyle karşılaştır"),el("span",{class:"muted",text:`Varsayılan: ${WATER_DAYS[f.care.water[0]]||7} günde bir sulama hatırlatması`}));
}
function dueText(n){ return n<0?`${-n} gün gecikti`:n===0?"Bugün sulanmalı":n===1?"Yarın":`${n} gün sonra`; }
function renderMy(){
  const box=document.getElementById("mybox"), list=loadMy().sort((a,b)=>nextDue(a)-nextDue(b));
  if(list.length) jCounts().then(c=>document.querySelectorAll("#mybox .jbtn").forEach(b=>{ const n=c[b.dataset.id]; b.textContent=n?`Günlük (${n})`:"Günlük"; }));
  if(!list.length){
    box.replaceChildren(el("div",{class:"empty"},el("h3",{text:"Henüz bitki eklemedin"}),
      el("p",{text:"Bakım rehberinde bir bitki aç ve “Bitkilerime ekle”ye bas. Sulama günü gelince burada ve sekmede gösteririz."}),
      el("a",{class:"btn",href:"#rehber",style:"display:inline-block;text-decoration:none"},"Bakım rehberine git")),
      backupBox(false));
    return;
  }
  const fmt=t=>new Intl.DateTimeFormat("tr-TR",{weekday:"long",day:"numeric",month:"long"}).format(t);
  const update=(id,fn)=>{ const l=loadMy(); const x=l.find(y=>y.id===id); if(x){ fn(x,l); saveMy(l.filter(y=>!y.gone)); } renderMy(); };
  box.replaceChildren(
    weatherBox(list),
    el("ul",{class:"mylist"},...list.map(x=>{
      const f=BY_ID[x.id], c=f.colors[x.ci], n=daysLeft(x);
      const sel=el("select",{"aria-label":`${f.name} sulama aralığı`,onchange:e=>update(x.id,y=>{ y.every=+e.target.value; })},
        ...INTERVALS.map(d=>el("option",{value:String(d),selected:d===x.every},`${d} günde bir`)));
      return el("li",{class:n<=0?"due":null},
        el("span",{class:"c",style:`background:${safeHex(c.hex)}`}),
        el("div",null,
          el("a",{href:plantPath(f,x.ci),class:"nm",onclick:e=>{ e.preventDefault(); history.pushState(null,"",plantPath(f,x.ci)); showFlower(f,x.ci,{history:"none"}); route(); }},`${c.n} ${f.name.toLocaleLowerCase("tr")}`),
          el("div",{class:"when",text:`${dueText(n)} · ${fmt(nextDue(x))}`}),
          el("div",{class:"muted",text:f.care.water[1]})),
        el("div",{class:"acts"},
          el("button",{class:n<=0?"btn":"btn ghost",type:"button",onclick:()=>{ jAdd({plant:x.id,t:Date.now(),kind:"water",text:"",h:0,photo:null}); update(x.id,y=>{ y.last=Date.now(); }); }},"Suladım"),
          sel,
          el("button",{class:"btn ghost jbtn",type:"button","data-id":x.id,onclick:()=>openJournal(x)},"Günlük"),
          x.in?el("button",{class:"linkbtn small",type:"button",title:"İçerideyken don ve sıcak uyarısı verilmez",onclick:()=>update(x.id,y=>{ delete y.in; })},"Dışarı çıkardım"):null,
          el("button",{class:"linkbtn small",type:"button",onclick:()=>{ if(confirm(`${f.name} listenden çıkarılsın mı? Bu bitkinin günlüğü de silinir.`)){ jDelPlant(x.id); update(x.id,y=>{ y.gone=true; }); } }},"Çıkar")));
    })),
    el("div",{class:"row mytools"},
      el("button",{class:"btn ghost",type:"button",onclick:()=>downloadIcs(list)},"Takvimime ekle (.ics)")),
    pushBox(),
    backupBox(true),
    el("p",{class:"muted",text:"Takvim dosyası, telefonunun takviminde her bitki için tekrarlayan bir sulama hatırlatması oluşturur."}));
}
/* --- don ve sıcak uyarısı: seçilen ilin tahmini × bitkinin soğuk eşiği --- */
/* hava-basla */
// Bu sıcaklıkta ya da altında dışarıdaki bitki korunmalı (°C). Bakım kartında "−15–30 °C" gibi eksi alt sınır yazanlar oradan okunur.
const COLD={
  "10":"pasakilici feslegen dikenlertaci plumeria zencefil zerdecal kolius mandevilla hibiskus begonya muz iksora ahimenes krosandra altinkarides helikonya",
  "5":"kaktus aloe sukulent paraagaci yukka kalanso esekkuyrugu orkidekaktusu fenercicegi melekborusu begonvil gerbera cennetkusu avokado domates biber patlican salatalik kabak fasulye atescicegi horozibigi gomfrena rozetcicegi tere limonotu stevya fusya lantana sardunya plumbago camguzeli torenya sumbulteber alevzambagi kana mango ejdermeyvesi angelonya pentas karidescicegi",
  "2":"limon sikas aeonium petunya kadife zinya kozmos portulaka mine bakopa lobelya bidens vapurdumani latincicegi gunduzsefasi aycicegi glayol dalya gala aksamsefasi anason siklamen cancicegi agapantus patates bamya misir karpuz kavun semizotu karagozlusuzan kalibrahoa skaevola sinerarya",
  "-2":"gazanya nemesya diasya afrikapapatyasi agav protea ranunkulus anemon frezya limonyum olmezcicek lisyantus cuhacicegi marul kisnis dereotu kumzambagi alstromerya kokulubezelye",
  "-5":"cilek nane biberiye yasemin zakkum kamelya aslanagzi sebboy aynisefa karanfil kasimpati mercankosk adacayi kekik rezene maydanoz roka turp havuc ispanak melisa ortanca caypapatyasi"
};
const COLD_BY_ID=Object.fromEntries(Object.entries(COLD).flatMap(([t,ids])=>ids.split(" ").map(id=>[id,+t])));
const coldLimit=f=>{ const m=f.care.temp.match(/^[−-](\d+)/); return COLD_BY_ID[f.id]??(m?-m[1]:null); }; // null: soğuğa dayanıklı
const HOT_DAY=35;
const heatShy=f=>{ const m=f.care.temp.match(/[–-](\d+) °C/); return f.care.water[0]===3||(!!m&&+m[1]<=25); };
const isOutdoor=f=>(PLACES[f.id]||[]).some(p=>p==="balkon"||p==="bahce");
function weatherAlerts(plants,w){
  const cold=[], heat=[], out=plants.filter(isOutdoor);
  for(const f of out){
    const lim=coldLimit(f), n=lim===null?null:w.nights.find(x=>x.min<=lim);
    if(n) cold.push({f,n,todo:lim>=2?((PLACES[f.id].includes("bahce")?"Saksıdaysa içeri al, topraktaysa üstünü ört.":"Dışarıdaysa içeri al.")):"Kökünü malçla; saksıdaysa duvar dibine çek ve sar."});
    const h=heatShy(f)?w.days.find(x=>x.max>=HOT_DAY):null;
    if(h) heat.push({f,n:h,todo:"Sabah erken derin sula, öğle güneşinden koru."});
  }
  return {cold:cold.sort((a,b)=>a.n.d<b.n.d?-1:a.n.d>b.n.d?1:0),heat};
}
/* hava-bitir */
const CITY_NAMES="Adana,Adıyaman,Afyonkarahisar,Ağrı,Aksaray,Amasya,Ankara,Antalya,Ardahan,Artvin,Aydın,Balıkesir,Bartın,Batman,Bayburt,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Düzce,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkari,Hatay,Iğdır,Isparta,İstanbul,İzmir,Kahramanmaraş,Karabük,Karaman,Kars,Kastamonu,Kayseri,Kilis,Kırıkkale,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Mardin,Mersin,Muğla,Muş,Nevşehir,Niğde,Ordu,Osmaniye,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Şanlıurfa,Şırnak,Tekirdağ,Tokat,Trabzon,Tunceli,Uşak,Van,Yalova,Yozgat,Zonguldak".split(",");
const CITY_KEY="sera.sehir.v1", CITY_BY_KEY=new Map(CITY_NAMES.map(n=>[norm(n),n]));
const loadCity=()=>{ try{ const c=localStorage.getItem(CITY_KEY); return CITY_BY_KEY.has(c)?c:""; }catch(e){ return ""; } };
let wCache=null; // {city,t,p}: aynı ilin tahmini yarım saat yeniden istenmez
function getWeather(city){
  if(wCache?.city===city&&Date.now()-wCache.t<18e5) return wCache.p;
  const list=(a,k)=>(Array.isArray(a)?a:[]).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x?.d||"")&&Number.isFinite(x[k])).slice(0,3).map(x=>({d:x.d,[k]:x[k]}));
  const p=fetch(`/api/weather?city=${city}`).then(r=>r.ok?r.json():null).then(d=>{ const w={nights:list(d?.nights,"min"),days:list(d?.days,"max")}; if(!w.nights.length) throw 0; return w; })
    .catch(()=>{ if(wCache?.p===p) wCache=null; return null; });
  wCache={city,t:Date.now(),p}; return p;
}
const dayWord=(d,night)=>{
  const ref=isoDay(Date.now()-(night?7*36e5:0)), diff=Math.round((Date.parse(d)-Date.parse(ref))/DAY);
  const name=diff===0?(night?"Bu":"Bugün"):diff===1?"Yarın":new Intl.DateTimeFormat("tr-TR",{weekday:"long",timeZone:"UTC"}).format(Date.parse(d));
  return night?`${name} gece${diff>1?"si":""}`:name;
};
const deg=n=>`${n<0?"−":""}${Math.abs(n)} °C`;
function weatherBox(list){
  const city=loadCity(), body=el("div",{"aria-live":"polite"});
  const sel=el("select",{id:"wcity",onchange:e=>{ try{ e.target.value?localStorage.setItem(CITY_KEY,e.target.value):localStorage.removeItem(CITY_KEY); }catch(_){} renderMy(); document.getElementById("wcity")?.focus(); }},
    el("option",{value:""},"Şehrini seç"),...CITY_NAMES.map(n=>el("option",{value:norm(n),selected:norm(n)===city},n)));
  const box=el("section",{class:"weather","aria-labelledby":"h-weather"},
    el("div",{class:"weather-top"},el("h2",{class:"side-h",id:"h-weather",text:"Don ve sıcak uyarısı"}),el("label",{class:"sr",for:"wcity",text:"Hava tahmini için şehir"}),sel),body);
  if(!city){ body.append(el("p",{class:"muted",text:"Şehrini seç; gece soğuyacaksa ya da aşırı sıcak geliyorsa hangi bitkini koruman gerektiğini burada söyleyelim."})); return box; }
  body.append(el("p",{class:"muted",text:"Tahmin alınıyor…"}));
  getWeather(city).then(w=>{
    if(!w){ body.replaceChildren(el("p",{class:"muted",text:"Hava tahmini şu an alınamadı. Biraz sonra yeniden dene."})); return; }
    const a=weatherAlerts(list.filter(x=>!x.in).map(x=>BY_ID[x.id]),w), hot=w.days.some(x=>x.max>=HOT_DAY);
    const indoor=id=>{ const l=loadMy(), x=l.find(y=>y.id===id); if(x){ x.in=true; saveMy(l); } renderMy(); };
    const rows=(title,items,night)=>items.length?el("div",{class:"alert "+(night?"cold":"heat")},el("h3",{text:title}),el("ul",null,...items.map(({f,n,todo})=>
      el("li",null,el("div",null,el("b",{text:f.name}),el("span",{text:` ${dayWord(n.d,night)} ${deg(night?n.min:n.max)}. ${todo}`})),
        night?el("button",{type:"button",class:"btn ghost",onclick:()=>indoor(f.id),"aria-label":`${f.name}: içeri aldım`},"İçeri aldım"):null)))):null;
    body.replaceChildren(...nodes(
      el("ul",{class:"nights"},...w.nights.map(n=>el("li",{class:n.min<=0?"frost":null},el("span",{text:dayWord(n.d,true)}),el("b",{text:deg(n.min)})))),
      rows(w.nights.some(n=>n.min<=0)?"Don geliyor: bunları koru":"Gece serin: bunları koru",a.cold,true),
      rows("Aşırı sıcak: bunlara dikkat",a.heat,false),
      a.cold.length||a.heat.length?null:el("p",{text:hot?"Çok sıcak günler var; sulamayı sabah erken yap. Listendeki bitkiler için özel bir uyarı yok.":"Önümüzdeki üç gece listendeki bitkiler için tehlike görünmüyor."}),
      el("p",{class:"muted small"},"İl merkezi için tahmindir; çukur ve açık yerler birkaç derece daha soğuk olabilir. Veri: ",el("a",{href:"https://www.met.no/en",target:"_blank",rel:"noopener noreferrer"},"MET Norway"),", CC BY 4.0.")));
  });
  return box;
}
/* --- bitki günlüğü: notlar, sulama geçmişi, boy ölçümü ve fotoğraflar; yalnızca bu tarayıcıda (IndexedDB) --- */
const JDB="sera-gunluk", JSTORE="entries";
let jdbP=null;
function jdb(){
  return jdbP??=new Promise((res,rej)=>{
    if(!("indexedDB" in window)){ rej(new Error("no-idb")); return; }
    const r=indexedDB.open(JDB,1);
    r.onupgradeneeded=()=>{ const s=r.result.createObjectStore(JSTORE,{keyPath:"id",autoIncrement:true}); s.createIndex("plant","plant"); };
    r.onsuccess=()=>res(r.result); r.onerror=()=>{ jdbP=null; rej(r.error); };
  });
}
async function jTx(mode,fn){ const db=await jdb(); return new Promise((res,rej)=>{ const tx=db.transaction(JSTORE,mode); const out=fn(tx.objectStore(JSTORE)); tx.oncomplete=()=>res(out?.result??out); tx.onerror=()=>rej(tx.error); tx.onabort=()=>rej(tx.error); }); }
async function jList(plant){ try{ const all=await jTx("readonly",s=>s.index("plant").getAll(plant)); return (all||[]).sort((a,b)=>b.t-a.t); }catch(e){ return null; } }
async function jAdd(e){ try{ await jTx("readwrite",s=>s.add(e)); return true; }catch(err){ return false; } }
async function jDel(id){ try{ await jTx("readwrite",s=>s.delete(id)); }catch(e){} }
async function jDelPlant(plant){ try{ const keys=await jTx("readonly",s=>s.index("plant").getAllKeys(plant)); await jTx("readwrite",s=>{ for(const k of keys||[]) s.delete(k); }); }catch(e){} }
async function jCounts(){ const out={}; try{ const all=await jTx("readonly",s=>s.getAll()); for(const e of all||[]) out[e.plant]=(out[e.plant]||0)+1; }catch(e){} return out; }

const fmtCm=v=>`${Number(v).toLocaleString("tr-TR",{maximumFractionDigits:1})} cm`;
const JKIND={water:"Sulandı",note:"Not",photo:"Fotoğraf",height:"Boy ölçümü"};
let jUrls=[];
function jRevoke(){ jUrls.forEach(u=>URL.revokeObjectURL(u)); jUrls=[]; }
toolDlg?.addEventListener("close",jRevoke);
function growthChart(rows){ // tek seri: boy (cm) zamana göre; lejant yok, başlık seriyi adlandırır
  const pts=rows.filter(e=>e.h>0).sort((a,b)=>a.t-b.t); if(pts.length<2) return null;
  const W=520,H=140,P={l:34,r:12,t:14,b:22}, t0=pts[0].t, t1=pts.at(-1).t, span=Math.max(1,t1-t0);
  const max=Math.max(...pts.map(p=>p.h)), nice=Math.ceil(max/5)*5||5;
  const x=t=>P.l+(t-t0)/span*(W-P.l-P.r), y=h=>P.t+(1-h/nice)*(H-P.t-P.b);
  const g=sEl("svg",{viewBox:`0 0 ${W} ${H}`,class:"growth",role:"img","aria-label":`Boy: ${fmtCm(pts[0].h)} → ${fmtCm(pts.at(-1).h)}`});
  for(const v of [0,nice/2,nice]) g.append(sEl("line",{x1:P.l,x2:W-P.r,y1:y(v),y2:y(v),class:v?"grid":"base"}),sEl("text",{x:P.l-6,y:y(v)+4,"text-anchor":"end",class:"tick"},`${Math.round(v)}`));
  g.append(sEl("polyline",{points:pts.map(p=>`${x(p.t).toFixed(1)},${y(p.h).toFixed(1)}`).join(" "),class:"gline"}));
  pts.forEach((p,i)=>{ const c=sEl("circle",{cx:x(p.t),cy:y(p.h),r:4.5,class:"gdot"},sEl("title",{},`${fmtDay(istDay(new Date(p.t)))}: ${fmtCm(p.h)}`)); g.append(c);
    if(i===0||i===pts.length-1) g.append(sEl("text",{x:x(p.t),y:y(p.h)-10,"text-anchor":i?"end":"start",class:"glabel"},fmtCm(p.h))); });
  g.append(sEl("text",{x:P.l,y:H-6,class:"tick"},fmtDay(istDay(new Date(t0)))),sEl("text",{x:W-P.r,y:H-6,"text-anchor":"end",class:"tick"},fmtDay(istDay(new Date(t1)))));
  const diff=pts.at(-1).h-pts[0].h;
  return el("figure",{class:"chart"},el("figcaption",null,el("span",{text:"Boy (cm)"}),el("span",{class:"muted",text:diff?`${diff>0?"+":"−"}${fmtCm(Math.abs(Math.round(diff*10)/10))}`:"değişmedi"})),g);
}
async function openJournal(x){
  const f=BY_ID[x.id]; if(!f) return;
  jRevoke();
  const rows=await jList(f.id);
  if(rows===null){ toolFrame(`${f.name} günlüğü`,el("p",{text:"Bu tarayıcı günlüğü saklayamıyor (gizli pencere ya da depolama kapalı olabilir)."})); return; }
  const note=el("textarea",{id:"j-note",maxlength:"500",rows:"3",placeholder:"Yeni yaprak çıkardı, saksısını değiştirdim…"});
  const hIn=el("input",{id:"j-h",type:"number",min:"0",max:"500",step:"0.5",inputmode:"decimal",placeholder:"cm"});
  const file=el("input",{id:"j-photo",type:"file",accept:"image/jpeg,image/png,image/webp"});
  const err=el("p",{class:"err","aria-live":"polite"});
  const form=el("form",{class:"jform",onsubmit:async e=>{
    e.preventDefault(); err.textContent="";
    const text=clampML(note.value,500).trim(), h=hIn.value===""?0:Math.round(Number(hIn.value)*10)/10;
    if(hIn.value!==""&&!(h>0&&h<=500)){ err.textContent="Boy 0 ile 500 cm arasında olmalı."; return; }
    let photo=null;
    if(file.files[0]){ if(file.files[0].size>15e6){ err.textContent="Fotoğraf 15 MB’den küçük olmalı."; return; }
      try{ photo=await reencode(file.files[0],1280); }catch(_){ err.textContent="Fotoğraf okunamadı."; return; } }
    if(!text&&!h&&!photo){ err.textContent="Bir not yaz, boy gir ya da fotoğraf seç."; return; }
    const ok=await jAdd({plant:f.id,t:Date.now(),kind:photo?"photo":h&&!text?"height":"note",text,h,photo});
    if(!ok){ err.textContent="Kaydedilemedi; tarayıcının depolama alanı dolu olabilir."; return; }
    openJournal(x);
  }},
    el("div",{class:"field"},el("label",{for:"j-note",text:"Not"}),note),
    el("div",{class:"two"},el("div",{class:"field"},el("label",{for:"j-h",text:"Boy (isteğe bağlı)"}),hIn),el("div",{class:"field"},el("label",{for:"j-photo",text:"Fotoğraf (isteğe bağlı)"}),file)),
    el("button",{class:"btn",type:"submit"},"Günlüğe ekle"),err);
  // son 90 günün sulama özeti
  const waters=rows.filter(e=>e.kind==="water"&&e.t>Date.now()-90*DAY).map(e=>e.t).sort((a,b)=>a-b);
  const gaps=waters.slice(1).map((t,i)=>(t-waters[i])/DAY), avg=gaps.length?Math.round(gaps.reduce((a,b)=>a+b,0)/gaps.length):null;
  const summary=el("p",{class:"muted",text:waters.length?`Son 90 günde ${waters.length} kez sulandı${avg?`; ortalama ${avg} günde bir (hatırlatma ${x.every} günde bir)`:""}.`:"Henüz sulama kaydı yok. “Suladım”a her bastığında buraya yazılır."});
  const fmtT=t=>new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(t);
  const list=rows.length?el("ol",{class:"jlist"},...rows.slice(0,200).map(e=>{
    let img=null; if(e.photo instanceof Blob){ const u=URL.createObjectURL(e.photo); jUrls.push(u); img=el("img",{src:u,alt:`${f.name}, ${fmtT(e.t)}`,loading:"lazy"}); }
    return el("li",{class:"j-"+(JKIND[e.kind]?e.kind:"note")},
      el("div",{class:"jhead"},el("b",{text:JKIND[e.kind]||"Not"}),el("span",{class:"muted",text:fmtT(e.t)}),
        el("button",{type:"button",class:"linkbtn small",onclick:async()=>{ if(confirm("Bu kayıt silinsin mi?")){ await jDel(e.id); openJournal(x); } }},"Sil")),
      e.text?el("p",{text:clampML(e.text,500)}):null, e.h>0?el("p",{class:"jh",text:`Boy: ${fmtCm(e.h)}`}):null, img);
  })):el("p",{class:"muted",text:"Günlük boş. İlk notunu ya da fotoğrafını ekle."});
  toolFrame(`${f.name} günlüğü`,
    el("p",{class:"muted",text:`Listene eklendi: ${new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"long",year:"numeric"}).format(x.added)} · Günlük yalnızca bu tarayıcıda saklanır.`}),
    form, summary, growthChart(rows), el("h3",{text:"Kayıtlar"}), list);
}
/* --- yedek: liste + günlük tek bir .json dosyasında; sunucuya hiçbir şey gitmez --- */
const BK_MAX=80e6, BK_ENTRIES=5000, BK_PHOTO=/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/;
let backupMsg="";
const blobToDataURL=b=>new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>rej(r.error); r.readAsDataURL(b); });
function dataURLToBlob(s){
  const m=typeof s==="string"&&s.length<8e6?s.match(BK_PHOTO):null; if(!m) return null;
  try{ const bin=atob(m[2]), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return new Blob([u],{type:m[1]}); }catch(e){ return null; }
}
async function makeBackup(){
  const plants=loadMy(), ids=new Set(plants.map(x=>x.id)), journal=[];
  for(const e of await jTx("readonly",s=>s.getAll())||[]) if(ids.has(e.plant))
    journal.push({plant:e.plant,t:e.t,kind:e.kind,text:e.text||"",h:e.h||0,photo:e.photo instanceof Blob?await blobToDataURL(e.photo):null});
  return {app:"sera-defteri",v:1,at:new Date().toISOString(),plants,journal};
}
async function downloadBackup(){
  const b=await makeBackup(), url=URL.createObjectURL(new Blob([JSON.stringify(b)],{type:"application/json"}));
  const a=el("a",{href:url,download:`sera-defteri-yedek-${isoDay(Date.now())}.json`}); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),5000);
  return b;
}
/* Geri yükleme birleştirir: buradaki bitki ve kayıtlar silinmez, yalnızca eksik olanlar eklenir. */
async function restoreBackup(file){
  if(file.size>BK_MAX) throw new Error("Dosya çok büyük (en fazla 80 MB).");
  let d; try{ d=JSON.parse(await file.text()); }catch(e){ throw new Error("Dosya okunamadı; geçerli bir yedek değil."); }
  if(d?.app!=="sera-defteri"||d.v!==1||!Array.isArray(d.plants)) throw new Error("Bu dosya bir Sera Defteri yedeği değil.");
  const now=loadMy(), have=new Set(now.map(x=>x.id)), merged=cleanMy([...now,...cleanMy(d.plants)]), ids=new Set(merged.map(x=>x.id));
  const key=e=>`${e.plant}|${e.t}|${e.kind}`, old=new Set((await jTx("readonly",s=>s.getAll())||[]).map(key)), add=[];
  for(const e of (Array.isArray(d.journal)?d.journal:[]).slice(0,BK_ENTRIES)){
    if(!e||!ids.has(e.plant)||!validTime(e.t)||!Object.hasOwn(JKIND,e.kind)) continue;
    const row={plant:e.plant,t:+e.t,kind:e.kind,text:clampML(e.text,500),h:+e.h>0&&+e.h<=500?Math.round(+e.h*10)/10:0,photo:e.photo?dataURLToBlob(e.photo):null};
    if(old.has(key(row))) continue; old.add(key(row)); add.push(row);
  }
  if(add.length) await jTx("readwrite",s=>{ for(const r of add) s.add(r); }); // tek işlem: ya hepsi ya hiçbiri
  saveMy(merged);
  return {plants:merged.filter(x=>!have.has(x.id)).length,entries:add.length};
}
function backupBox(hasList){
  const msg=el("p",{class:"muted",role:"status",text:backupMsg}); backupMsg="";
  const err=t=>{ msg.className="err"; msg.textContent=t; };
  const file=el("input",{type:"file",id:"bkfile",accept:"application/json,.json",hidden:true,onchange:async()=>{
    const f=file.files[0]; file.value=""; if(!f) return;
    try{ const r=await restoreBackup(f); backupMsg=r.plants||r.entries?`Yedek yüklendi: ${r.plants} bitki ve ${r.entries} günlük kaydı eklendi.`:"Yedekteki her şey zaten burada; eklenecek yeni kayıt yok."; renderMy(); }
    catch(e){ err(e instanceof Error&&!(e instanceof DOMException)?e.message:"Yedek kaydedilemedi; tarayıcının depolama alanı dolu ya da kapalı olabilir."); }
  }});
  return el("div",{class:"backup"},el("h2",{class:"side-h",text:"Yedek"}),
    el("p",{class:"muted",text:hasList?"Liste ve günlük yalnızca bu tarayıcıda durur; tarayıcı verisi silinirse kaybolur. Yedek dosyasını indirip sakla ya da başka cihazda geri yükle. Dosya bize gönderilmez.":"Daha önce yedek aldıysan listeni ve günlüğünü geri yükleyebilirsin."}),
    el("div",{class:"row"},
      hasList?el("button",{type:"button",class:"btn ghost",onclick:async e=>{ const b=e.currentTarget; b.disabled=true; msg.className="muted"; msg.textContent="Yedek hazırlanıyor…";
        try{ const d=await downloadBackup(); msg.textContent=`Yedek indirildi: ${d.plants.length} bitki, ${d.journal.length} günlük kaydı.`; }catch(_){ err("Yedek hazırlanamadı; tarayıcı günlüğe erişemiyor olabilir."); } b.disabled=false; }},"Yedek indir"):null,
      el("button",{type:"button",class:"btn ghost",onclick:()=>file.click()},"Yedekten geri yükle"),file),msg);
}
/* .ics: her bitki için tekrarlayan, tüm gün süren etkinlik + sabah 9'da hatırlatma */
function downloadIcs(list){
  const d=t=>{ const x=new Date(t); return `${x.getFullYear()}${String(x.getMonth()+1).padStart(2,"0")}${String(x.getDate()).padStart(2,"0")}`; };
  const esc=s=>String(s).replace(/[\\;,]/g,m=>"\\"+m).replace(/\n/g,"\\n");
  const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z");
  const ev=list.map(x=>{ const f=BY_ID[x.id], due=Math.max(nextDue(x),startOfDay(Date.now()));
    return ["BEGIN:VEVENT",`UID:${x.id}-${x.added}@sera-defteri`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d(due)}`,`DTEND;VALUE=DATE:${d(due+DAY)}`,
      `RRULE:FREQ=DAILY;INTERVAL=${x.every}`,`SUMMARY:${esc(f.name+" — sulama günü")}`,`DESCRIPTION:${esc(f.care.water[1])}`,
      "BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${esc(f.name+" su istiyor")}`,"TRIGGER:PT9H","END:VALARM","END:VEVENT"].join("\r\n"); });
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Sera Defteri//Bitkilerim//TR","CALSCALE:GREGORIAN",...ev,"END:VCALENDAR"].join("\r\n")+"\r\n";
  const url=URL.createObjectURL(new Blob([ics],{type:"text/calendar;charset=utf-8"}));
  const a=el("a",{href:url,download:"bitkilerim.ics"}); document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),5000);
}
/* --- gerçek bildirim (Web Push): site kapalıyken de her sabah 09:00'da hatırlatma ---
   Sunucuya yalnızca tarayıcının bildirim adresi ve bitki adı / sonraki sulama günü / aralık gider. */
const PUSH_KEY="sera.push";
const PUSH_OK="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const IS_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const pushIsOn=()=>{ try{ return localStorage.getItem(PUSH_KEY)==="1"; }catch(e){ return false; } };
const isoDay=t=>{ const d=new Date(t); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const pushPlants=list=>list.map(x=>({n:BY_ID[x.id].name,d:isoDay(nextDue(x)),e:x.every}));
function b64u(s){ const p=(s+"=".repeat((4-s.length%4)%4)).replace(/-/g,"+").replace(/_/g,"/"); return Uint8Array.from(atob(p),c=>c.charCodeAt(0)); }
async function pushSub(){ if(!PUSH_OK) return null; try{ const reg=await navigator.serviceWorker.getRegistration(); return reg?await reg.pushManager.getSubscription():null; }catch(e){ return null; } }
async function pushSend(sub,list=loadMy()){
  const j=sub.toJSON();
  const r=await fetch("/api/push",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({endpoint:j.endpoint,keys:j.keys,plants:pushPlants(list)})});
  return r.status;
}
async function pushOn(){
  if(await Notification.requestPermission()!=="granted") return "Bildirim izni verilmedi.";
  const kr=await fetch("/api/push").catch(()=>null); if(!kr?.ok) return "Bildirim servisi şu an kapalı; daha sonra dene.";
  const {key}=await kr.json(); if(typeof key!=="string"||!/^[A-Za-z0-9_-]{80,100}$/.test(key)) return "Bildirim servisi şu an kapalı.";
  const reg=await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();
  try{ sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(key)}); }catch(e){ return "Bu tarayıcı abone olamadı."; }
  const st=await pushSend(sub).catch(()=>0);
  if(st===400){ await sub.unsubscribe().catch(()=>{}); return "Bu tarayıcının bildirim servisi desteklenmiyor."; }
  if(st!==200) return "Kaydedilemedi; biraz sonra yeniden dene.";
  try{ localStorage.setItem(PUSH_KEY,"1"); localStorage.setItem("sera.pushsync",isoDay(Date.now())); }catch(e){}
  return null;
}
async function pushOff(){
  const sub=await pushSub();
  if(sub){ await fetch("/api/push",{method:"DELETE",headers:{"content-type":"application/json"},body:JSON.stringify({endpoint:sub.endpoint})}).catch(()=>{}); await sub.unsubscribe().catch(()=>{}); }
  try{ localStorage.removeItem(PUSH_KEY); }catch(e){}
}
let pushT=0;
/** Liste değişince (ekle, suladım, aralık, çıkar) takvimi sunucuda güncelle; boş liste aboneliği siler. */
function pushSync(){
  if(!pushIsOn()) return;
  clearTimeout(pushT);
  pushT=setTimeout(async()=>{ const sub=await pushSub();
    if(!sub){ try{ localStorage.removeItem(PUSH_KEY); }catch(e){} return; } // tarayıcı aboneliği düşürmüş
    if(await pushSend(sub).catch(()=>0)===200) try{ localStorage.setItem("sera.pushsync",isoDay(Date.now())); }catch(e){} },800);
}
function pushBox(){
  const box=el("div",{class:"pushbox","aria-live":"polite"});
  const say=(t,...k)=>box.replaceChildren(el("p",{class:"muted",text:t}),...k);
  if(!PUSH_OK){
    say(IS_IOS&&!navigator.standalone?"iPhone ve iPad’de sulama bildirimi için önce siteyi Ana Ekrana ekle (Paylaş → Ana Ekrana Ekle), sonra oradan aç.":"Bu tarayıcı bildirim desteklemiyor; takvim dosyasını kullanabilirsin.");
    return box;
  }
  const paint=async()=>{
    const on=pushIsOn()&&Notification.permission==="granted"&&await pushSub();
    if(Notification.permission==="denied") return say("Bildirimler bu tarayıcıda engellenmiş. Açmak için adres çubuğundaki site ayarlarından bildirimlere izin ver.");
    if(on) return say("Sulama bildirimleri açık: sulama günü gelen bitki olduğunda her sabah 09:00 civarında, site kapalıyken de haber veririz.",
      el("button",{class:"btn ghost",type:"button",onclick:async e=>{ e.target.disabled=true; await pushOff(); paint(); }},"Bildirimleri kapat"));
    const err=el("p",{class:"err"});
    say("Site kapalıyken de sulama günü gelince bildirim al. Bunun için tarayıcının bildirim adresi ve bitkilerinin adı ile sulama günleri sunucumuzda saklanır; kapatınca silinir.",
      el("button",{class:"btn",type:"button",onclick:async e=>{ e.target.disabled=true; const m=await pushOn().catch(()=>"Bir şeyler ters gitti."); if(m){ err.textContent=m; e.target.disabled=false; } else paint(); }},"Sulama bildirimlerini aç"),err);
  };
  paint();
  return box;
}
// açık abonelik günde bir kez tazelenir (anahtar değişimi ve 180 günlük saklama süresi için)
addEventListener("load",()=>{ try{ if(pushIsOn()&&localStorage.getItem("sera.pushsync")!==isoDay(Date.now())) pushSync(); }catch(e){} });

/* site açıldığında, günde en fazla bir kez: bugün su isteyen bitkiler */
async function notifyDue(force=false){
  if(!("Notification" in window)||Notification.permission!=="granted") return;
  if(pushIsOn()) return; // sunucu bildirimi açıksa sabah zaten gelir; ikinci kez gösterme
  const due=loadMy().filter(x=>daysLeft(x)<=0); if(!due.length) return;
  const today=new Date().toDateString();
  try{ if(!force&&localStorage.getItem("sera.notified")===today) return; localStorage.setItem("sera.notified",today); }catch(e){}
  const body=due.map(x=>BY_ID[x.id].name).join(", ")+(due.length>1?" su istiyor.":" su istiyor.");
  try{ const reg=await navigator.serviceWorker?.getRegistration?.(); if(reg) reg.showNotification("Sulama günü",{body,icon:"/favicon.svg",tag:"sulama"}); else new Notification("Sulama günü",{body,icon:"/favicon.svg"}); }catch(e){}
}

/* =========================================================
   10. YÖNLENDİRME + BAŞLANGIÇ
   ========================================================= */
const VIEWS=["rehber","bitkiler","takvim","renkler","pazar","bitkilerim","panel","ozel-gunler"];
const SHOP_RE=/^\/dukkan\/([0-9a-f-]{36})\/?$/;
const COLL_RE=/^\/koleksiyon\/([a-z-]{2,30})\/?$/;
async function loadShopInfo(id){
  if(PRODUCTS.some(p=>p.shop.id===id)||!sb) return;
  const {data}=await sb.from("shops").select(SHOP_COLS).eq("id",id).maybeSingle();
  if(shopFilter!==id) return;
  shopInfo=data&&UUID_RE.test(data.id||"")?cleanShop(data):{id,name:"Bu çiçekçi bulunamadı",city:"",phone:"",about:"",address:"",hours:[],lat:null,lon:null};
  renderMarket();
}
function route(){
  const h=location.hash.slice(1), sm=location.pathname.match(SHOP_RE);
  const inShop=!!sm&&!VIEWS.includes(h)&&!isAuthHash(); // /dukkan/:id -> pazar, yalnızca o çiçekçi
  const cm=location.pathname.match(COLL_RE), inColl=!!cm&&!VIEWS.includes(h)&&!isAuthHash()&&!!COLLECTIONS[cm[1]]; // /koleksiyon/:ad -> bitkiler
  const v=VIEWS.includes(h)?h:inShop?"pazar":inColl?"bitkiler":"rehber";
  browseColl=v==="bitkiler"?(inColl?cm[1]:null):browseColl;
  // başka bölüme geçince bitki/dükkân adresi bırakılır (/bitki/x#pazar -> /#pazar); rehbere dönünce bitkinin adresi geri gelir
  if(!isAuthHash()){
    if(v!=="rehber"&&location.pathname!=="/"&&!inShop&&!inColl){ history.replaceState(null,"","/#"+v); document.title=SITE_TITLE; }
    else if(v==="rehber"&&current&&!current.ai&&(location.hash||sm)) syncUrl("replace");
  }
  const nextShop=inShop?sm[1]:null;
  if(nextShop!==shopFilter){ shopFilter=nextShop; shopInfo=null; if(shopFilter) loadShopInfo(shopFilter); else if(v==="pazar") document.title=SITE_TITLE; }
  VIEWS.forEach(x=>document.getElementById("v-"+x).classList.toggle("on",x===v));
  document.querySelectorAll("nav.tabs a").forEach(a=>{ if(a.dataset.v===(v==="ozel-gunler"?"pazar":v)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  { const t=document.querySelector("nav.tabs a[aria-current]"), n=t?.parentElement; if(n&&n.scrollWidth>n.clientWidth) n.scrollLeft=t.offsetLeft-n.offsetLeft-(n.clientWidth-t.offsetWidth)/2; } // telefonda seçili sekme görünsün
  if(v==="renkler") renderColors(); if(v==="pazar"){ renderMarket(); buildCats(); } if(v==="panel") renderPanel(); if(v==="bitkilerim") renderMy(); if(v==="bitkiler") renderBrowse(); if(v==="takvim") renderCalendar(); if(v==="ozel-gunler") renderOccasions(); if(v==="pazar") paintOccasionLink();
  if(["renkler","bitkilerim","panel"].includes(v)||(v==="pazar"&&!inShop)) document.title=SITE_TITLE; // önceki bölümün başlığı kalmasın
  if(stage){ stage.visible = v==="rehber"; if(stage.visible) { stage.resize(); stage.loop(); } }
  if(v!=="rehber") scrollTo({top:0});
}
addEventListener("hashchange",route);
// geri/ileri: adresteki bitkiyi yeniden aç
addEventListener("popstate",()=>{ const p=plantFromUrl(); if(p&&(p.f!==current||p.ci!==currentColor)) showFlower(p.f,p.ci,{history:"none"}); route(); });
// Supabase'in e-posta dönüşü URL'de #access_token… bırakır; oturum açılınca panele geçilir
const AUTH_RETURN=isAuthHash();
const start=plantFromUrl();
if(!start&&location.pathname!=="/"&&!SHOP_RE.test(location.pathname)&&!COLLECTIONS[(location.pathname.match(COLL_RE)||[])[1]]&&!AUTH_RETURN) history.replaceState(null,"","/"+location.hash); // bilinmeyen bitki adresi
route();
const CMP_START=(location.hash.match(/^#karsilastir=([a-z]+),([a-z]+)$/)||[]).slice(1);
{ const t=document.title; showFlower(start?.f||BY_ID.zambak,start?.ci||0,{history:start?"replace":"none"});
  if(!document.getElementById("v-rehber").classList.contains("on")) document.title=t; } // başka bölüm açıksa başlığı onun kalsın
loadMarket(); paintFavCount();
if(CMP_START.length===2&&BY_ID[CMP_START[0]]&&BY_ID[CMP_START[1]]&&CMP_START[0]!==CMP_START[1]) openCompare(CMP_START[0],CMP_START[1]);
paintDueBadge(); notifyDue(); loadMeanings();
// çevrimdışı çalışma ve "ana ekrana ekle" için
if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
if(sb){
  sb.auth.onAuthStateChange((event,s)=>{ setTimeout(async()=>{ // supabase-js: geri çağrı içinde doğrudan sorgu beklenmez
    session=s; document.getElementById("who").textContent=s?.user?.email||"";
    if(event==="PASSWORD_RECOVERY") authMode="newpass"; // şifre sıfırlama bağlantısından gelindi
    await loadMine();
    if((AUTH_RETURN||authMode==="newpass")&&s&&location.hash!=="#panel") location.hash="panel";
    if(location.hash==="#panel") renderPanel();
  },0); });
}
