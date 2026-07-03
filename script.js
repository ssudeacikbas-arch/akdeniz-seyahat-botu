// Türkiye Seyahat Chatbotu - Veri Tabanı
const travelData = {
    cities: {
        antalya: {
            name: "Antalya",
            tagline: "Turizm başkenti",
            aliases: ["antalya"],
            accentGradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
            description: "Türkiye'nin turizm başkenti, Akdeniz'in incisi",
            historicalPlaces: [
                {
                    name: "Aspendos Antik Tiyatrosu",
                    description: "Roma döneminden kalma, 15.000 kişilik tiyatro. Akustiği mükemmel.",
                    period: "2. yüzyıl"
                },
                {
                    name: "Perge Antik Kenti",
                    description: "Helenistik ve Roma dönemlerinden kalma kent kalıntıları.",
                    period: "MÖ 4. yüzyıl"
                },
                {
                    name: "Side Antik Kenti",
                    description: "Antik tiyatro, agora ve tapınak kalıntıları.",
                    period: "Antik dönem"
                }
            ],
            mustSee: [
                "Düden Şelalesi'ni ziyaret edin",
                "Kaleiçi'nde dolaşın",
                "Lara Plajı'nda güneşlenin",
                "Termessos Milli Parkı'nı gezin",
                "Manavgat Şelalesi'ni görün"
            ],
            foods: [
                {
                    name: "Piyaz",
                    description: "Nohut salatası, Antalya'nın meşhur yemeği"
                },
                {
                    name: "Hibeş",
                    description: "Tahin ve susam ezmesi karışımı"
                },
                {
                    name: "Tandır Kebabı",
                    description: "Özel tandırda pişirilen et"
                },
                {
                    name: "Börülce Salatası",
                    description: "Barbunya fasulyesi salatası"
                }
			],
			accommodations: [
				{ name: "Regnum Carya", area: "Belek", description: "Golf sahaları ve özel plajıyla lüks resort." },
				{ name: "Susesi Luxury Resort", area: "Belek", description: "Sahil erişimli, aile dostu hepsi bir arada tesis." },
				{ name: "Akra Hotel", area: "Lara / şehir merkezi", description: "Deniz manzaralı, şehir içi konaklama." }
			],
            map: {
                lat: 36.88414,
                lng: 30.70563,
                zoom: 12,
                description: "Kaleiçi'nden Düden Şelalesi'ne uzanan tarih ve doğa rotası.",
                highlights: [
                    { name: "Kaleiçi", lat: 36.8845, lng: 30.7041, description: "Tarihi liman ve sokaklar" },
                    { name: "Düden Şelalesi", lat: 36.9342, lng: 30.761, description: "Şelale ve piknik alanı" },
                    { name: "Antalya Marina", lat: 36.884, lng: 30.6703, description: "Yat limanı ve sahil yürüyüşü" }
                ]
            }
        },
        mersin: {
            name: "Mersin",
            tagline: "Gizli koylar diyarı",
            aliases: ["mersin", "icel"],
            accentGradient: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
            description: "Doğal plajları, tarihi kalıntıları ve mutfağıyla zengin Akdeniz şehri",
            historicalPlaces: [
                { name: "Kızkalesi", description: "Denizin ortasındaki tarihi kale.", period: "Orta Çağ" },
                { name: "Kanlıdivane", description: "Antik dönemden kalma çöküntü ve yerleşim alanı.", period: "Antik dönem" },
                { name: "Soloi-Pompeiopolis", description: "Antik liman kenti kalıntıları.", period: "MÖ 7. yüzyıl" }
            ],
            mustSee: [
                "Tisan Koyu'nda denize girin",
                "Cennet-Cehennem obruklarını ziyaret edin",
                "Narlıkuyu'da balık yiyin",
                "Silifke çevresini gezin",
                "Uzuncaburç Antik Kenti'ni görün"
            ],
            foods: [
                { name: "Tantuni", description: "İncecik doğranmış etle yapılan Mersin'in meşhur dürümü" },
                { name: "Cezerye", description: "Havuçtan yapılan tatlı atıştırmalık" },
                { name: "Kerebiç", description: "Fıstıklı özel bir kurabiye" }
			],
			accommodations: [
				{ name: "Ramada by Wyndham Mersin", area: "Akdeniz / liman bölgesi", description: "Merkezde, iş seyahatlerine uygun modern otel." },
				{ name: "Divan Mersin", area: "Yenişehir", description: "Geniş odalar ve spa imkanı sunan şehir oteli." },
				{ name: "Radisson Blu Hotel Mersin", area: "Akdeniz ilçesi", description: "5 yıldızlı, panoramik şehir manzaralı otel." },
				{ name: "Noax Hotel", area: "Akdeniz / sahil", description: "Modern tasarım, rooftop alanı." },
				{ name: "Lamos Resort Hotel", area: "Erdemli", description: "5 yıldızlı deniz manzaralı resort." },
				{ name: "Liparis Resort Otel", area: "Erdemli / Kargıpınarı", description: "Su parkı ve sahil aktiviteleri sunan büyük tesis." },
				{ name: "El Eren Park Otel", area: "Silifke / Taşucu", description: "Apart konsept, ailelere uygun." },
				{ name: "Jasmin Court Apart Otel", area: "Silifke", description: "Denize yakın, ekonomik apart konaklama." },
				{ name: "Taşucu Apart", area: "Silifke Taşucu", description: "Uzun süreli kalışlara uygun daireler." },
				{ name: "Altın Orfoz Otel", area: "Silifke", description: "4 yıldızlı, koy manzaralı otel." },
				{ name: "Ulu Resort Hotel", area: "Gülnar / Bozyazı sınırı", description: "5 yıldızlı, doğayla iç içe resort." },
				{ name: "Elif Hatun Konağı", area: "Tarsus", description: "Tarihi konakta butik deneyim." },
				{ name: "Elysium Garden Otel", area: "Bozyazı", description: "Butik konseptte, bahçeli tatil oteli." },
				{ name: "Wonasis Resort & Aqua", area: "Sahil hattı", description: "Aile dostu, su parkı bulunan tatil tesisi." }
			],
            map: {
                lat: 36.8121,
                lng: 34.6415,
                zoom: 12,
                description: "Sahil boyunca Kızkalesi'nden Tarsus'a uzanan rota.",
                highlights: [
                    { name: "Kızkalesi", lat: 36.1465, lng: 34.3096, description: "Denizin ortasında tarih" },
                    { name: "Cennet-Cehennem Obrukları", lat: 36.4522, lng: 34.1489, description: "Doğal oyuklar" },
                    { name: "Tarsus Şelalesi", lat: 36.9344, lng: 34.8916, description: "Şehir içi serin mola" }
                ]
            }
        },
        adana: {
            name: "Adana",
            tagline: "Lezzetin ve sıcağın şehri",
            aliases: ["adana", "cukurova"],
            accentGradient: "linear-gradient(135deg, #f857a6 0%, #ff5858 100%)",
            description: "Kebapları, tarihi köprüleri ve sıcak iklimiyle ünlü şehir",
            historicalPlaces: [
                { name: "Taşköprü", description: "Dünyanın en eski köprülerinden biri, hala kullanımda.", period: "Roma dönemi" },
                { name: "Ulu Camii", description: "Mimari açıdan zengin külliye.", period: "16. yüzyıl" },
                { name: "Varda Köprüsü", description: "James Bond filmiyle ünlenen tarihi demiryolu köprüsü.", period: "20. yüzyıl başı" }
            ],
            mustSee: [
                "Seyhan Nehri kıyısında yürüyüş yapın",
                "Sabancı Merkez Camii'ni görün",
                "Kapıkaya Kanyonu'nda doğa yürüyüşü",
                "Büyük Saat'i ziyaret edin",
                "Yumurtalık lagünlerini keşfedin"
            ],
            foods: [
                { name: "Adana Kebabı", description: "Acılı, mangalda şişte kıyma kebabı" },
                { name: "Şalgam", description: "Mor havuçtan fermente içecek" },
                { name: "Bici Bici", description: "Buzlu, nişastalı yaz tatlısı" }
			],
			accommodations: [
				{ name: "Divan Adana", area: "Seyhan merkez", description: "Spa ve toplantı salonlarına sahip üst segment otel." },
				{ name: "Adana HiltonSA", area: "Yüreğir / Seyhan Nehri kıyısı", description: "Nehir manzaralı, geniş odalı zincir otel." },
				{ name: "İbis Adana Hotel", area: "Seyhan", description: "Uygun bütçeli, pratik konaklama seçeneği." },
				{ name: "Sedef Otel", area: "Seyhan", description: "Şehir içi ulaşımı kolay, klasik şehir oteli." },
				{ name: "Adana Madi Otel & Spa", area: "Seyhan", description: "Spa alanı bulunan orta segment tesis." },
				{ name: "Evim Otel", area: "Yüreğir / Ceyhan yolu", description: "Uzun süreli konaklamalara uygun aile oteli." },
				{ name: "The Elysian Resort Hotel", area: "Karataş sahili", description: "Denize sıfır, yaz tatiline yönelik resort." },
				{ name: "Marina Otel ve Restaurant", area: "Karataş liman bölgesi", description: "Balık restoranıyla öne çıkan sahil oteli." },
				{ name: "Magarsus Elit Hotel", area: "Karataş", description: "Magarsus Antik Kenti yakınında butik konaklama." },
				{ name: "Ciz Magarsa Park Hotel", area: "Karataş", description: "Aile dostu, havuzlu tesis." },
				{ name: "Öyküm Resort Hotel", area: "Karataş", description: "Sahil şeridinde geniş odalı tatil köyü." },
				{ name: "Derindeniz Otel", area: "Karataş", description: "Sakin, deniz manzaralı butik otel." },
				{ name: "Yumurtalık Otel", area: "Yumurtalık merkez", description: "91 odalı, uzun sahil yürüyüşlerine yakın otel." },
				{ name: "Cesur Pansiyon", area: "Yumurtalık sahili", description: "Sıcak atmosferli pansiyon ve plaj erişimi." },
				{ name: "Öztur Otel", area: "Yumurtalık", description: "Uygun fiyatlı, denize kısa yürüyüş mesafesi." },
				{ name: "Grand C&C Hotel", area: "Ceyhan", description: "Ceyhan sanayi bölgesine yakın konumda modern otel." },
				{ name: "Şirin Park Otel", area: "Ceyhan", description: "İş seyahatleri için konforlu seçenek." }
			],
            map: {
                lat: 37.0,
                lng: 35.3213,
                zoom: 12,
                description: "Seyhan kıyısından Taşköprü'ye uzanan şehir yürüyüşü.",
                highlights: [
                    { name: "Taşköprü", lat: 37.0017, lng: 35.3282, description: "Roma döneminden köprü" },
                    { name: "Sabancı Merkez Camii", lat: 37.0024, lng: 35.3153, description: "Nehrin kıyısında anıtsal cami" },
                    { name: "Adana Arkeoloji Müzesi", lat: 37.0111, lng: 35.3129, description: "Çukurova eserleri" }
                ]
            }
        },
        hatay: {
            name: "Hatay",
            tagline: "Medeniyetler sofrası",
            aliases: ["hatay", "antakya"],
            accentGradient: "linear-gradient(135deg, #fbd786 0%, #f7797d 100%)",
            description: "Medeniyetler mozaiği, zengin mutfak ve inanç turizmi merkezi",
            historicalPlaces: [
                { name: "St. Pierre Kilisesi", description: "Dünyanın en eski kiliselerinden.", period: "1. yüzyıl" },
                { name: "Antakya Mozaik Müzesi", description: "Dünyanın en zengin mozaik koleksiyonlarından.", period: "Roma-Bizans" },
                { name: "Habib-i Neccar Camii", description: "Anadolu'nun ilk camilerinden.", period: "7. yüzyıl" }
            ],
            mustSee: [
                "Uzun Çarşı'da gezinin",
                "Harbiye Şelaleleri'ni ziyaret edin",
                "Titus Tüneli'ni görün",
                "Samandağ sahilinde gün batımı",
                "Vakifli Köyü'nü keşfedin"
            ],
            foods: [
                { name: "Tepsi Kebabı", description: "Tepside pişirilen kıyma kebabı" },
                { name: "Künefe", description: "Peynirli şerbetli tatlı, Hatay'ın simgesi" },
                { name: "Oruk", description: "İçli köftenin Hatay usulü" }
			],
			accommodations: [
				{ name: "Jasmin Konak", area: "Antakya merkez", description: "Tarihi dokuyu koruyan butik konak." },
				{ name: "Anemon Antakya Otel", area: "Antakya", description: "Şehir oteli konforu ve toplantı alanı sunar." },
				{ name: "Antik Beyazıt Otel", area: "Antakya", description: "Merkezde yer alan, yerel mimarili otel." },
				{ name: "Waxwing Hotel", area: "Antakya", description: "Tasarımsal odalar ve şehir içi yürüyüş rotalarına yakın." },
				{ name: "Savon Hotel", area: "Antakya", description: "Restore edilmiş sabun fabrikasında benzersiz deneyim." },
				{ name: "Luwi Antakya Boutique Hotel", area: "Antakya", description: "Boutique konsept ve gurme kahvaltı." },
				{ name: "Anemon İskenderun Otel", area: "İskenderun", description: "Liman manzaralı, modern şehir oteli." },
				{ name: "Bayazıt Otel", area: "İskenderun", description: "Merkezde, iş seyahatlerine uygun." },
				{ name: "Cabir Otel", area: "İskenderun", description: "Sahil yürüyüş yoluna yürüme mesafesinde." },
				{ name: "İssos Otel", area: "İskenderun / Arsuz yolu", description: "Deniz kenarında tatil odaklı tesis." },
				{ name: "Aykut Palace", area: "İskenderun", description: "Liman bölgesine yakın, uygun bütçeli seçenek." },
				{ name: "Sun Inn Otel", area: "İskenderun", description: "Aile işletmesi, sıcak atmosfer." },
				{ name: "Grand Boğaziçi Otel", area: "Defne / Harbiye", description: "Şelale manzaralı, spa'lı tesis." },
				{ name: "Teras Aqua Park Hotel & Spa", area: "Harbiye / Defne", description: "Aquapark ve aile aktiviteleri sunar." },
				{ name: "The Liwan Boutique Hotel", area: "Antakya / Defne", description: "Eski Antakya taş mimarisiyle butik deneyim." },
				{ name: "Arsuz Oteli", area: "Arsuz sahili", description: "Sahil yürüyüşü ve balık restoranlarıyla ünlü." },
				{ name: "Club Casmin Hotel", area: "İskenderun / Arsuz yolu", description: "Mavinin ortasında tatil köyü." },
				{ name: "Parlak Resort Hotel", area: "Kırıkhan", description: "Havalimanına yakın, iş oteli." },
				{ name: "Fourway Hotel & Spa", area: "Dörtyol", description: "Spa ve toplantı alanları bulunan bölge oteli." },
				{ name: "Alev Palace Hotel", area: "Arsuz", description: "Sahil tatili için popüler aile oteli." },
				{ name: "Angel Beach Hotel", area: "Samandağ kıyısı", description: "Denize sıfır, yaz kaçamakları için ideal." }
			],
            map: {
                lat: 36.2021,
                lng: 36.1603,
                zoom: 12,
                description: "Antakya merkezden Harbiye’ye uzanan kültür rotası.",
                highlights: [
                    { name: "St. Pierre Kilisesi", lat: 36.2062, lng: 36.1727, description: "Dünyanın ilk kiliselerinden" },
                    { name: "Habib-i Neccar Camii", lat: 36.2026, lng: 36.1619, description: "Anadolu'nun ilk camilerinden" },
                    { name: "Harbiye Şelaleleri", lat: 36.1099, lng: 36.2075, description: "Doğa ve serinlik noktası" }
                ]
            }
        },
        burdur: {
            name: "Burdur",
            tagline: "Göller Yöresi'nin incisi",
            aliases: ["burdur"],
            accentGradient: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
            description: "Doğal gölleri, antik kentleri ve sakin atmosferiyle huzurlu bir rota",
            historicalPlaces: [
                { name: "Sagalassos Antik Kenti", description: "Roma dönemine ait etkileyici kalıntılar ve tiyatro.", period: "MÖ 3. yüzyıl" },
                { name: "Kibyra Antik Kenti", description: "Gladyatör okulu ve stadyumuyla bilinen antik kent.", period: "MÖ 2. yüzyıl" },
                { name: "Burdur Arkeoloji Müzesi", description: "Göller Yöresi'nden çıkarılan eserlerin sergilendiği müze.", period: "Modern" }
            ],
            mustSee: [
                "Salda Gölü'nde turkuaz suların tadını çıkarın",
                "İnsuyu Mağarası'nda yer altı göllerini keşfedin",
                "Sagalassos'ta antik şehir panoramasını izleyin",
                "Burdur Gölü kıyısında gün batımını izleyin",
                "Hacılar Höyüğü'nde Anadolu'nun ilk yerleşim izlerini görün"
            ],
            foods: [
                { name: "Burdur Şiş", description: "Keçi etinden hazırlanan, meşe kömürü ateşinde pişen şiş kebap" },
                { name: "Ceviz Ezmesi", description: "Ceviz ve pekmezle yapılan yöresel tatlı" },
                { name: "Burdur Muhallebisi", description: "Sakızlı, hafif ve serinletici sütlü tatlı" }
			],
			accommodations: [
				{ name: "Grand Özeren Hotel", area: "Burdur merkez", description: "Şehir içi konaklama ve toplantı salonu." },
				{ name: "Lavanta Tepesi Hotel", area: "Salda / Yeşilova", description: "Salda Gölü manzaralı butik otel." },
				{ name: "Salda Lake Bungalovları", area: "Salda Gölü kıyısı", description: "Minimalist bungalov konaklama ve göl sahili." },
				{ name: "Sagalassos Lodge & Spa", area: "Ağlasun", description: "Termal havuz ve doğa manzarası sunan lüks tesis." },
				{ name: "Alanlar Alabalık ve Otel", area: "Ağlasun", description: "Doğa içinde, alabalık çiftliği ile ünlü konaklama." },
				{ name: "Hotel Lago di Salda", area: "Yeşilova", description: "Salda Gölü kıyısında panoramik manzara." },
				{ name: "Tan Apart Aile Pansiyonu", area: "Yeşilova", description: "Ailelere uygun, ev konseptli pansiyon." },
				{ name: "Villa Orenda", area: "Gölhisar", description: "Kiralık villa konsepti ve doğa yürüyüşleri." },
				{ name: "Saklı Göl Evleri", area: "Bucak", description: "Ahşap evlerde göl kenarı huzurlu konaklama." },
				{ name: "Botanik Göl Evleri", area: "Bucak", description: "Bungalov ve glamping seçenekleri sunan tesis." }
			],
            map: {
                lat: 37.718,
                lng: 30.29,
                zoom: 11,
                description: "Göller Yöresi panoraması ve antik kent durakları.",
                highlights: [
                    { name: "Salda Gölü", lat: 37.5546, lng: 29.6844, description: "Maldivleri andıran sahil" },
                    { name: "Sagalassos", lat: 37.6722, lng: 30.5159, description: "Dağlık Pisidia antik kenti" },
                    { name: "Burdur Gölü", lat: 37.7063, lng: 30.2652, description: "Şehrin hemen yanı başında göl manzarası" }
                ]
            }
        },
        isparta: {
            name: "Isparta",
            tagline: "Gül kokulu şehir",
            aliases: ["isparta", "ısparta"],
            accentGradient: "linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)",
            description: "Gül bahçeleri, göller ve yaylalarla çevrili doğa kaçamaklarının favorisi",
            historicalPlaces: [
                { name: "Pisidia Antiocheia", description: "Yalvaç'ta yer alan, St. Paul'ün uğradığı antik kent.", period: "MÖ 1. yüzyıl" },
                { name: "Eğirdir Kalesi", description: "Göl manzarasına hakim, Selçuklu izleri taşıyan kale.", period: "Orta Çağ" },
                { name: "Aya Baniya Kilisesi", description: "Eğirdir'de yer alan tarihi Rum kilisesi.", period: "19. yüzyıl" }
            ],
            mustSee: [
                "Gül bahçelerinde hasada katılın",
                "Eğirdir Gölü'nde kano veya bisiklet turu yapın",
                "Davraz Dağı'nda panoramik manzaralara bakın",
                "Kovada Gölü Milli Parkı'nda yürüyüş yapın",
                "Yazılı Kanyon'da serinleyin"
            ],
            foods: [
                { name: "Kabune Pilavı", description: "Et suyuyla pişen, bademli düğün pilavı" },
                { name: "Gül Reçeli", description: "Isparta güllerinden yapılan aromatik reçel" },
                { name: "Fırın Kebabı", description: "Kuzu etinin odun fırınında ağır ağır pişirildiği yöresel lezzet" }
			],
			accommodations: [
				{ name: "Hilton Garden Inn Isparta", area: "Şehir merkezi", description: "Modern odalar ve fitness alanı sunar." },
				{ name: "Ramada by Wyndham Isparta", area: "Merkez", description: "İş seyahatlerine uygun, geniş odalı otel." },
				{ name: "Sagalassos Lodge & Spa", area: "Ağlasun / Isparta bölgesi", description: "Dağ manzaralı, termal havuz ve spa." }
			],
            map: {
                lat: 37.7669,
                lng: 30.5566,
                zoom: 12,
                description: "Gül bahçeleri ve Eğirdir çevresinde doğa rotaları.",
                highlights: [
                    { name: "Eğirdir Gölü", lat: 37.8742, lng: 30.8547, description: "Ada ve göl manzarası" },
                    { name: "Gül Bahçeleri (Güneykent)", lat: 37.9384, lng: 30.8139, description: "Gül hasadı deneyimi" },
                    { name: "Davraz Dağı", lat: 37.7015, lng: 30.766, description: "Kış sporları ve yaz yürüyüşü" }
                ]
            }
        },
        kahramanmaras: {
            name: "Kahramanmaraş",
            tagline: "Dondurmanın memleketi",
            aliases: ["kahramanmaraş", "kahramanmaras", "kahraman maras", "maras"],
            accentGradient: "linear-gradient(135deg, #8360c3 0%, #2ebf91 100%)",
            description: "Torosların eteklerinde, kültürü ve mutfağıyla öne çıkan Anadolu şehri",
            historicalPlaces: [
                { name: "Kahramanmaraş Kalesi", description: "Şehri kuşbakışı izleyebileceğiniz tarihi kale.", period: "Antik dönem" },
                { name: "Germanicia Mozaikleri", description: "Roma villalarından çıkarılan detaylı yer mozaikleri.", period: "Roma dönemi" },
                { name: "Taşhan", description: "Osmanlı döneminden kalma ticaret hanı.", period: "17. yüzyıl" }
            ],
            mustSee: [
                "Yedikuyular Kayak Merkezi'nde kar keyfi yapın",
                "Kapıçam Tabiat Parkı'nda piknik molası verin",
                "Döngel Mağarası'nın serin sularında yüzün",
                "Menzelet Baraj Gölü'nde tekne turu yapın",
                "Eshabı Kehf Külliyesi'ni ziyaret edin"
            ],
            foods: [
                { name: "Maraş Dondurması", description: "Keçi sütü ve salep ile yapılan ünlü dondurma" },
                { name: "Maraş Tarhanası", description: "Çökelekli, baharatlı geleneksel çorbalık karışım" },
                { name: "Paça Çorbası", description: "Gece saatlerinde içilen, bol sarımsaklı çorba" }
			],
			accommodations: [
				{ name: "Hampton by Hilton Kahramanmaraş", area: "Şehir merkezi", description: "Konforlu odalar ve açık büfe kahvaltı." },
				{ name: "Ramada Plaza by Wyndham", area: "Merkez", description: "Toplantı salonları ve spa hizmetleri." },
				{ name: "Clarion Hotel Kahramanmaraş", area: "Merkez / sanayi bölgesi", description: "Üst segment, iş odaklı tesis." },
				{ name: "Meka Royal Otel", area: "Afşin", description: "Afşin ilçesinde modern iş oteli." },
				{ name: "Efsus Royal Otel", area: "Afşin", description: "Aile dostu konaklama, geniş odalar." },
				{ name: "Afşin Öğretmenevi", area: "Afşin", description: "Bütçe dostu, temiz kamu tesisi." },
				{ name: "Ramada by Wyndham Elbistan", area: "Elbistan", description: "Bölgenin en kapsamlı iş otellerinden." },
				{ name: "Rest By Dedeman Elbistan", area: "Elbistan", description: "Dedeman kalitesinde business otel." },
				{ name: "Elbistan Garden Hotel", area: "Elbistan", description: "Bahçeli, düğün ve etkinlik alanlı tesis." },
				{ name: "Turizoom Business Hotel & Spa", area: "Elbistan", description: "Spa, toplantı ve geniş oda seçenekleri." },
				{ name: "Hotel Ceyhan", area: "Elbistan", description: "Merkezde uygun fiyatlı konaklama." },
				{ name: "Tuğçe Otel", area: "Göksun", description: "Göksun merkezde konforlu şehir oteli." },
				{ name: "Otel Göksun", area: "Göksun", description: "Karadeniz yaylalarına açılan noktada konaklama." },
				{ name: "Eylül Bungalow", area: "Göksun yaylaları", description: "Doğa içinde bungalow deneyimi." }
			],
            map: {
                lat: 37.5753,
                lng: 36.9228,
                zoom: 12,
                description: "Kale, mozaikler ve yaylalarla çevrili rota.",
                highlights: [
                    { name: "Kahramanmaraş Kalesi", lat: 37.584, lng: 36.9271, description: "Şehir panoraması" },
                    { name: "Germanicia Mozaikleri", lat: 37.5863, lng: 36.9214, description: "Roma dönemi mozaikleri" },
                    { name: "Yedikuyular Kayak Merkezi", lat: 37.7392, lng: 36.8315, description: "Kış sporları" }
                ]
            }
        },
        osmaniye: {
            name: "Osmaniye",
            tagline: "Torosların geçit şehri",
            aliases: ["osmaniye"],
            accentGradient: "linear-gradient(135deg, #36d1dc 0%, #5b86e5 100%)",
            description: "Karatepe-Aslantaş'tan Zorkun Yaylası'na uzanan zengin doğa ve tarih mirası",
            historicalPlaces: [
                { name: "Karatepe-Aslantaş Açık Hava Müzesi", description: "Hitit kabartmaları ve büyük kapı aslanlarıyla ünlü ören yeri.", period: "MÖ 8. yüzyıl" },
                { name: "Kastabala Antik Kenti", description: "Ayağınızı sıcak suların ısıttığı antik kutsal yol.", period: "Roma dönemi" },
                { name: "Toprakkale Kalesi", description: "Çukurova'yı kontrol eden stratejik kale.", period: "Orta Çağ" }
            ],
            mustSee: [
                "Karatepe-Aslantaş Milli Parkı'nda yürüyüş yapın",
                "Aslantaş Baraj Gölü'nde tekne turuna çıkın",
                "Zorkun Yaylası'nda yayla havasını soluyun",
                "Sabun Çayı'nda rafting deneyin",
                "Hemite Vadisi'nde fotoğraf molası verin"
            ],
            foods: [
                { name: "Etli Kömbe", description: "Bol baharatlı, kat kat hamurla hazırlanan bayram böreği" },
                { name: "Topalak Çorbası", description: "Nohut ve küçük köftelerle hazırlanan doyurucu çorba" },
                { name: "Sarıburma Tatlısı", description: "Cevizli, şerbetli spiral tatlı" }
			],
			accommodations: [
				{ name: "Büyük Osmaniye Oteli", area: "Osmaniye merkez", description: "Şehir içi tam donanımlı konaklama." },
				{ name: "Bahçe Park Otel", area: "Bahçe ilçesi", description: "Toros eteklerinde temiz hava ve doğa." },
				{ name: "Karatepe Park Otel", area: "Kadirli / Karatepe", description: "Karatepe-Aslantaş ziyaretleri için uygun." },
				{ name: "Şahin Otel", area: "Osmaniye merkez", description: "Merkezi konumlu, iş amaçlı konaklamalara uygun." },
				{ name: "Hanedan Otel", area: "Osmaniye", description: "Modern tasarımlı, aile dostu otel." },
				{ name: "Çınar Oteli", area: "Osmaniye", description: "Şehir içi ulaşımı kolay, butik işletme." },
				{ name: "Uçar Oteli", area: "Osmaniye", description: "Kısa süreli iş seyahatleri için ekonomik seçenek." },
				{ name: "Golden Otel", area: "Osmaniye", description: "Yeni nesil odalar ve restoran alanı." },
				{ name: "Karacalar Suit", area: "Osmaniye / Kadirli", description: "Suit oda konsepti, uzun konaklamalara uygun." },
				{ name: "Haruniye Kaplıcaları", area: "Düziçi", description: "Termal su havuzları ve sağlık turizmi." },
				{ name: "Çukurova Suit Otel", area: "Toprakkale", description: "Otoyol bağlantısına yakın, geniş odalı." }
			],
            map: {
                lat: 37.0749,
                lng: 36.2473,
                zoom: 11,
                description: "Karatepe-Aslantaş ve Zorkun Yaylası odaklı rota.",
                highlights: [
                    { name: "Karatepe-Aslantaş", lat: 37.2505, lng: 36.2246, description: "Hitit kabartmaları ve orman yürüyüşü" },
                    { name: "Toprakkale Kalesi", lat: 37.0703, lng: 36.1466, description: "Stratejik Orta Çağ kalesi" },
                    { name: "Zorkun Yaylası", lat: 37.3585, lng: 36.2664, description: "Serin yayla kaçamağı" }
                ]
            }
        }
    },
    
    generalInfo: {
        tips: [
            "Akdeniz'i ziyaret için en iyi zamanlar ilkbahar ve sonbahardır (Nisan-Haziran, Eylül-Kasım).",
            "Yazın sıcaklık yüksektir; güneş kremi ve su bulundurun.",
            "Sahil beldelerinde toplu taşıma ve minibüs ağları yaygındır.",
            "Yerel pazarlar ve çarşılarda nakit bulundurmak faydalıdır.",
            "Balık ve deniz ürünleri sahil şehirlerinde çok tazedir.",
            "Göller Yöresi'nde (Burdur ve Isparta) akşamları serin olabilir; kat kat giyin.",
            "Kahramanmaraş ve Osmaniye'de yaz aktivitelerini güneş yükselmeden planlamak konfor sağlar."
        ],
        transportation: [
            "Antalya ve Adana'ya direkt uçuşlar mevcuttur.",
            "Şehirler arası otobüs ağı gelişmiştir.",
            "Sahil boyunca araç kiralamak esneklik sağlar.",
            "Adana ve Mersin'de tren ve metro hatları seçenek sunar.",
            "Kahramanmaraş Havalimanı'na İstanbul ve Ankara'dan günlük uçuşlar bulunur.",
            "Osmaniye, Adana Havalimanı'na yaklaşık 90 dakika mesafededir; transferleri buna göre planlayın."
        ]
    }
};

