import type { NavItem, PracticeArea, TeamMember, BlogPost, Testimonial, StatItem } from "./types";

export const SITE_CONFIG = {
  name: "Adalet Hukuk Bürosu",
  shortName: "Adalet Hukuk",
  tagline: "Hukukun üstünlüğüne inanıyor, haklarınızı koruyoruz.",
  description:
    "Adalet Hukuk Bürosu, 25 yılı aşkın deneyimiyle İstanbul'da kurumsal hukuk, ceza hukuku, aile hukuku, iş hukuku ve gayrimenkul hukuku alanlarında uzman avukat kadrosuyla hizmet vermektedir.",
  foundedYear: 1998,
  phone: "+90 (212) 555 44 33",
  phoneRaw: "+902125554433",
  email: "info@adalethukuk.av.tr",
  address: "Bağdat Caddesi No: 145/8, Kadıköy, 34710 İstanbul",
  googleMapsUrl: "https://maps.google.com",
  social: {
    linkedin: "#",
    twitter: "#",
  },
  workingHours: {
    weekdays: "09:00 – 18:30",
    saturday: "10:00 – 14:00",
    sunday: "Kapalı",
  },
  seo: {
    title: "Adalet Hukuk Bürosu | İstanbul Avukatlık & Hukuk Danışmanlığı",
    description:
      "Adalet Hukuk Bürosu, 1998'den beri İstanbul'da ceza hukuku, aile hukuku, iş hukuku, gayrimenkul hukuku ve kurumsal danışmanlık alanlarında uzman avukat kadrosuyla hizmetinizde.",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  {
    label: "Uzmanlık Alanları",
    href: "/uzmanlik-alanlari",
  },
  { label: "Avukatlar", href: "/avukatlar" },
  { label: "Blog", href: "/blog" },
  { label: "İletişim", href: "/iletisim" },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "ceza-hukuku",
    icon: "⚖️",
    title: "Ceza Hukuku",
    description:
      "Soruşturma ve kovuşturma aşamalarında etkin savunma. Ağır ceza, uzlaştırma, infaz hukuku ve AİHM başvuruları.",
    longDescription:
      "Ceza hukuku alanında 25 yılı aşkın deneyimimizle, soruşturma aşamasından başlayarak kovuşturma, istinaf ve Yargıtay süreçlerinde müvekkillerimizin yanındayız. Uzlaştırma müessesesi, adli kontrol, tutuklama itirazları, infaz hukuku ve AİHM bireysel başvuru süreçlerinde kapsamlı hukuki destek sunuyoruz.",
    slug: "ceza-hukuku",
  },
  {
    id: "aile-hukuku",
    icon: "🏛️",
    title: "Aile Hukuku",
    description:
      "Anlaşmalı ve çekişmeli boşanma, nafaka, velayet, mal paylaşımı ve aile içi şiddet davalarında profesyonel temsil.",
    longDescription:
      "Aile hukuku, hassas ve kişiye özel yaklaşım gerektiren bir alandır. Anlaşmalı ve çekişmeli boşanma davaları, nafaka talepleri, velayet düzenlemeleri, mal rejimi tasfiyesi ve aile içi şiddet konularında uzman ekibimizle müvekkillerimize hem hukuki hem de insani destek sağlıyoruz.",
    slug: "aile-hukuku",
  },
  {
    id: "is-hukuku",
    icon: "📋",
    title: "İş ve Sosyal Güvenlik Hukuku",
    description:
      "İşçi-işveren uyuşmazlıkları, kıdem/ihbar tazminatı, mobbing, iş kazası ve SGK uyuşmazlıklarında danışmanlık ve dava takibi.",
    longDescription:
      "İş hukuku, hem işçi hem işveren tarafı için stratejik öneme sahiptir. Kıdem ve ihbar tazminatı davaları, mobbing tazminatları, işe iade davaları, fazla mesai alacakları, iş kazası tazminatları ve SGK uyuşmazlıklarında kapsamlı hukuk hizmeti sunuyoruz. Ayrıca şirketlere iş hukuku danışmanlığı sağlıyoruz.",
    slug: "is-hukuku",
  },
  {
    id: "gayrimenkul-hukuku",
    icon: "🏢",
    title: "Gayrimenkul Hukuku",
    description:
      "Tapu iptal-tescil, ortaklığın giderilmesi, kira davaları, imar hukuku ve gayrimenkul yatırım danışmanlığı.",
    longDescription:
      "Gayrimenkul hukuku, İstanbul gibi dinamik bir şehirde özel uzmanlık gerektirir. Tapu iptal ve tescil davaları, ortaklığın giderilmesi (izale-i şuyu), kira tespit ve tahliye davaları, imar hukuku uyuşmazlıkları ve gayrimenkul yatırımlarında hukuki danışmanlık alanlarında 25 yıllık tecrübemizle hizmetinizdeyiz.",
    slug: "gayrimenkul-hukuku",
  },
  {
    id: "ticaret-hukuku",
    icon: "📊",
    title: "Ticaret & Şirketler Hukuku",
    description:
      "Şirket kuruluşu, birleşme-devralma, sözleşme hukuku, rekabet hukuku ve ticari uyuşmazlık çözümü.",
    longDescription:
      "Ticaret hukuku ekibimiz, şirketlerin kuruluşundan günlük operasyonlarına kadar her aşamada hukuki danışmanlık sağlar. Şirket birleşme ve devralmaları, sözleşme hukuku, rekabet hukuku, fikri mülkiyet ve ticari uyuşmazlıkların alternatif çözüm yolları (arabuluculuk ve tahkim) konularında uzmanız.",
    slug: "ticaret-hukuku",
  },
  {
    id: "idare-hukuku",
    icon: "🏗️",
    title: "İdare & Vergi Hukuku",
    description:
      "İdari işlemin iptali, tam yargı davaları, ihale hukuku, vergi uyuşmazlıkları ve kamulaştırma davaları.",
    longDescription:
      "İdare hukuku alanında, idari işlemlerin iptali ve tam yargı davaları başta olmak üzere, ihale hukuku, vergi uyuşmazlıkları, kamulaştırma bedel tespit ve tescil davaları, imar planı iptal davaları ve disiplin hukuku konularında kapsamlı hukuki hizmet sunuyoruz.",
    slug: "idare-hukuku",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ahmet-yilmaz",
    name: "Av. Ahmet Yılmaz",
    title: "Kurucu Ortak",
    specialty: "Ceza Hukuku & İdare Hukuku",
    bio: "İstanbul Üniversitesi Hukuk Fakültesi mezunu. 28 yıllık mesleki deneyime sahip. Özellikle ağır ceza davaları ve idari yargı alanında uzmanlaşmıştır. Türkiye Barolar Birliği ve İstanbul Barosu üyesi.",
    image: "/images/team/ahmet-yilmaz.jpg",
    education: ["İstanbul Üniversitesi Hukuk Fakültesi (Lisans)", "Marmara Üniversitesi Kamu Hukuku (Yüksek Lisans)"],
    barMemberships: ["İstanbul Barosu", "Türkiye Barolar Birliği", "Ceza Hukukçuları Derneği"],
    email: "a.yilmaz@adalethukuk.av.tr",
  },
  {
    id: "ayse-demir",
    name: "Av. Ayşe Demir",
    title: "Ortak Avukat",
    specialty: "Aile Hukuku & İş Hukuku",
    bio: "Ankara Üniversitesi Hukuk Fakültesi mezunu. 18 yıllık mesleki deneyim. Aile hukuku ve iş hukuku alanlarında uzmanlaşmış olup, özellikle karmaşık boşanma davaları ve iş davalarında geniş deneyime sahiptir. Arabuluculuk sertifikasına sahiptir.",
    image: "/images/team/ayse-demir.jpg",
    education: ["Ankara Üniversitesi Hukuk Fakültesi (Lisans)", "İstanbul Bilgi Üniversitesi İnsan Hakları Hukuku (Yüksek Lisans)"],
    barMemberships: ["İstanbul Barosu", "Türkiye Barolar Birliği", "Kadın Hakları Çalışma Grubu"],
    email: "a.demir@adalethukuk.av.tr",
  },
  {
    id: "mehmet-kaya",
    name: "Av. Mehmet Kaya",
    title: "Kıdemli Avukat",
    specialty: "Ticaret & Gayrimenkul Hukuku",
    bio: "Galatasaray Üniversitesi Hukuk Fakültesi mezunu. 15 yıllık mesleki deneyim. Şirket birleşme-devralmaları, ticari sözleşmeler ve gayrimenkul yatırım danışmanlığı alanlarında uzmanlaşmıştır.",
    image: "/images/team/mehmet-kaya.jpg",
    education: ["Galatasaray Üniversitesi Hukuk Fakültesi (Lisans)", "London School of Economics Ticaret Hukuku (LL.M.)"],
    barMemberships: ["İstanbul Barosu", "Türkiye Barolar Birliği", "ICC Türkiye"],
    email: "m.kaya@adalethukuk.av.tr",
  },
  {
    id: "zeynep-ozturk",
    name: "Av. Zeynep Öztürk",
    title: "Avukat",
    specialty: "İş Hukuku & SGK Uyuşmazlıkları",
    bio: "İstanbul Bilgi Üniversitesi Hukuk Fakültesi mezunu. 10 yıllık mesleki deneyim. İş hukuku, sosyal güvenlik hukuku ve iş kazası tazminat davalarında uzmanlaşmıştır.",
    image: "/images/team/zeynep-ozturk.jpg",
    education: ["İstanbul Bilgi Üniversitesi Hukuk Fakültesi (Lisans)", "Koç Üniversitesi İş ve Sosyal Güvenlik Hukuku (Sertifika)"],
    barMemberships: ["İstanbul Barosu", "İş Hukuku Komisyonu"],
    email: "z.ozturk@adalethukuk.av.tr",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Anlaşmalı Boşanma ve Çekişmeli Boşanma Arasındaki Farklar",
    slug: "anlasmali-cekismeli-bosanma-farklari",
    excerpt:
      "Anlaşmalı boşanma ve çekişmeli boşanma süreçleri arasındaki temel farklar, hangi durumlarda hangi yolun tercih edilmesi gerektiği ve dikkat edilmesi gereken hukuki noktalar.",
    author: "Av. Ayşe Demir",
    category: "Aile Hukuku",
    date: "2026-06-10",
    readTime: "8 dk",
    image: "/images/blog/bosanma.jpg",
  },
  {
    id: "2",
    title: "İşverenler İçin İş Hukuku Rehberi: 2026'da Bilinmesi Gerekenler",
    slug: "isverenler-icin-is-hukuku-rehberi-2026",
    excerpt:
      "2026 yılı itibarıyla işverenlerin uyması gereken yeni yasal düzenlemeler, asgari ücret artışının iş hukukuna etkileri ve iş sözleşmelerinde dikkat edilmesi gereken hususlar.",
    author: "Av. Zeynep Öztürk",
    category: "İş Hukuku",
    date: "2026-06-05",
    readTime: "12 dk",
    image: "/images/blog/is-hukuku.jpg",
  },
  {
    id: "3",
    title: "Tapu İptal ve Tescil Davalarında Güncel Yargıtay Kararları",
    slug: "tapu-iptal-tescil-guncel-yargitay-kararlari",
    excerpt:
      "2025-2026 yıllarında Yargıtay'ın tapu iptal ve tescil davalarında verdiği güncel kararların analizi ve bu kararların uygulamaya etkileri üzerine kapsamlı bir değerlendirme.",
    author: "Av. Mehmet Kaya",
    category: "Gayrimenkul Hukuku",
    date: "2026-05-28",
    readTime: "10 dk",
    image: "/images/blog/tapu.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Canan E.",
    title: "İşletme Sahibi",
    company: "E-Ticaret Şirketi",
    quote:
      "Adalet Hukuk Bürosu'na iş davam için başvurdum. Avukat Zeynep Hanım'ın profesyonel yaklaşımı ve süreci baştan sona şeffaf yönetmesi sayesinde olumlu sonuç aldık. Kendilerine minnettarım.",
    avatar: "/images/testimonials/avatar-1.jpg",
  },
  {
    id: "2",
    name: "Murat T.",
    title: "Şirket Ortağı",
    company: "Teknoloji Firması",
    quote:
      "Şirketimizin kuruluşundan bu yana tüm hukuki süreçlerimizi Adalet Hukuk'a emanet ediyoruz. Ticaret hukuku ve sözleşme danışmanlığındaki uzmanlıkları işimizi büyütmemize yardımcı oldu.",
    avatar: "/images/testimonials/avatar-2.jpg",
  },
  {
    id: "3",
    name: "Elif A.",
    title: "Öğretmen",
    company: "Milli Eğitim Bakanlığı",
    quote:
      "Boşanma sürecimde Avukat Ayşe Hanım'ın desteği sayesinde süreci en az hasarla atlattık. Çocuğumun velayeti konusunda gösterdiği hassasiyet için ayrıca teşekkür ederim.",
    avatar: "/images/testimonials/avatar-3.jpg",
  },
];

