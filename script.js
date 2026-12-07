// =========================================================================
// 1. Eser Verileri (Sergileme amaçlı — satış bilgisi içermez)
// =========================================================================
const ARTWORKS = [
  {
    id: 1,
    title: "Birlikte — Altılı Ahşap Figürler",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Doğal Ahşap & Asamblaj",
    medium: "Doğal ahşap gövdeler, el yapımı figür başları ve metal kaide",
    dimensions: "6'lı grup kompozisyon",
    image: "images/nazan-eser-01.jpg",
    imagePosition: "center 20%",
    description:
      "Doğanın şekillendirdiği ham ahşap parçalarının, her biri kendi duruşu ve yüz ifadesine sahip altı figürle bir araya geldiği çok sesli heykel çalışması.",
    viewNote:
      "Altı figürün her birinin bakış açısını ve mimiklerini tek tek izleyin; yan yana geldiklerinde sessiz bir topluluk hikayesi kuruyorlar."
  },
  {
    id: 2,
    title: "Mahalle Sakinleri",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Dönüşüm & Karakterler",
    medium: "Buluntu ahşap, el yapımı başlar, kumaş yaka, düğme, örgü takke ve rozet",
    dimensions: "4'lü grup kompozisyon",
    image: "images/nazan-eser-02.jpg",
    imagePosition: "center 18%",
    description:
      "Eski kot yakaları, metal düğmeler, el örgüsü takke ve hatıra rozet gibi gündelik eşyaların ham ahşapla buluşarak sıcak karakterlere dönüştüğü asamblaj.",
    viewNote:
      "Figürlerin yakalarındaki düğme, kumaş ve rozet gibi küçük buluntu detayları keşfedin; her malzeme karaktere ayrı bir kişilik katıyor."
  },
  {
    id: 3,
    title: "Sessiz Dörtlü",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Doğal Ahşap & Asamblaj",
    medium: "Doğal ahşap, el yapımı figür başları, tel gözlük ve deniz taşı",
    dimensions: "4'lü grup kompozisyon",
    image: "images/nazan-eser-03.jpg",
    imagePosition: "center 18%",
    description:
      "Boyalı ve doğal gri dokulu yüz ifadelerinin, ince tel gözlük ve cebinde küçük bir taş taşıyan figürle dingin bir denge kurduğu dörtlü çalışma.",
    viewNote:
      "Soldaki sıcak renkli yüzlerle sağdaki taş dokulu gri yüzler arasındaki kontrastı ve ince tel gözlük detayını fark edebilirsiniz."
  },
  {
    id: 4,
    title: "Hareket ve Bakış",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Doğal Ahşap & Asamblaj",
    medium: "Doğal ahşap, dal parçaları, bükülmüş tel ve el yapımı başlar",
    dimensions: "3'lü grup kompozisyon",
    image: "images/nazan-eser-04.jpg",
    imagePosition: "center 20%",
    description:
      "Ellerinde ahşap çubuklarla sarmal tel üzerinde havalanan dinamik figür ile onu izleyen iki durgun figür arasında güçlü bir sahne kurgusu.",
    viewNote:
      "Soldaki figürün sarmal tel üzerindeki hareket enerjisi ile sağdaki iki figürün sakin duruşu arasındaki gerilimi hissedin."
  },
  {
    id: 5,
    title: "İkili — Sıcak Ahşap",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Doğal Ahşap & Asamblaj",
    medium: "Doğal damarlı ahşap, el yapımı figür başları ve ahşap kaide",
    dimensions: "2'li kompozisyon",
    image: "images/nazan-eser-05.jpg",
    imagePosition: "center 18%",
    description:
      "Bal rengi damarlı ahşap gövdelerin birbirine hafifçe eğilen samimi duruşuyla yakınlık ve eşlik etme duygusunu öne çıkaran ikili heykel.",
    viewNote:
      "İki figürün birbirine doğru eğilen baş çizgilerine ve ahşabın doğal damar akışına yakından bakın."
  },
  {
    id: 6,
    title: "Dağ Keçisi",
    year: "2026",
    category: "doga",
    categoryLabel: "Doğa & Canlılar",
    series: "Doğaya Bakış",
    medium: "Dokulu heykel hamuru ve doğal form",
    dimensions: "Büyük ölçekli sergi heykeli",
    image: "images/nazan-eser-08.jpg",
    imagePosition: "center center",
    description:
      "Kıvrımlı halkalı boynuzları ve derin dokulu yüzeyiyle doğanın gücünü ve sabrını yansıtan, Doğaya Bakış sergisi kapsamında açık alanda sergilenen heykel.",
    viewNote:
      "Boynuzlardaki ritmik kıvrımları ve gövdedeki katmanlı el dokusunu takip ederek malzemenin canlılığını hissedebilirsiniz."
  },
  {
    id: 7,
    title: "Elmalar",
    year: "2026",
    category: "doga",
    categoryLabel: "Doğa & Canlılar",
    series: "Doğaya Bakış",
    medium: "El yapımı dokulu form, akrilik boya, doğal dal sapları ve ahşap kaide",
    dimensions: "8'li seri",
    image: "images/nazan-eser-07.jpg",
    imagePosition: "center center",
    description:
      "Gerçek ağaç dallarıyla tamamlanan, canlı kırmızı ve yeşil fırça geçişleriyle her biri benzersiz renklendirilmiş sekizli elma heykeli serisi.",
    viewNote:
      "Her elmanın üzerindeki boya akışının ve doğal dal sapının farklı olduğunu göreceksiniz; tıpkı doğada hiçbir meyvenin birebir aynı olmaması gibi."
  },
  {
    id: 8,
    title: "Üç Beyaz Kuş",
    year: "2026",
    category: "doga",
    categoryLabel: "Doğa & Canlılar",
    series: "Doğa Formları",
    medium: "Dokulu heykel hamuru, metal tel ve doğal ahşap kaide",
    dimensions: "3'lü grup çalışması",
    image: "images/WhatsApp Image 2026-11-29 at 20.19.56.jpeg",
    imagePosition: "center center",
    description:
      "İnce metal ayaklar üzerinde dengelenmiş, beyaz dokulu yüzeyleri ve siyah gagalarıyla sade ama güçlü bir duruş sergileyen üçlü kuş heykeli.",
    viewNote:
      "Kuşların baş açılarını ve birbirlerine yönelişini izleyin; en yalın renklerle bile hareket ve merak duygusu yaratılabiliyor."
  },
  {
    id: 9,
    title: "Bavullu Yolcular",
    year: "2026",
    category: "asamblaj",
    categoryLabel: "Asamblaj & Form",
    series: "Dönüşüm & Asamblaj",
    medium: "Çıtalı ahşap, metal tel örgü, el yapımı başlar ve ahşap bavullar",
    dimensions: "3'lü grup kompozisyon",
    image: "images/nazan-eser-09.jpg",
    imagePosition: "center 20%",
    description:
      "Çıtalı ahşap gövdeler, içinden ışık geçen tel örgü pencereler ve ellerinde küçük ahşap bavullarla yola çıkmaya hazır üç özgün figür.",
    viewNote:
      "Gövdelerdeki yuvarlak tel örgü açıklıklardan arka planın görünüşünü ve ellerdeki minik ahşap bavul detaylarını inceleyin."
  },
  {
    id: 10,
    title: "Organik Form",
    year: "2026",
    category: "asamblaj",
    categoryLabel: "Asamblaj & Form",
    series: "Doğal Ahşap & Form",
    medium: "Doğal yontulmuş ahşap, dokulu kil ve buluntu form, ahşap kaide",
    dimensions: "Tekil heykel",
    image: "images/nazan-eser-06.jpg",
    imagePosition: "center center",
    description:
      "Doğal bir dalın akışkan kıvrımını heykelsi bir silüetle birleştiren, yalın ve zamansız organik form çalışması.",
    viewNote:
      "Dalın doğal eğrisinin kesilmeden olduğu gibi korunduğunu ve üstteki dairesel formla nasıl sakin bir denge kurduğunu gözlemleyin."
  },
  {
    id: 11,
    title: "Sohbet Eden Figürler",
    year: "2026",
    category: "figurler",
    categoryLabel: "Ahşap Figürler",
    series: "Doğal Ahşap & Asamblaj",
    medium: "Doğal ahşap, el yapımı figür başları, dantel ve metal kaide",
    dimensions: "Değişken boyutlu 5'li kompozisyon",
    image: "images/WhatsApp Image 2026-11-29 at 20.19.50.jpeg",
    imagePosition: "center 18%",
    description:
      "Deniz ve doğanın şekillendirdiği ham ahşap gövdelerin, her biri farklı mimik ve karaktere sahip el yapımı başlar ve dantel detaylarla buluştuğu figüratif asamblaj çalışması.",
    viewNote:
      "Her bir figürün bakış yönüne ve yüz ifadesine dikkat edin; sanki aralarında sessiz ama canlı bir sohbet sürüyor."
  }
];