const CITY_ORDER = ['adana', 'antalya', 'burdur', 'hatay', 'isparta', 'mersin', 'kahramanmaras', 'osmaniye'];

// Chatbot Fonksiyonları
class TravelChatbot {
    constructor() {
        // Entegre API anahtarı (güvenlik için obfuscated)
        this.apiKey = this.getIntegratedApiKey();
        this.lastSentAt = 0;
        this.initializeElements();
        this.bindEvents();
        this.updateApiStatus();
        
        // API bağlantısını test et
        if (this.apiKey) {
            this.testApiConnection();
        }
    }

    // Entegre API anahtarı (config.js'den alınır)
    getIntegratedApiKey() {
        // Config dosyasından API anahtarını al
        if (typeof getApiKey === 'function') {
            return getApiKey();
        }
        
        // Fallback: localStorage'dan kontrol et
        const storedKey = localStorage.getItem('openai_api_key');
        if (storedKey && storedKey.startsWith('sk-')) {
            return storedKey;
        }
        
        return null;
    }

    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.quickActionsContainer = document.getElementById('quickActions');
        this.citySuggestionsContainer = document.getElementById('citySuggestions');
        this.apiKeyInput = document.getElementById('apiKeyInput');
        this.saveApiKeyButton = document.getElementById('saveApiKey');
        this.clearApiKeyButton = document.getElementById('clearApiKey');
        this.testApiButton = document.getElementById('testApiConnection');
        this.toggleVisibilityButton = document.getElementById('toggleApiKeyVisibility');
        this.apiStatus = document.getElementById('apiStatus');
        this.apiKeySource = document.getElementById('apiKeySource');
        this.apiKeyStatus = document.getElementById('apiKeyStatus');
        this.apiTestResults = document.getElementById('apiTestResults');
        this.testStatus = document.getElementById('testStatus');
        this.testResponseTime = document.getElementById('testResponseTime');
        this.testHttpCode = document.getElementById('testHttpCode');
        this.testDetail = document.getElementById('testDetail');
        this.rateLimitWarning = document.getElementById('rateLimitWarning');
        this.closeRateLimitWarning = document.getElementById('closeRateLimitWarning');
        