export const STATS: StatItem[] = [
  { value: "25+", label: "Yıllık Deneyim", icon: "📅" },
  { value: "3.500+", label: "Tamamlanan Dava", icon: "✅" },
  { value: "12", label: "Uzman Avukat", icon: "👨‍⚖️" },
  { value: "%98", label: "Müvekkil Memnuniyeti", icon: "⭐" },
];

export const ABOUT_CONTENT = {
  mission:
    "Hukukun üstünlüğü ilkesine bağlı kalarak, müvekkillerimize en yüksek kalitede hukuki hizmet sunmak; hak ve menfaatlerini etkin, hızlı ve şeffaf bir şekilde korumak.",
  vision:
    "Türkiye'nin önde gelen bağımsız hukuk büroları arasında yer alarak, ulusal ve uluslararası alanda güvenilir, yenilikçi ve etik değerlere bağlı bir hukuk kurumu olmak.",
  story:
    "Adalet Hukuk Bürosu, 1998 yılında Av. Ahmet Yılmaz tarafından İstanbul Kadıköy'de kuruldu. Kuruluşundan bu yana, bireysel ve kurumsal müvekkillerine ceza hukuku, aile hukuku, iş hukuku, gayrimenkul hukuku, ticaret hukuku ve idare hukuku başta olmak üzere geniş bir yelpazede hukuki hizmet sunmaktadır.\n\n25 yılı aşkın süredir, her geçen yıl büyüyen uzman kadromuz ve gelişen altyapımızla, müvekkillerimizin haklarını en üst düzeyde korumaya devam ediyoruz. Büromuz, özellikle karmaşık ve yüksek riskli davalarda gösterdiği başarılı performansla tanınmaktadır.",
  values: [
    {
      title: "Bağımsızlık",
      description: "Müvekkillerimize hiçbir dış etkiden bağımsız, objektif hukuki danışmanlık sunarız.",
    },
    {
      title: "Gizlilik",
      description: "Müvekkil bilgilerinin gizliliği, mesleğimizin en temel etik ilkesidir.",
    },
    {
      title: "Uzmanlık",
      description: "Her alanda uzmanlaşmış avukat kadromuzla, derinlemesine hukuki analiz ve strateji üretiriz.",
    },
    {
      title: "Erişilebilirlik",
      description: "Müvekkillerimizin her an ulaşabileceği, şeffaf ve açık iletişim anlayışını benimseriz.",
    },
  ],
};