// =========================================================================
// 2. Sanatı Sevdirme Yazıları (Tek başlık altında herkes için okumalar)
// =========================================================================
const ARTICLES = [
  {
    id: "a1",
    readTime: "4 dk okuma",
    title: "Bir Tabloya Nasıl Bakılır? 5 Basit Gözlem Oyunu",
    excerpt:
      "Bir sergide ya da kitapta resme bakarken merakı canlı tutan, soruya ve hayal gücüne dayalı eğlenceli yöntemler.",
    lead:
      "Bir resim çoğu zaman anlatılacak bir hikayenin başlangıcıdır. Uzun sanat tarihi bilgileri yerine birlikte soru sormak çok daha kalıcı bir bağ kurar.",
    paragraphs: [
      "Bir tabloya bakarken ilk soru 'Bu ne resmi?' olmak zorunda değildir. Bunun yerine 'Bu resmin içine adım atabilseydin ilk hangi sesi duyardın?' veya 'Burada hava sence sıcak mı soğuk mu?' gibi duyulara seslenen sorular esere kendi dünyamızdan girmemizi sağlar.",
      "Renk avı oyunu da her yaşta çok sevilir: Eserde en çok saklanan rengi bulmak ya da yalnızca tek bir rengi seçip o rengin tablodaki yolculuğunu gözle takip etmek dikkatli bakma alışkanlığını geliştirir.",
      "En önemlisi, verilen yanıtları 'doğru' ya da 'yanlış' diye ayırmamaktır. Sanatı sevmenin ilk adımı, kendi gördüğüne ve hissettiğine güvenmektir."
    ],
    activity:
      "Bu sitedeki herhangi bir eseri açın ve kendinize ya da yanınızdakine sorun: 'Bu resme sen bir isim verseydin ne koyardın ve çerçevenin dışında sence neler oluyor?'"
  },
  {
    id: "a2",
    readTime: "4 dk okuma",
    title: "“Güzel Çizemedim” Demeden Önce: Özgür Fırçanın Gücü",
    excerpt:
      "Resim yaparken ortaya çıkan mükemmeliyetçilik kaygısını azaltmak ve üretmenin neşesini korumak üzerine notlar.",
    lead:
      "Çizdiğimiz bir ağacın ya da figürün 'gerçeğine benzemediğini' düşündüğümüzde resim yapmaktan kolayca uzaklaşabiliriz. Oysa sanat, fotoğraf makinesi gibi kopyalamak değildir.",
    paragraphs: [
      "Büyük ressamların bile gökyüzünü bazen sarı, ağaçları mor ya da bir yüzü geometrik şekillerle çizdiğini görmek insanı büyük ölçüde rahatlatır. Resim, gördüğümüz kadar hissettiğimizi de anlatma alanıdır.",
      "Bir çalışma sonunda 'Kusursuz olmuş' arayışı yerine 'Buradaki kalın fırça izleri çok hareketli görünüyor' veya 'İki rengi karıştırıp yeni bir ton bulmuşsun' gibi sürece odaklanmak merakı büyütür.",
      "Farklı malzemeler denemek — örneğin sünger, yaprak baskısı, suluboya veya kalın pastel — tek bir doğru çizgi arayışını kırarak oyun duygusunu geri getirir."
    ],
    activity:
      "Tek bir kağıda hiç silgi kullanmadan, sadece 3 renk seçerek 'bugünün havasını' çizmeyi deneyin; kural yok, silgi yok."
  },
  {
    id: "a3",
    readTime: "5 dk okuma",
    title: "Bir Eskiz Defteri Taşımak Dünyaya Bakışınızı Nasıl Değiştirir?",
    excerpt:
      "Mükemmel çizimler yapmak için değil; düşünmek, gözlemlemek ve kendi görsel günlüğünü oluşturmak için eskiz defteri tutmak.",
    lead:
      "Bir eskiz defteri sergilenmek için değil, hata yapmak ve denemek için vardır. Çantanızda küçük bir defter taşımak, her gün geçtiğiniz sokaklara bambaşka gözlerle bakmanızı sağlar.",
    paragraphs: [
      "Ekranlardan hızla akan görüntüler arasında bir kahve fincanının gölgesini, otobüste uyuklayan bir yolcunun duruşunu ya da bir bulutun biçimini iki dakikada çizmek, dikkati yeniden şimdiki ana getirir.",
      "Eskiz defterinde sayfaların yarım kalması, renk denemelerinin taşması veya yanına bir şarkı sözü not düşülmesi doğaldır. Zamanla bu sayfalar sizin kişisel görsel hafızanıza dönüşür.",
      "Başlamak için pahalı malzemelere ihtiyacınız yok; sıradan bir tükenmez kalem ya da yumuşak uçlu bir kurşun kalem, gözle el arasındaki bağı güçlendirmek için fazlasıyla yeterlidir."
    ],
    activity:
      "Bu hafta 5 gün boyunca her gün yalnızca 3 dakika ayırıp önünüzdeki tek bir objeyi kağıda bakmadan, sadece objeye bakarak çizmeyi deneyin (kör kontur çizimi)."
  },
  {
    id: "a4",
    readTime: "5 dk okuma",
    title: "Çağdaş Sanatı Anlamak Zorunda mıyız? Hissetmekle Başlamak",
    excerpt:
      "Sergi salonlarında 'Burada ne anlatılmak istenmiş?' baskısını bırakıp bir eserle samimi bir diyalog kurmanın yolları.",
    lead:
      "Bir sergiye girdiğinizde duvar metinlerindeki karmaşık terimler bazen sanatı uzak ve erişilmez gösterebilir. Oysa bir eserle kurulan ilk bağ akademik bilgiyle değil, merakla başlar.",
    paragraphs: [
      "Bir resmin ya da heykelin karşısında durduğunuzda kendinize şu üç basit soruyu sorabilirsiniz: 'İlk dikkatimi ne çekti?', 'Bu bende hangi duyguyu uyandırdı?' ve 'Sanatçı neden bu malzemeyi seçmiş olabilir?'",
      "Her eseri beğenmek zorunda değilsiniz; hatta bir eserin sizde rahatsızlık ya da şaşkınlık uyandırması da güçlü bir iletişimdir. Önemli olan esere birkaç saniyeden fazla zaman tanımaktır.",
      "Sevdiklerinizle bir sergiyi gezip aynı eserde kimlerin bambaşka şeyler gördüğünü konuşmak, sanatın neden çok sesli ve canlı bir alan olduğunu hemen gösterir."
    ],
    activity:
      "Bir sonraki sergi ziyaretinizde tüm salonu hızlıca gezmek yerine gözünüze çarpan tek bir eserin önünde 2 dakika durun ve aklınızdan geçen 3 kelimeyi not alın."
  },
  {
    id: "a5",
    readTime: "5 dk okuma",
    title: "“Benim Yeteneğim Yok” Ön Yargısını Kırmak",
    excerpt:
      "Zamanla rafa kaldırılan üretme cesaretini yeniden kazanmak ve sanatla amatör bir neşeyle buluşmak üzerine.",
    lead:
      "Atölye buluşmalarında en sık duyduğum cümle şudur: 'Ben çöp adam bile çizemem.' Oysa kimse yemek yapmaya ya da yürüyüşe çıkmaya 'profesyonel olma' şartıyla başlamaz.",
    paragraphs: [
      "Günlük yaşamda çoğu eylemimiz verimlilik, sonuç ve performans ölçütlerine bağlıdır. Sanatın iyileştirici tarafı tam da burada başlar: Bir kağıda renk sürerken bir hedefe yetişmek zorunda değilsiniz.",
      "Yetenek dediğimiz şey çoğu zaman doğuştan gelen gizemli bir ayrıcalık değil; görmeye zaman ayırmak, denemek ve kusurlu çizgilere izin vermektir. İlk denemelerin acemi görünmesi sürecin en samimi parçasıdır.",
      "Kendi elinizle küçük bir suluboya lekesi ya da karakalem etüt yaptığınızda, müzelerdeki eserlere bakışınız da derinleşir; bir fırça darbesinin ardındaki emeği çok daha yakından hissedersiniz."
    ],
    activity:
      "Bir akşam telefonunuzu kenara bırakıp elinize tek bir kalem ve kağıt alın; mükemmel bir şey yapmaya çalışmadan sadece farklı çizgi yoğunluklarıyla gölgeler oluşturun."
  },
  {
    id: "a6",
    readTime: "4 dk okuma",
    title: "Günde 15 Dakika Sanat: Merakı Canlı Tutmak",
    excerpt:
      "Günlük hayatın temposunda sergiler, sanat kitapları ve küçük gözlem ritüelleriyle dünyaya bakışı zenginleştirmek.",
    lead:
      "Sanatla bağ kurmak için saatler süren kurslara ya da büyük planlara gerek yoktur. Gündelik akışın içine yerleştirilen küçük duraklar zihnin nefes almasını sağlar.",
    paragraphs: [
      "Sabah dinlenirken çevrimiçi bir müze arşivinden tek bir tabloyu 3 dakika incelemek, yürüyüş sırasında eski bir binanın taş işçiliğine dikkat etmek ya da haftada bir kısa bir sanat yazısı okumak görme kasını canlı tutar.",
      "Ücretsiz kültür merkezi sergilerini ve açık atölye günlerini takip etmek, sanatçılarla doğrudan sohbet etme fırsatı sunar. Bir eserin hikayesini üreten kişiden dinlemek, sanatı hayatın doğal bir parçasına dönüştürür.",
      "Sanat, dünyadan kaçmak için değil; yaşadığımız dünyayı daha derin, daha sabırlı ve daha incelikli görebilmek için eşlik eden bir dosttur."
    ],
    activity:
      "Bu hafta sonu yaşadığınız şehirdeki ücretsiz bir sergiye veya kültür merkezine yarım saat uğrayın ve en çok etkilendiğiniz eserin adını not defterinize yazın."
  }
];