        // Tab elements
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        this.renderQuickActions();
        this.renderCitySuggestions();
        this.quickButtons = this.quickActionsContainer ? this.quickActionsContainer.querySelectorAll('.quick-btn') : [];
        this.supportedCitiesText = this.formatCityList();
        this.mapSection = document.getElementById('mapSection');
        this.mapContainer = document.getElementById('cityMap');
        this.mapSelect = document.getElementById('mapCitySelect');
        this.mapInfoText = document.getElementById('mapInfoText');
        this.map = null;
        this.mapMarkers = [];
        this.currentMapCityKey = null;
        
        // API anahtarını yükle ve göster
        this.loadAndDisplayApiKey();
        this.initializeMapSection();
    }

    getCityKeysInOrder() {
        const allKeys = Object.keys(travelData.cities);
        const ordered = CITY_ORDER.filter(key => allKeys.includes(key));
        const remaining = allKeys.filter(key => !CITY_ORDER.includes(key));
        return [...ordered, ...remaining];
    }

	findCityMatch(normalizedMessage = '') {
		if (!normalizedMessage) {
			return null;
		}

		for (const key of this.getCityKeysInOrder()) {
			const city = travelData.cities[key];
			const normalizedAliases = [key, city.name, ...(city.aliases || [])]
				.map(alias => this.normalizeQuery(alias))
				.filter(Boolean);
			const match = normalizedAliases.some(alias => normalizedMessage.includes(alias));
			if (match) {
				return { key, city };
			}
		}

		return null;
	}

	detectIntent(normalizedMessage = '') {
		if (!normalizedMessage) {
			return null;
		}

		const intents = [
			{ key: 'history', keywords: ['tarih', 'tarihi', 'antik', 'arkeoloji', 'arkeolog', 'kale', 'mozaik', 'müze', 'muze'] },
			{ key: 'food', keywords: ['yemek', 'yemegi', 'yemekler', 'lezzet', 'mutfak', 'tat', 'restoran', 'nerede yerim', 'gurme', 'kahvalti', 'kahvaltı'] },
			{ key: 'mustSee', keywords: ['gez', 'gezilecek', 'gör', 'görülecek', 'aktivite', 'ne yap', 'rota', 'plan', 'program', 'tur', 'gezi', 'rutu', 'neresi'] },
			{ key: 'lodging', keywords: ['konakla', 'konaklama', 'otel', 'nerede kal', 'nerede kalınır', 'otel öner', 'otel oner', 'otel tavsiye', 'pansiyon', 'butik otel'] }
		];

		for (const intent of intents) {
			if (intent.keywords.some(keyword => normalizedMessage.includes(keyword))) {
				return intent.key;
			}
		}

		return null;
	}

    renderQuickActions() {
        if (!this.quickActionsContainer) {
            this.quickButtons = [];
            return;
        }

        const fragment = document.createDocumentFragment();

        this.getCityKeysInOrder().forEach(key => {
            const city = travelData.cities[key];
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'quick-btn';
            button.dataset.query = `${city.name} hakkında bilgi verir misin?`;
            button.dataset.cityKey = key;
            button.textContent = city.name;
            fragment.appendChild(button);
        });

        const generalShortcuts = [
            { label: 'Gezilecek Yerler', query: 'Akdeniz gezilecek yerler listesi' },
            { label: 'Yerel Lezzetler', query: 'Akdeniz mutfağının en meşhur lezzetleri' },
            { label: '3 Günlük Rota', query: 'Akdeniz bölgesi için 3 günlük seyahat planı önerir misin?' }
        ];

        generalShortcuts.forEach(item => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'quick-btn general';
            button.dataset.query = item.query;
            button.textContent = item.label;
            fragment.appendChild(button);
        });

        this.quickActionsContainer.innerHTML = '';
        this.quickActionsContainer.appendChild(fragment);
        this.quickButtons = this.quickActionsContainer.querySelectorAll('.quick-btn');
    }

    renderCitySuggestions() {
        if (!this.citySuggestionsContainer) {
            return;
        }

        const fragment = document.createDocumentFragment();

        this.getCityKeysInOrder().forEach(key => {
            const city = travelData.cities[key];
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'city-card';
            card.dataset.query = `${city.name} için detaylı bir gezi planı önerir misin?`;
            card.dataset.cityKey = key;
            card.setAttribute('aria-label', `${city.name} için öneri al`);
            card.title = `${city.name} için öneri al`;
            card.style.backgroundImage = city.accentGradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            card.innerHTML = `
                <div class="city-card-content">
                    <div class="city-card-header">
                        <span class="city-name">${city.name}</span>
                        ${city.tagline ? `<span class="city-tag">${city.tagline}</span>` : ''}
                    </div>
                    <div class="city-card-meta">
                        <span class="city-chip"><i class="fas fa-location-dot"></i>${city.mustSee[0]}</span>
                        <span class="city-chip"><i class="fas fa-utensils"></i>${city.foods[0].name}</span>
                    </div>
                </div>
            `;
            fragment.appendChild(card);
        });

        this.citySuggestionsContainer.innerHTML = '';
        this.citySuggestionsContainer.appendChild(fragment);
    }

    initializeMapSection() {
        const hasLeaflet = typeof window !== 'undefined' && typeof window.L !== 'undefined';
        if (!this.mapContainer || !hasLeaflet) {
            if (this.mapSection) {
                this.mapSection.classList.add('map-disabled');
            }
            if (this.mapInfoText) {
                this.mapInfoText.textContent = 'Harita bileşeni yüklenemedi. İnternet bağlantınızı kontrol edin.';
            }
            return;
        }

        this.createMapInstance();
        this.renderMapCityOptions();

        if (this.mapSelect) {
            this.mapSelect.addEventListener('change', (event) => {
                const selectedKey = event.target.value;
                this.updateMapCity(selectedKey);
            });
        }

        const defaultCityKey = this.getCityKeysInOrder()[0];
        if (defaultCityKey) {
            this.updateMapCity(defaultCityKey);
        }
    }

    renderMapCityOptions() {
        if (!this.mapSelect) {
            return;
        }

        const fragment = document.createDocumentFragment();
        this.getCityKeysInOrder().forEach(key => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = travelData.cities[key].name;
            fragment.appendChild(option);
        });

        this.mapSelect.innerHTML = '';
        this.mapSelect.appendChild(fragment);
    }

    createMapInstance() {
        if (!this.mapContainer || this.map) {
            return;
        }

        const L = window.L;
        if (!L) {
            return;
        }

        const defaultView = [36.88414, 30.70563];
        this.map = L.map(this.mapContainer, {
            zoomControl: true,
            scrollWheelZoom: true,
            attributionControl: false
        }).setView(defaultView, 7);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '&copy; OpenStreetMap katkıcıları'
        }).addTo(this.map);
    }

    updateMapCity(cityKey) {
        if (!this.map || !cityKey || !travelData.cities[cityKey]) {
            return;
        }

        const city = travelData.cities[cityKey];
        const mapConfig = city.map;
        if (!mapConfig || typeof mapConfig.lat !== 'number' || typeof mapConfig.lng !== 'number') {
            return;
        }

        const { lat, lng, zoom = 12, description, highlights = [] } = mapConfig;
        this.map.setView([lat, lng], zoom);

        if (this.mapMarkers.length) {
            this.mapMarkers.forEach(marker => marker.remove());
        }
        this.mapMarkers = [];

        const points = highlights.length ? highlights : [{ name: city.name, lat, lng, description: city.description }];

        points.forEach(point => {
            if (typeof point.lat !== 'number' || typeof point.lng !== 'number') {
                return;
            }
            const marker = L.marker([point.lat, point.lng]).addTo(this.map);
            const popupContent = `<strong>${point.name}</strong>${point.description ? `<br>${point.description}` : ''}`;
            marker.bindPopup(popupContent);
            this.mapMarkers.push(marker);
        });

        if (this.mapInfoText) {
            this.mapInfoText.textContent = description || `${city.name} için öne çıkan noktalar görüntüleniyor.`;
        }

        if (this.mapSelect && this.mapSelect.value !== cityKey) {
            this.mapSelect.value = cityKey;
        }

        this.currentMapCityKey = cityKey;
    }

    formatCityList() {
        const cityNames = this.getCityKeysInOrder().map(key => travelData.cities[key].name);
        if (cityNames.length === 0) return '';
        if (cityNames.length === 1) return cityNames[0];
        const prefix = cityNames.slice(0, -1).join(', ');
        const last = cityNames[cityNames.length - 1];
        return `${prefix} ve ${last}`;
    }

    normalizeQuery(value = '') {
        return value
            .toString()
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ğ/g, 'g')
            .replace(/ş/g, 's')
            .replace(/ı/g, 'i')
            .replace(/ç/g, 'c')
            .replace(/ö/g, 'o')
            .replace(/ü/g, 'u')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    attemptSend(prefilledMessage = null) {
        if (!this.messageInput) {
            return;
        }

        if (typeof prefilledMessage === 'string' && this.messageInput) {
            this.messageInput.value = prefilledMessage;
        }

        const config = typeof getApiConfig === 'function' ? getApiConfig() : { minRequestInterval: 3000 };
        const minIntervalMs = config.minRequestInterval || 3000;
            const now = Date.now();
        const timeRemaining = minIntervalMs - (now - this.lastSentAt);
            
            if (timeRemaining > 0) {
                const seconds = Math.ceil(timeRemaining / 1000);
                this.updateApiStatus(`Lütfen ${seconds} saniye bekleyin (API limiti koruması).`, 'error');
                return;
            }

        if (!this.messageInput.value.trim()) {
            return;
        }

        this.lastSentAt = now;
            this.sendMessage();
    }

    bindEvents() {
        this.sendButton.addEventListener('click', () => this.attemptSend());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.attemptSend();
            }
        });
        
        this.quickButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const query = e.currentTarget.dataset.query;
                const cityKey = e.currentTarget.dataset.cityKey;
                if (cityKey) {
                    this.updateMapCity(cityKey);
                }
                this.attemptSend(query || null);
            });
        });

        if (this.citySuggestionsContainer) {
            this.citySuggestionsContainer.addEventListener('click', (event) => {
                const card = event.target.closest('.city-card');
                if (!card) return;
                event.preventDefault();
                const query = card.dataset.query;
                const cityKey = card.dataset.cityKey;
                if (cityKey) {
                    this.updateMapCity(cityKey);
                }
                this.attemptSend(query || null);
            });
        }

        this.saveApiKeyButton.addEventListener('click', () => this.saveApiKey());
        this.apiKeyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveApiKey();
            }
        });

        if (this.clearApiKeyButton) {
            this.clearApiKeyButton.addEventListener('click', () => this.clearApiKey());
        }

        if (this.testApiButton) {
            this.testApiButton.addEventListener('click', () => this.performApiTest());
        }

        if (this.toggleVisibilityButton) {
            this.toggleVisibilityButton.addEventListener('click', () => this.toggleApiKeyVisibility());
        }

        if (this.closeRateLimitWarning) {
            this.closeRateLimitWarning.addEventListener('click', () => {
                if (this.rateLimitWarning) {
                    this.rateLimitWarning.style.display = 'none';
                }
            });
        }

        // Tab switching
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => this.switchTab(e.target.closest('.tab-btn').dataset.tab));
        });
    }

    // Tab geçiş fonksiyonu
    switchTab(tabName) {
        // Remove active class from all tabs
        this.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to selected tab
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(`${tabName}Tab`);
        
        if (activeButton) activeButton.classList.add('active');
        if (activeContent) activeContent.classList.add('active');
    }

    // Rate limit uyarısını göster
    showRateLimitWarning() {
        if (this.rateLimitWarning) {
            this.rateLimitWarning.style.display = 'flex';
        }
    }

    // API anahtarını yükle ve göster
    loadAndDisplayApiKey() {
        const configKey = typeof API_CONFIG !== 'undefined' && API_CONFIG.OPENAI_API_KEY && 
                          API_CONFIG.OPENAI_API_KEY !== 'sk-your-api-key-here' ? 
                          API_CONFIG.OPENAI_API_KEY : null;
        const storedKey = localStorage.getItem('openai_api_key');
        
        let displayKey = '';
        let source = 'Yok';
        let status = 'Ayarlanmadı';
        
        if (storedKey && storedKey.startsWith('sk-')) {
            displayKey = storedKey;
            source = 'LocalStorage (Kullanıcı)';
            status = 'Aktif';
        } else if (configKey && configKey.startsWith('sk-')) {
            displayKey = configKey;
            source = 'Config.js (Varsayılan)';
            status = 'Aktif';
        }
        
        // API anahtarını input'a yükle (masked olarak)
        if (displayKey) {
            this.apiKeyInput.value = displayKey;
            this.apiKeyInput.placeholder = 'API anahtarı yüklendi';
        }
        
        // Bilgileri göster
        if (this.apiKeySource) {
            this.apiKeySource.textContent = source;
            this.apiKeySource.className = `info-value ${displayKey ? 'active' : 'inactive'}`;
        }
        
        if (this.apiKeyStatus) {
            this.apiKeyStatus.textContent = status;
            this.apiKeyStatus.className = `info-value ${displayKey ? 'active' : 'inactive'}`;
        }
    }

    // API anahtarı görünürlüğünü değiştir
    toggleApiKeyVisibility() {
        const input = this.apiKeyInput;
        const icon = this.toggleVisibilityButton.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
            this.toggleVisibilityButton.title = 'Anahtarı gizle';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
            this.toggleVisibilityButton.title = 'Anahtarı göster';
        }
    }

    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;

        this.addMessage(message, 'user');
        this.messageInput.value = '';
        
        // Typing indicator
        this.showTypingIndicator();
        
        // Simulate thinking time
        setTimeout(async () => {
            this.hideTypingIndicator();
            const response = await this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<p>${content}</p>`;
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span>Yazıyor</span>
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

	async generateResponse(message) {
		const normalizedMessage = this.normalizeQuery(message);
		const intent = this.detectIntent(normalizedMessage);
		const cityMatch = this.findCityMatch(normalizedMessage);
		if (cityMatch) {
			this.updateMapCity(cityMatch.key);
		}
		const config = typeof getApiConfig === 'function' ? getApiConfig() : { 
			useFallback: true, 
			autoFallbackOnRateLimit: true 
		};

		// Önce yerel, konuya özel yanıtları dene
		if (cityMatch && intent) {
			return this.getCityIntentResponse(cityMatch.city, intent);
		}

		if (!cityMatch && intent) {
			return this.getGeneralIntentResponse(intent);
		}

		if (cityMatch) {
			return this.getCityInfo(cityMatch.city);
		}

		// Yardım talepleri
		if (normalizedMessage.includes('yardim') || normalizedMessage.includes('help') || normalizedMessage.includes('nasil')) {
			return this.getHelpInfo();
		}

		// Yerel cevap yoksa GPT çağrısı yap
		if (this.apiKey) {
			try {
				const gptResponse = await this.callGPTAPI(message);
				if (gptResponse) {
					return gptResponse;
				}
			} catch (error) {
				const errorMsg = error.message || '';
				
				if (errorMsg.includes('429')) {
					if (config.autoFallbackOnRateLimit) {
						this.updateApiStatus('⚠️ API limiti aşıldı. Yerel veriye geçildi.', 'error');
						this.showRateLimitWarning();
						console.warn('Rate limit aşıldı, yerel veri kullanılıyor.');
					} else {
						this.updateApiStatus('API limiti aşıldı. Lütfen birkaç dakika bekleyin.', 'error');
						this.showRateLimitWarning();
						return 'Üzgünüm, API limit hatası nedeniyle şu anda yanıt veremiyorum. Lütfen birkaç dakika bekleyip tekrar deneyin.';
					}
				} else if (errorMsg.includes('401')) {
					this.updateApiStatus('API anahtarı geçersiz. Yerel veriye geçildi.', 'error');
				} else {
					this.updateApiStatus('API hatası. Yerel veriye geçildi.', 'error');
				}
			}
		}

		// Hiçbiri eşleşmediyse genel statik içerik
		return this.getDefaultResponse();
	}

    getCityInfo(city) {
        let response = `<strong>${city.name}</strong>`;
        if (city.tagline) {
            response += `<br><em>${city.tagline}</em>`;
        }
        response += `<br><br>${city.description}<br><br>`;
        
        response += `<strong>🏛️ Tarihi Yerler:</strong><br>`;
        city.historicalPlaces.forEach(place => {
            response += `• <strong>${place.name}</strong> (${place.period}): ${place.description}<br>`;
        });
        
        response += `<br><strong>👀 Görülmesi Gerekenler:</strong><br>`;
        city.mustSee.forEach(item => {
            response += `• ${item}<br>`;
        });
        
        response += `<br><strong>🍽️ Yerel Lezzetler:</strong><br>`;
        city.foods.forEach(food => {
            response += `• <strong>${food.name}</strong>: ${food.description}<br>`;
        });
        
        return response;
    }

	getCityIntentResponse(city, intent) {
		switch (intent) {
			case 'history':
				return this.getCityHistoricalInfo(city);
			case 'food':
				return this.getCityFoodInfo(city);
			case 'mustSee':
				return this.getCityMustSeeInfo(city);
			case 'lodging':
				return this.getCityAccommodationInfo(city);
			default:
				return this.getCityInfo(city);
		}
	}

	getGeneralIntentResponse(intent) {
		switch (intent) {
			case 'history':
				return this.getHistoricalPlacesInfo();
			case 'food':
				return this.getFoodInfo();
			case 'mustSee':
				return this.getMustSeeInfo();
			case 'lodging':
				return this.getAccommodationInfo();
			default:
				return this.getDefaultResponse();
		}
	}

	getCityHistoricalInfo(city) {
		let response = `<strong>${city.name} - Tarihi Yerler</strong><br><br>`;
	
		if (!city.historicalPlaces || city.historicalPlaces.length === 0) {
			return `${response}Şehir için kayıtlı tarihi nokta bulunamadı.`;
		}

		city.historicalPlaces.forEach(place => {
			response += `• <strong>${place.name}</strong> (${place.period}): ${place.description}<br>`;
		});

		return response;
	}

	getCityFoodInfo(city) {
		let response = `<strong>${city.name} - Yerel Lezzetler</strong><br><br>`;

		if (!city.foods || city.foods.length === 0) {
			return `${response}Şehir için kayıtlı yerel lezzet bulunamadı.`;
		}

		city.foods.forEach(food => {
			response += `• <strong>${food.name}</strong>: ${food.description}<br>`;
		});

		return response;
	}

	getCityMustSeeInfo(city) {
		let response = `<strong>${city.name} - Görülmesi Gerekenler</strong><br><br>`;

		if (!city.mustSee || city.mustSee.length === 0) {
			return `${response}Şehir için kayıtlı öneri bulunamadı.`;
		}

		city.mustSee.forEach(item => {
			response += `• ${item}<br>`;
		});

		return response;
	}

	getCityAccommodationInfo(city) {
		let response = `<strong>${city.name} - Konaklama Önerileri</strong><br><br>`;

		if (!city.accommodations || city.accommodations.length === 0) {
			return `${response}Şehir için kayıtlı konaklama önerisi bulunamadı.`;
		}

		city.accommodations.forEach(stay => {
			const areaText = stay.area ? ` (${stay.area})` : '';
			response += `• <strong>${stay.name}</strong>${areaText}: ${stay.description}<br>`;
		});

		return response;
	}

    getHistoricalPlacesInfo() {
        let response = `<strong>🏛️ Akdeniz Bölgesi'nin Önemli Tarihi Yerleri:</strong><br><br>`;
        
        this.getCityKeysInOrder().forEach(key => {
            const city = travelData.cities[key];
            response += `<strong>${city.name}:</strong><br>`;
            city.historicalPlaces.forEach(place => {
                response += `• ${place.name} (${place.period})<br>`;
            });
            response += `<br>`;
        });
        
        return response;
    }

    getFoodInfo() {
        let response = `<strong>🍽️ Akdeniz Bölgesi'nin Meşhur Yemekleri:</strong><br><br>`;
        
        this.getCityKeysInOrder().forEach(key => {
            const city = travelData.cities[key];
            response += `<strong>${city.name}:</strong><br>`;
            city.foods.forEach(food => {
                response += `• <strong>${food.name}</strong>: ${food.description}<br>`;
            });
            response += `<br>`;
        });
        
        return response;
    }

    getMustSeeInfo() {
        let response = `<strong>👀 Akdeniz'de Mutlaka Görülmesi Gerekenler:</strong><br><br>`;
        
        this.getCityKeysInOrder().forEach(key => {
            const city = travelData.cities[key];
            response += `<strong>${city.name}:</strong><br>`;
            city.mustSee.forEach(item => {
                response += `• ${item}<br>`;
            });
            response += `<br>`;
        });
        
        return response;
    }

	getAccommodationInfo() {
		let response = `<strong>🛎️ Akdeniz'de Konaklama Önerileri:</strong><br><br>`;

		this.getCityKeysInOrder().forEach(key => {
			const city = travelData.cities[key];
			if (!city.accommodations || city.accommodations.length === 0) {
				return;
			}

			response += `<strong>${city.name}:</strong><br>`;
			city.accommodations.slice(0, 3).forEach(stay => {
				const areaText = stay.area ? ` (${stay.area})` : '';
				response += `• <strong>${stay.name}</strong>${areaText}: ${stay.description}<br>`;
			});
			response += `<br>`;
		});

		return response;
	}

    getHelpInfo() {
        const cityList = this.supportedCitiesText || this.formatCityList();
        return `<strong>🤖 Nasıl Yardımcı Olabilirim?</strong><br><br>
        • <strong>Şehir isimleri</strong> yazarak ilgili destinasyonun gezilecek yerlerini ve lezzetlerini öğrenebilirsiniz<br>
        • <strong>"Tarihi yerler"</strong> yazarak bölgedeki önemli antik alanları keşfedebilirsiniz<br>
        • <strong>"Yemekler"</strong> veya <strong>"mutfak"</strong> yazarak yerel tatları öğrenebilirsiniz<br>
        • <strong>"Gezilecek yerler"</strong> ya da <strong>"rota"</strong> yazarak kısa tur önerileri alabilirsiniz<br><br>
        <strong>Desteklediğim şehirler:</strong> ${cityList}<br><br>
        <strong>💡 İpucu:</strong> Hızlı butonları ve şehir kartlarını kullanarak anında sohbeti başlatabilirsiniz!`;
    }

    getDefaultResponse() {
        const cityList = this.supportedCitiesText || this.formatCityList();
        return [
            'Merhaba! Akdeniz bölgesindeki gezilecek yerler, yerel lezzetler ve tarihi duraklar hakkında yardımcı olabilirim.',
            `Hangi şehir hakkında bilgi almak istersiniz? ${cityList}.`,
			'"tarihi yerler", "yemekler", "gezilecek yerler", "rota" ya da "konaklama" yazarak odaklı öneriler isteyebilirsiniz.'
        ].join(' ');
    }

    // GPT API Fonksiyonları
    async callGPTAPI(message) {
        // Config'den ayarları al
        const config = typeof getApiConfig === 'function' ? getApiConfig() : {
            model: 'gpt-3.5-turbo',
            maxTokens: 500,
            temperature: 0.7
        };

        // Ne backend ne de tarayıcı anahtarı yoksa çağrı yapma
        if (!this.apiKey && !config.backendUrl) return null;

        const systemPrompt = `Sen Akdeniz bölgesi seyahat uzmanısın. Adana, Antalya, Burdur, Hatay, Isparta, Mersin, Kahramanmaraş ve Osmaniye hakkında; tarihi yerler, görülmesi gereken mekanlar, yerel yemekler ve pratik rota ipuçları veriyorsun.
        
        Yanıtlarını şu formatta ver:
        - Kısa ve öz ol
        - Emojiler kullan
        - Türkçe yanıt ver
        - Pratik öneriler ve zamanlama tüyoları ekle
        - Güvenilir ve güncel bilgiler paylaş
        
        Sadece Akdeniz bölgesi odaklı konuş; konu dışına çıkma.
        Desteklediğin şehirler: Adana, Antalya, Burdur, Hatay, Isparta, Mersin, Kahramanmaraş, Osmaniye.`;

        const payload = {
            model: config.model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: message }
            ],
            max_tokens: config.maxTokens,
            temperature: config.temperature
        };

        const doFetch = async () => {
            // Backend kullanımı zorunlu (USE_BACKEND flag'i varsa)
            if (config.useBackend || config.backendUrl) {
                console.log('🔄 Backend üzerinden istek gönderiliyor...');
                try {
                    const resp = await fetch(`${config.backendUrl}/api/chat`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            messages: payload.messages,
                            model: payload.model,
                            max_tokens: payload.max_tokens,
                            temperature: payload.temperature
                        })
                    });
                    
                    if (resp.ok) {
                        console.log('✅ Backend yanıtı başarılı');
                        return resp;
                    }
                    
                    // Backend'den hata geldi
                    const errorData = await resp.json().catch(() => ({}));
                    console.error('❌ Backend hatası:', resp.status, errorData);
                    
                    // Backend hatası varsa hata fırlat (direkt OpenAI'ye GİTME)
                    throw new Error(`Backend Error: ${resp.status} - ${errorData.message || errorData.error || 'Unknown error'}`);
                    
                } catch (err) {
                    console.error('❌ Backend bağlantı hatası:', err.message);
                    
                    // Backend çalışmıyorsa kullanıcıyı bilgilendir
                    if (err.message.includes('fetch') || err.message.includes('Network')) {
                        throw new Error('Backend sunucusu çalışmıyor! Lütfen "start.bat" ile başlatın.');
                    }
                    
                    throw err;
                }
            }
            
            // Backend yoksa ve direkt API anahtarı varsa (GÜVENLİ DEĞİL - sadece fallback)
            if (this.apiKey) {
                console.warn('⚠️ DİKKAT: Direkt OpenAI bağlantısı kullanılıyor (önerilmez)');
                const response = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${this.apiKey}`
                    },
                    body: JSON.stringify(payload)
                });
                return response;
            }
            
            throw new Error('Ne backend ne de API anahtarı yapılandırılmış!');
        };

        // Exponential backoff for 429 - config'den al
        const configRetry = typeof getApiConfig === 'function' ? getApiConfig() : {};
        const maxRetries = configRetry.maxRetries || 2;
        const retryDelay = configRetry.retryDelay || 5000;
        
        let attempt = 0;
        let lastError;
        
        while (attempt <= maxRetries) {
            try {
                const res = await doFetch();
                
                if (res.status === 429) {
                    lastError = new Error('429');
                    
                    // Rate limit hatası - daha uzun bekle
                    if (attempt < maxRetries) {
                        const waitMs = Math.min(retryDelay * Math.pow(2, attempt), 30000); // Max 30 saniye
                        console.warn(`Rate limit (429), ${waitMs}ms bekleniyor... (Deneme ${attempt + 1}/${maxRetries})`);
                        await new Promise(r => setTimeout(r, waitMs));
                        attempt += 1;
                        continue;
                    } else {
                        // Max retry aşıldı, hata fırlat
                        throw new Error('429: Rate limit aşıldı, maksimum deneme sayısına ulaşıldı');
                    }
                }
                
                if (!res.ok) {
                    const errorData = await res.json().catch(() => ({}));
                    throw new Error(`API Error: ${res.status} - ${errorData.error?.message || 'Bilinmeyen hata'}`);
                }
                
                const data = await res.json();
                return data.choices[0].message.content;
                
            } catch (err) {
                lastError = err;
                
                // Ağ hatalarında kısa bekleyip tekrar dene
                if ((err.message || '').toLowerCase().includes('network') || 
                    (err.message || '').toLowerCase().includes('fetch')) {
                    if (attempt < maxRetries) {
                        const waitMs = Math.min(1000 * Math.pow(2, attempt), 8000);
                        console.warn(`Ağ hatası, ${waitMs}ms bekleniyor...`);
                        await new Promise(r => setTimeout(r, waitMs));
                        attempt += 1;
                        continue;
                    }
                }
                
                // Diğer hatalar için direkt çık
                break;
            }
        }
        
        console.error('GPT API Error:', lastError);
        throw lastError;
    }

    // API Anahtarı Yönetimi
    saveApiKey() {
        const apiKey = this.apiKeyInput.value.trim();
        if (!apiKey) {
            this.updateApiStatus('API anahtarı boş olamaz!', 'error');
            return;
        }

        if (!apiKey.startsWith('sk-')) {
            this.updateApiStatus('Geçersiz API anahtarı formatı! (sk- ile başlamalı)', 'error');
            return;
        }

        if (apiKey.length < 20) {
            this.updateApiStatus('API anahtarı çok kısa!', 'error');
            return;
        }

        this.apiKey = apiKey;
        localStorage.setItem('openai_api_key', apiKey);
        this.updateApiStatus('✓ API anahtarı kaydedildi!', 'connected');
        
        // Bilgileri güncelle
        this.loadAndDisplayApiKey();
        
        // Test API bağlantısı
        setTimeout(() => {
            this.testApiConnection();
        }, 500);
    }

    clearApiKey() {
        // Confirm dialog
        if (!confirm('API anahtarını silmek istediğinizden emin misiniz?\n\nConfig.js\'de tanımlı anahtar varsa o kullanılacaktır.')) {
            return;
        }
        
        localStorage.removeItem('openai_api_key');
        this.apiKey = null;
        
        // Config'den tekrar yükle
        const configKey = this.getIntegratedApiKey();
        if (configKey) {
            this.apiKey = configKey;
            this.updateApiStatus('LocalStorage temizlendi. Config.js anahtarı kullanılıyor.', 'default');
        } else {
            this.updateApiStatus('API anahtarı temizlendi. Yerel veri kullanılacak.', 'default');
        }
        
        // Bilgileri güncelle
        this.loadAndDisplayApiKey();
    }

    async testApiConnection() {
        try {
            // Daha basit bir test mesajı gönder
            const testResponse = await this.callGPTAPI('Merhaba');
            if (testResponse && testResponse.length > 0) {
                this.updateApiStatus('GPT API bağlantısı başarılı!', 'connected');
            } else {
                this.updateApiStatus('API yanıtı boş geldi!', 'error');
            }
        } catch (error) {
            console.error('API Test Error:', error);
            let errorMessage = 'API bağlantısı başarısız!';
            
            if (error.message.includes('401')) {
                errorMessage = 'Geçersiz API anahtarı!';
            } else if (error.message.includes('429')) {
                errorMessage = 'API limiti aşıldı!';
            } else if (error.message.includes('403')) {
                errorMessage = 'API erişim izni yok!';
            } else if (error.message.includes('network') || error.message.includes('fetch')) {
                errorMessage = 'İnternet bağlantısı sorunu!';
            }
            
            this.updateApiStatus(errorMessage, 'error');
        }
    }

    // Detaylı API Bağlantı Testi Modülü
    async performApiTest() {
        if (!this.apiTestResults) return;

        // Test butonunu devre dışı bırak
        if (this.testApiButton) {
            this.testApiButton.disabled = true;
            this.testApiButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Test Ediliyor...</span>';
        }

        // Test sonuçlarını göster
        this.apiTestResults.style.display = 'block';
        this.testStatus.textContent = 'Test ediliyor...';
        this.testStatus.className = 'test-value testing';
        this.testResponseTime.textContent = '-';
        this.testHttpCode.textContent = '-';
        this.testDetail.textContent = 'API bağlantısı test ediliyor, lütfen bekleyin...';

        const startTime = Date.now();
        let httpCode = '-';
        let testDetail = '';
        let testStatus = '';
        let statusClass = '';

        try {
            // API anahtarı kontrolü
            const currentApiKey = this.apiKey || this.getIntegratedApiKey();
            
            if (!currentApiKey) {
                throw new Error('NO_API_KEY');
            }

            // Config'den ayarları al
            const config = typeof getApiConfig === 'function' ? getApiConfig() : {
                model: 'gpt-3.5-turbo',
                maxTokens: 50,
                temperature: 0.7,
                backendUrl: null
            };

            // Test mesajı (minimal token kullanımı için)
            const testMessage = 'test';
            const systemPrompt = 'Sadece "OK" yaz.';

            const payload = {
                model: config.model,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: testMessage }
                ],
                max_tokens: 10,
                temperature: 0.3
            };

            let response;
            const doFetch = async () => {
                // Önce backend varsa onu dene
                if (config.backendUrl) {
                    try {
                        const resp = await fetch(`${config.backendUrl}/api/chat`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                messages: payload.messages,
                                model: payload.model,
                                max_tokens: payload.max_tokens,
                                temperature: payload.temperature
                            })
                        });
                        httpCode = resp.status;
                        if (resp.ok) {
                            const data = await resp.json();
                            const endTime = Date.now();
                            const responseTime = endTime - startTime;
                            
                            testStatus = 'Başarılı ✓';
                            statusClass = 'success';
                            testDetail = `Backend üzerinden bağlantı başarılı. Model: ${config.model}`;
                            this.testResponseTime.textContent = `${responseTime} ms`;
                            this.testHttpCode.textContent = `${httpCode} (Backend)`;
                            this.testStatus.textContent = testStatus;
                            this.testStatus.className = `test-value ${statusClass}`;
                            this.testDetail.textContent = testDetail;
                            this.updateApiStatus('GPT API bağlantısı başarılı!', 'connected');
                            return;
                        } else {
                            const errorData = await resp.json().catch(() => ({}));
                            throw new Error(`HTTP ${resp.status}: ${errorData.error || 'Backend hatası'}`);
                        }
                    } catch (err) {
                        if (err.message.includes('HTTP')) throw err;
                        // Backend başarısız olursa direkt OpenAI'ye geç
                    }
                }
                
                // Doğrudan OpenAI API çağrısı
                response = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${currentApiKey}`
                    },
                    body: JSON.stringify(payload)
                });
                
                httpCode = response.status;
                return response;
            };

            response = await doFetch();
            const endTime = Date.now();
            const responseTime = endTime - startTime;

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(`HTTP ${response.status}: ${errorData.error?.message || errorData.error || 'Bilinmeyen hata'}`);
            }

            const data = await response.json();
            
            if (data.choices && data.choices[0] && data.choices[0].message) {
                testStatus = 'Başarılı ✓';
                statusClass = 'success';
                testDetail = `API bağlantısı başarılı. Model: ${config.model}, Kullanılan token: ${data.usage?.total_tokens || 'N/A'}`;
                this.updateApiStatus('GPT API bağlantısı başarılı!', 'connected');
            } else {
                throw new Error('Geçersiz yanıt formatı');
            }

            // Sonuçları göster
            this.testResponseTime.textContent = `${responseTime} ms`;
            this.testHttpCode.textContent = httpCode;
            this.testStatus.textContent = testStatus;
            this.testStatus.className = `test-value ${statusClass}`;
            this.testDetail.textContent = testDetail;

        } catch (error) {
            const endTime = Date.now();
            const responseTime = endTime - startTime;

            console.error('API Test Error:', error);
            
            let errorType = 'Bilinmeyen Hata';
            statusClass = 'error';

            if (error.message === 'NO_API_KEY') {
                errorType = 'API Anahtarı Bulunamadı';
                testDetail = 'Lütfen önce bir API anahtarı girin ve kaydedin.';
            } else if (error.message.includes('401')) {
                errorType = 'Geçersiz API Anahtarı';
                testDetail = 'API anahtarınız geçersiz veya süresi dolmuş. Lütfen kontrol edin.';
            } else if (error.message.includes('429')) {
                errorType = 'API Limiti Aşıldı';
                testDetail = 'Çok fazla istek gönderildi. Lütfen birkaç dakika bekleyin.';
            } else if (error.message.includes('403')) {
                errorType = 'Erişim İzni Yok';
                testDetail = 'API anahtarınızın bu endpoint\'e erişim izni yok.';
            } else if (error.message.includes('network') || error.message.includes('fetch') || error.message.includes('Failed to fetch')) {
                errorType = 'Ağ Bağlantı Hatası';
                testDetail = 'İnternet bağlantınızı kontrol edin veya backend sunucusunun çalıştığından emin olun.';
            } else if (error.message.includes('HTTP')) {
                errorType = `HTTP Hatası (${httpCode})`;
                testDetail = error.message;
            } else {
                errorType = 'Bağlantı Hatası';
                testDetail = error.message || 'Bilinmeyen bir hata oluştu.';
            }

            testStatus = `Başarısız ✗`;
            this.testStatus.textContent = testStatus;
            this.testStatus.className = `test-value ${statusClass}`;
            this.testResponseTime.textContent = `${responseTime} ms`;
            this.testHttpCode.textContent = httpCode !== '-' ? httpCode : 'N/A';
            this.testDetail.textContent = `${errorType}: ${testDetail}`;
            this.updateApiStatus(`API testi başarısız: ${errorType}`, 'error');
        } finally {
            // Test butonunu tekrar etkinleştir
            if (this.testApiButton) {
                this.testApiButton.disabled = false;
                this.testApiButton.innerHTML = '<i class="fas fa-plug"></i> <span>Test</span>';
            }
        }
    }

    updateApiStatus(message, type = 'default') {
        if (!message) {
            if (this.apiKey) {
                message = '🤖 GPT AI aktif - Gelişmiş yanıtlar alabilirsiniz';
                type = 'connected';
            } else {
                message = '📚 Yerel veri kullanılıyor - Temel bilgiler mevcut';
                type = 'default';
            }
        }
        
        // API durumunu sadece geliştirici modunda göster
        const config = typeof getApiConfig === 'function' ? getApiConfig() : { showApiStatus: false };
        if (!config.showApiStatus) {
            this.apiStatus.style.display = 'none';
            return;
        }
        
        this.apiStatus.textContent = message;
        this.apiStatus.className = `status-text ${type}`;
    }
}

// Chatbot'u başlat
document.addEventListener('DOMContentLoaded', () => {
    new TravelChatbot();
});