export const KVKK_CONTENT = {
  title: "Kişisel Verilerin Korunması ve İşlenmesi Aydınlatma Metni",
  lastUpdated: "15 Haziran 2026",
  sections: [
    {
      title: "1. Veri Sorumlusu",
      content:
        "6698 sayılı Kişisel Verilerin Korunması Kanunu ('KVKK') uyarınca, kişisel verileriniz Adalet Hukuk Bürosu ('Büro') tarafından, veri sorumlusu sıfatıyla işlenmektedir.\n\nVeri Sorumlusu: Adalet Hukuk Bürosu\nAdres: Bağdat Caddesi No: 145/8, Kadıköy, 34710 İstanbul\nE-posta: info@adalethukuk.av.tr\nTelefon: +90 (212) 555 44 33",
    },
    {
      title: "2. İşlenen Kişisel Veriler",
      content:
        "Büromuz tarafından işlenebilecek kişisel verileriniz şunlardır:\n\n• Kimlik Bilgileri: Ad, soyad, T.C. kimlik numarası, doğum tarihi\n• İletişim Bilgileri: Telefon numarası, e-posta adresi, ikametgah adresi\n• Hukuki İşlem Bilgileri: Dava dosyası bilgileri, adli sicil kayıtları, hukuki yazışmalar\n• Finansal Bilgiler: Banka hesap bilgileri, ödeme kayıtları\n• Mesleki Bilgiler: Meslek, çalıştığı kurum, eğitim durumu",
    },
    {
      title: "3. Kişisel Verilerin İşlenme Amaçları",
      content:
        "Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:\n\n• Hukuki danışmanlık ve avukatlık hizmetlerinin sunulması\n• Dava ve icra takiplerinin yürütülmesi\n• Sözleşme ve alt sözleşmelerin hazırlanması ve ifası\n• İletişim faaliyetlerinin yürütülmesi\n• Fatura ve muhasebe işlemlerinin gerçekleştirilmesi\n• Yasal yükümlülüklerin yerine getirilmesi\n• Büro güvenliğinin sağlanması",
    },
    {
      title: "4. Kişisel Verilerin Aktarılması",
      content:
        "Kişisel verileriniz, yukarıda belirtilen amaçlar doğrultusunda ve KVKK'nın 8. ve 9. maddelerine uygun olarak şu taraflara aktarılabilir:\n\n• Yargı mercileri, icra daireleri ve diğer resmi kurumlar\n• İşbirliği yapılan diğer avukatlar ve hukuk büroları\n• Bilirkişiler, eksperler ve danışmanlar\n• Bankalar ve finans kuruluşları\n• Yeminli mali müşavir ve muhasebe hizmeti sağlayıcıları",
    },
    {
      title: "5. Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi",
      content:
        "Kişisel verileriniz, yazılı, sözlü veya elektronik ortamda; yüz yüze görüşmeler, telefon, e-posta, web sitemiz ve diğer iletişim kanalları aracılığıyla toplanmaktadır.\n\nHukuki sebepleri: KVKK madde 5/1 (açık rıza), 5/2(a) (kanunlarda açıkça öngörülmesi), 5/2(c) (sözleşmenin ifası), 5/2(ç) (hukuki yükümlülüğün yerine getirilmesi), 5/2(e) (bir hakkın tesisi, kullanılması veya korunması).",
    },
    {
      title: "6. Veri Sahibinin KVKK'nın 11. Maddesinde Sayılan Hakları",
      content:
        "Kişisel veri sahipleri olarak, KVKK'nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:\n\n(a) Kişisel verilerinizin işlenip işlenmediğini öğrenme\n(b) Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme\n(c) Kişisel verilerinizin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme\n(ç) Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme\n(d) Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme\n(e) KVKK'nın 7. maddesinde öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme\n(f) (d) ve (e) bentleri uyarınca yapılan işlemlerin, kişisel verilerinizin aktarıldığı üçüncü kişilere bildirilmesini isteme\n(g) İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme\n(ğ) Kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
    },
    {
      title: "7. Başvuru Yöntemi",
      content:
        "Yukarıda sayılan haklarınıza ilişkin taleplerinizi, KVKK'nın 13. maddesi ve Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca, yazılı olarak veya kayıtlı elektronik posta (KEP) adresi, güvenli elektronik imza, mobil imza ya da bize daha önce bildirdiğiniz ve sistemimizde kayıtlı bulunan elektronik posta adresinizi kullanmak suretiyle büromuza iletebilirsiniz.",
    },
  ],
};