// DOM referansları
const galleryGrid = document.getElementById("gallery-grid");
const galleryCount = document.getElementById("gallery-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const heroShowcase = document.querySelector(".hero-showcase");

const articlesGrid = document.getElementById("articles-grid");

const themePicker = document.getElementById("theme-picker");
const themeMenuBtn = document.getElementById("theme-menu-btn");
const themeLabel = document.getElementById("theme-label");
const themeSwatchDot = document.getElementById("theme-swatch-dot");
const themeOptions = document.querySelectorAll(".theme-option");
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");
const yearEl = document.getElementById("year");

// Eser Lightbox elemanları
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCategory = document.getElementById("lightbox-category");
const lightboxSeries = document.getElementById("lightbox-series");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxNote = document.getElementById("lightbox-note");
const lightboxYear = document.getElementById("lightbox-year");
const lightboxMedium = document.getElementById("lightbox-medium");
const lightboxDimensions = document.getElementById("lightbox-dimensions");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxInquire = document.getElementById("lightbox-inquire");

// Yazı Modalı elemanları
const articleModal = document.getElementById("article-modal");
const articleModalClose = document.getElementById("article-modal-close");
const articleModalReadtime = document.getElementById("article-modal-readtime");
const articleModalTitle = document.getElementById("article-modal-title");
const articleModalLead = document.getElementById("article-modal-lead");
const articleModalBody = document.getElementById("article-modal-body");
const articleModalActivity = document.getElementById("article-modal-activity");

// İletişim formu elemanları
const contactForm = document.getElementById("contact-form");
const subjectInput = document.getElementById("subject");
const formFeedback = document.getElementById("form-feedback");

let currentFilter = "all";
let visibleArtworks = [...ARTWORKS];
let activeLightboxIndex = 0;

// Yıl güncelleme
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Tema seçici yönetimi
const THEMES = {
  ege: { name: "Ege Atölyesi", dot: "#496556" },
  muze: { name: "Müze Beyazı", dot: "#111111" },
  gece: { name: "Gece Sergisi", dot: "#c9a46c" },
  eskiz: { name: "Eskiz Defteri", dot: "#8b3a3a" },
  toprak: { name: "Toprak & Kil", dot: "#9f563e" },
  neseli: { name: "Neşeli Atölye", dot: "#2b59c3" }
};

function closeThemeMenu() {
  if (!themePicker || !themeMenuBtn) return;
  themePicker.classList.remove("open");
  themeMenuBtn.setAttribute("aria-expanded", "false");
}

function applyTheme(themeKey) {
  const validKey = THEMES[themeKey] ? themeKey : "toprak";
  document.body.dataset.theme = validKey;

  if (themeLabel) {
    themeLabel.textContent = THEMES[validKey].name;
  }
  if (themeSwatchDot) {
    themeSwatchDot.style.backgroundColor = THEMES[validKey].dot;
  }

  themeOptions.forEach((opt) => {
    const isActive = opt.dataset.theme === validKey;
    opt.classList.toggle("active", isActive);
    opt.setAttribute("aria-checked", String(isActive));
  });
}

applyTheme(localStorage.getItem("gallery-theme-v2") || "toprak");

if (themeMenuBtn && themePicker) {
  themeMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = themePicker.classList.toggle("open");
    themeMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  themeOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      const selected = opt.dataset.theme || "toprak";
      localStorage.setItem("gallery-theme-v2", selected);
      applyTheme(selected);
      closeThemeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!themePicker.contains(event.target)) {
      closeThemeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && themePicker.classList.contains("open")) {
      closeThemeMenu();
      themeMenuBtn.focus();
    }
  });
}

// Mobil menü
if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// =========================================================================
// Galeri Oluşturma ve Filtreleme
// =========================================================================
function renderGallery(filter) {
  currentFilter = filter;
  visibleArtworks =
    filter === "all"
      ? [...ARTWORKS]
      : ARTWORKS.filter((item) => item.category === filter);

  if (galleryCount) {
    galleryCount.textContent = `${visibleArtworks.length} eser sergileniyor`;
  }

  if (!galleryGrid) return;
  galleryGrid.innerHTML = "";

  visibleArtworks.forEach((artwork, index) => {
    const card = document.createElement("article");
    card.className = "artwork-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${artwork.title} eserini incele`);

    card.innerHTML = `
      <div class="artwork-thumb">
        <div class="artwork-image-wrap">
          <img src="${artwork.image}" alt="${artwork.title} — ${artwork.medium}" style="object-position: ${artwork.imagePosition || "center center"};" loading="lazy" />
          <div class="artwork-overlay">
            <span>Detaylı İncele</span>
          </div>
        </div>
      </div>
      <div class="artwork-body">
        <div class="artwork-top">
          <h3 class="artwork-title">${artwork.title}</h3>
          <span class="artwork-year">${artwork.year}</span>
        </div>
        <p class="artwork-medium">${artwork.medium}</p>
        <div class="artwork-footer">
          <span>${artwork.dimensions}</span>
          <span class="series-pill">${artwork.series}</span>
        </div>
      </div>
    `;

    const openHandler = () => openLightbox(index);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openHandler();
      }
    });

    galleryGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderGallery(btn.dataset.filter || "all");
  });
});