export const COOKIE_POLICY_CONTENT = {
  title: "Çerez (Cookie) Politikası",
  lastUpdated: "15 Haziran 2026",
  sections: [
    {
      title: "1. Çerez Nedir?",
      content:
        "Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza (bilgisayar, tablet, telefon) kaydedilen küçük metin dosyalarıdır. Çerezler, web sitesinin düzgün çalışması, kullanıcı deneyiminin iyileştirilmesi ve site sahibine analitik veriler sağlanması amacıyla kullanılır.",
    },
    {
      title: "2. Kullandığımız Çerez Türleri",
      content:
        "Web sitemizde aşağıdaki çerez türleri kullanılmaktadır:\n\n• Zorunlu Çerezler: Web sitesinin düzgün çalışması için gerekli olan çerezlerdir. Bu çerezler olmadan site işlevlerini yerine getiremez.\n\n• Analitik Çerezler: Ziyaretçilerin web sitesini nasıl kullandığını anlamamıza yardımcı olan çerezlerdir. Bu veriler anonimdir.\n\n• İşlevsel Çerezler: Site tercihlerinizi (dil seçimi gibi) hatırlamak için kullanılır.",
    },
    {
      title: "3. Çerezlerin Kullanım Amaçları",
      content:
        "Çerezler şu amaçlarla kullanılmaktadır:\n\n• Web sitesinin temel işlevlerini yerine getirmek\n• Site trafiğini ve kullanıcı davranışlarını analiz etmek\n• Kullanıcı deneyimini kişiselleştirmek ve iyileştirmek\n• Güvenlik önlemlerini uygulamak",
    },
    {
      title: "4. Çerezleri Kontrol Etme",
      content:
        "Tarayıcı ayarlarınızı değiştirerek çerezleri kontrol edebilir, engelleyebilir veya silebilirsiniz. Ancak zorunlu çerezlerin engellenmesi, web sitesinin bazı işlevlerinin düzgün çalışmamasına neden olabilir.\n\nTarayıcı ayarlarınızı nasıl değiştireceğiniz hakkında bilgi için tarayıcınızın yardım sayfasını ziyaret edebilirsiniz.",
    },
    {
      title: "5. Politika Değişiklikleri",
      content:
        "Bu çerez politikası, yasal düzenlemelerdeki değişiklikler veya hizmetlerimizdeki güncellemelere bağlı olarak zaman zaman güncellenebilir. Güncel politikaya web sitemiz üzerinden her zaman ulaşabilirsiniz.",
    },
  ],
};