// =========================================================================
// Yazılar Oluşturma ve Okuma Modalı
// =========================================================================
function renderArticles() {
  if (!articlesGrid) return;
  articlesGrid.innerHTML = "";

  ARTICLES.forEach((article, index) => {
    const card = document.createElement("article");
    card.className = "article-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Yazıyı oku: ${article.title}`);
    const num = String(index + 1).padStart(2, "0");

    card.innerHTML = `
      <div class="article-meta">
        <span class="eyebrow">Yazı ${num}</span>
        <span class="article-readtime">${article.readTime}</span>
      </div>
      <h3>${article.title}</h3>
      <p>${article.excerpt}</p>
      <div class="article-card-footer">
        <span>Yazıyı Oku</span>
        <span aria-hidden="true">→</span>
      </div>
    `;

    const openHandler = () => openArticleModal(article);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openHandler();
      }
    });

    articlesGrid.appendChild(card);
  });
}

function openArticleModal(article) {
  if (!articleModal || !article) return;
  articleModalReadtime.textContent = article.readTime;
  articleModalTitle.textContent = article.title;
  articleModalLead.textContent = article.lead;
  articleModalActivity.textContent = article.activity;

  articleModalBody.innerHTML = "";
  article.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    articleModalBody.appendChild(p);
  });

  articleModal.classList.add("open");
  articleModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  articleModalClose?.focus();
}

function closeArticleModal() {
  if (!articleModal) return;
  articleModal.classList.remove("open");
  articleModal.setAttribute("aria-hidden", "true");
  if (!lightbox?.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

articleModalClose?.addEventListener("click", closeArticleModal);
articleModal?.querySelectorAll("[data-close-article]").forEach((el) => {
  el.addEventListener("click", closeArticleModal);
});

// =========================================================================
// Eser Lightbox Fonksiyonları
// =========================================================================
function updateLightboxContent() {
  const item = visibleArtworks[activeLightboxIndex];
  if (!item) return;

  lightboxImg.src = item.image;
  lightboxImg.alt = `${item.title} — ${item.medium}`;
  lightboxCategory.textContent = item.categoryLabel;
  lightboxSeries.textContent = item.series;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.description;
  lightboxNote.textContent = item.viewNote;
  lightboxYear.textContent = item.year;
  lightboxMedium.textContent = item.medium;
  lightboxDimensions.textContent = item.dimensions;
}

function openLightbox(index) {
  if (!lightbox || visibleArtworks.length === 0) return;
  activeLightboxIndex = index;
  updateLightboxContent();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if (!articleModal?.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

function stepLightbox(delta) {
  if (visibleArtworks.length === 0) return;
  activeLightboxIndex =
    (activeLightboxIndex + delta + visibleArtworks.length) %
    visibleArtworks.length;
  updateLightboxContent();
}

lightboxClose?.addEventListener("click", closeLightbox);
lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
lightboxNext?.addEventListener("click", () => stepLightbox(1));

lightbox?.querySelectorAll("[data-close-lightbox]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (event) => {
  if (articleModal?.classList.contains("open")) {
    if (event.key === "Escape") closeArticleModal();
    return;
  }

  if (!lightbox?.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

// Lightbox'tan eser hakkında sohbet/soru için iletişim formuna yönlendirme
lightboxInquire?.addEventListener("click", () => {
  const item = visibleArtworks[activeLightboxIndex];
  closeLightbox();
  if (subjectInput && item) {
    subjectInput.value = `Eser Hakkında Soru / Yorum: "${item.title}" (${item.year})`;
  }
  document.getElementById("iletisim")?.scrollIntoView({ behavior: "smooth" });
  setTimeout(() => subjectInput?.focus(), 450);
});

// =========================================================================
// Hero Öne Çıkan Eserler Slayt Gösterisi
// =========================================================================
const heroSlideStage = document.getElementById("hero-slide-stage");
const heroPrevBtn = document.getElementById("hero-prev");
const heroNextBtn = document.getElementById("hero-next");
const heroSlideTag = document.getElementById("hero-slide-tag");
const heroSlideTitle = document.getElementById("hero-slide-title");
const heroSlideMeta = document.getElementById("hero-slide-meta");
const heroSlideDots = document.getElementById("hero-slide-dots");
const heroOpenLightboxBtn = document.getElementById("hero-open-lightbox");
const heroAutoplayToggle = document.getElementById("hero-autoplay-toggle");

if (heroShowcase && heroSlideStage && ARTWORKS.length > 0) {
  let heroIndex = 0;
  let heroTimer = null;
  let isUserPaused = false;
  let isHovered = false;
  const SLIDE_INTERVAL_MS = 7000;

  // Tüm eser görsellerini katmanlı crossfade olarak oluştur
  heroSlideStage.innerHTML = "";
  const slideImages = ARTWORKS.map((art, i) => {
    const img = document.createElement("img");
    img.src = art.image;
    img.alt = `${art.title} — ${art.medium}`;
    img.className = i === 0 ? "hero-slide-img active" : "hero-slide-img";
    img.style.objectPosition = art.imagePosition || "center center";
    heroSlideStage.appendChild(img);
    return img;
  });

  // Nokta göstergelerini oluştur
  const dotButtons = [];
  if (heroSlideDots) {
    heroSlideDots.innerHTML = "";
    ARTWORKS.forEach((art, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = i === 0 ? "hero-dot active" : "hero-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", String(i === 0));
      dot.setAttribute("aria-label", `${i + 1}. eser: ${art.title}`);
      dot.addEventListener("click", () => {
        showHeroSlide(i);
        restartHeroAutoplay();
      });
      heroSlideDots.appendChild(dot);
      dotButtons.push(dot);
    });
  }

  function showHeroSlide(index) {
    heroIndex = (index + ARTWORKS.length) % ARTWORKS.length;
    const current = ARTWORKS[heroIndex];

    slideImages.forEach((img, i) => {
      img.classList.toggle("active", i === heroIndex);
    });

    dotButtons.forEach((dot, i) => {
      const active = i === heroIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    const numStr = String(heroIndex + 1).padStart(2, "0");
    const totalStr = String(ARTWORKS.length).padStart(2, "0");
    if (heroSlideTag) heroSlideTag.textContent = `Öne Çıkan Eser · ${numStr} / ${totalStr}`;
    if (heroSlideTitle) heroSlideTitle.textContent = current.title;
    if (heroSlideMeta) heroSlideMeta.textContent = `${current.categoryLabel} · ${current.dimensions} · ${current.year}`;
    heroSlideStage.setAttribute("aria-label", `Eseri büyüt: ${current.title}`);
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    if (isUserPaused || isHovered) return;
    heroTimer = setInterval(() => {
      if (lightbox?.classList.contains("open") || articleModal?.classList.contains("open")) {
        return;
      }
      showHeroSlide(heroIndex + 1);
    }, SLIDE_INTERVAL_MS);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function restartHeroAutoplay() {
    stopHeroAutoplay();
    startHeroAutoplay();
  }

  function openActiveHeroInLightbox() {
    const activeArt = ARTWORKS[heroIndex];
    if (!activeArt) return;
    if (currentFilter !== "all") {
      document.querySelector('.filter-btn[data-filter="all"]')?.click();
    }
    const idx = visibleArtworks.findIndex((a) => a.id === activeArt.id);
    openLightbox(idx >= 0 ? idx : 0);
  }

  heroPrevBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    showHeroSlide(heroIndex - 1);
    restartHeroAutoplay();
  });

  heroNextBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    showHeroSlide(heroIndex + 1);
    restartHeroAutoplay();
  });

  heroSlideStage.addEventListener("click", openActiveHeroInLightbox);
  heroSlideStage.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openActiveHeroInLightbox();
    }
  });
  heroOpenLightboxBtn?.addEventListener("click", openActiveHeroInLightbox);

  heroAutoplayToggle?.addEventListener("click", () => {
    isUserPaused = !isUserPaused;
    heroAutoplayToggle.textContent = isUserPaused ? "▶" : "❚❚";
    heroAutoplayToggle.setAttribute(
      "aria-label",
      isUserPaused ? "Slayt gösterisini oynat" : "Slayt gösterisini duraklat"
    );
    if (isUserPaused) {
      stopHeroAutoplay();
    } else {
      startHeroAutoplay();
    }
  });

  heroShowcase.addEventListener("mouseenter", () => {
    isHovered = true;
    stopHeroAutoplay();
  });

  heroShowcase.addEventListener("mouseleave", () => {
    isHovered = false;
    startHeroAutoplay();
  });

  // Mobil parmakla kaydırma (swipe) desteği
  let heroTouchStartX = 0;
  heroSlideStage.addEventListener(
    "touchstart",
    (event) => {
      heroTouchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  heroSlideStage.addEventListener(
    "touchend",
    (event) => {
      const diff = event.changedTouches[0].clientX - heroTouchStartX;
      if (Math.abs(diff) > 40) {
        showHeroSlide(diff < 0 ? heroIndex + 1 : heroIndex - 1);
        restartHeroAutoplay();
      }
    },
    { passive: true }
  );

  showHeroSlide(0);
  startHeroAutoplay();
}

// Lightbox mobil parmakla kaydırma (swipe) desteği
const lightboxMedia = document.querySelector(".lightbox-media");
if (lightboxMedia) {
  let lbTouchStartX = 0;
  lightboxMedia.addEventListener(
    "touchstart",
    (event) => {
      lbTouchStartX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightboxMedia.addEventListener(
    "touchend",
    (event) => {
      const diff = event.changedTouches[0].clientX - lbTouchStartX;
      if (Math.abs(diff) > 40) {
        stepLightbox(diff < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );
}

// İletişim formu gönderimi (örnek ön yüz doğrulaması)
if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const message = document.getElementById("message")?.value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = "Lütfen ad, e-posta ve mesaj alanlarını doldurun.";
      return;
    }

    formFeedback.textContent = `Teşekkürler ${name}, mesajınız iletildi (örnek gösterim).`;
    contactForm.reset();
  });
}

// Kaydırma ile yumuşak görünüm animasyonu
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// =========================================================================
// Sergiler Alt Sayfası Filtresi (sergiler.html)
// =========================================================================
const exFilterButtons = document.querySelectorAll(".ex-filter-btn");
const exhibitionItems = document.querySelectorAll("#exhibition-list .exhibition-item");
const exhibitionsCount = document.getElementById("exhibitions-count");

if (exFilterButtons.length > 0 && exhibitionItems.length > 0) {
  exFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.exFilter || "all";

      exFilterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      let visibleCount = 0;
      exhibitionItems.forEach((item) => {
        const matches = selected === "all" || item.dataset.exType === selected;
        item.classList.toggle("hidden", !matches);
        if (matches) visibleCount += 1;
      });

      if (exhibitionsCount) {
        exhibitionsCount.textContent = `${visibleCount} etkinlik listeleniyor`;
      }
    });
  });
}

// Başlangıç içeriklerini çiz
renderGallery("all");
renderArticles();
