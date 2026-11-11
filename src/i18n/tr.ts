// Turkish. Same shape as en.ts (TypeScript checks every key).
// Translated from Najdah's English text; have a native speaker review it before launch.
import type { Dict } from './en'

export const tr: Dict = {
  langName: 'Türkçe',

  nav: {
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    work: 'Çalışmalarımız',
    partners: 'Ortaklarımız',
    news: 'Haberler ve Blog',
    contact: 'İletişim',
    homeLabel: 'Najdah ana sayfa',
    main: 'Ana menü',
    pages: 'Sayfalar',
    language: 'Dil',
    skip: 'Ana içeriğe geç',
  },

  common: {
    donate: 'Bağış Yap',
    donateNow: 'Hemen bağış yap',
    volunteer: 'Gönüllü Ol',
    readMore: 'Devamını oku',
    viewAll: 'Tümünü gör',
    secure: 'Güvenli',
    makeDonation: 'Bağış yapın',
    privacyPolicy: 'Gizlilik politikası',
    opensNewTab: 'yeni sekmede açılır',
  },

  givingTypes: {
    Sadaqah: 'Sadaka',
    Zakat: 'Zekât',
    Qurbani: 'Kurban',
    'Humanitarian Relief': 'İnsani Yardım',
    'Orphan Support': 'Yetim Desteği',
    General: 'Genel',
  },

  footer: {
    quickLinks: 'Hızlı Bağlantılar',
    getInTouch: 'Bize ulaşın',
    giveSupport: 'Destek olun',
    aboutShort: 'Hakkımızda',
    impactAreas: 'Etki alanları',
    education: 'Eğitim',
    childRights: 'İnsan ve çocuk hakları',
    health: 'Sağlık',
    foodSecurity: 'Gıda güvenliği',
    emergencies: 'Acil durumlar',
    getInvolved: 'Katkıda bulunun',
    partnerWithUs: 'Ortağımız olun',
    qurbaniSadaqah: 'Kurban ve Sadaka',
    contact: 'İletişim',
    city: 'Nairobi, Kenya',
    rights: 'Tüm hakları saklıdır',
    legal: 'Yasal',
    terms: 'Kullanım Koşulları',
    privacy: 'Gizlilik politikası',
    refunds: 'İade politikası',
    cookies: 'Çerez politikası',
    media: 'Basın',
  },

  newsletter: {
    title: 'Çalışmalarımızdan haberdar olun',
    text: 'Sahadan haberler, yardım çağrıları ve etki raporları her ay e-posta kutunuzda.',
    thanks: 'Abone olduğunuz için teşekkür ederiz. Bir sonraki bültenimizi takip edin.',
    email: 'E-posta adresiniz',
    subscribe: 'Abone ol',
    subscribing: 'Abone olunuyor…',
    note: 'E-postanızı yalnızca bu bültenleri göndermek için kullanırız. İstediğiniz zaman abonelikten çıkabilirsiniz.',
  },

  fund: { title: 'Çalışmalarımıza destek olun', text: 'Her program sizin gibi insanların desteğiyle yürüyor.' },

  partnerStrip: {
    kicker: 'Ortaklarımız',
    title: 'Birlikte çalışıyoruz',
    seeAll: 'Tüm ortakları gör',
    start: 'Ortak logolarını hareket ettir',
    stop: 'Ortak logolarını durdur',
  },

  slideshow: { play: 'Slayt gösterisini başlat', pause: 'Slayt gösterisini duraklat', show: (n) => `${n}. fotoğrafı göster` },

  social: { list: 'Sosyal medyada Najdah', on: (name) => `${name} üzerinde Najdah (yeni sekmede açılır)` },

  home: {
    badgeLabel: 'Acil müdahale',
    badge: 'Afrika Boynuzu genelinde insani yardım',
    title1: 'Bugün yardım.',
    title2: 'Yarın kalkınma',
    intro:
      'Najdah, savunmasız toplulukların çağrısına kriz anında acil yardımla, ardından da uzun süre kalıcı olan eğitim, sağlık, su ve geçim desteğiyle yanıt verir.',
    explore: 'Çalışmalarımızı keşfedin',
    otherAmount: '$ Başka bir tutar',
    otherAmountLabel: 'ABD doları olarak başka bir tutar',
    stats: ['Ulaşılan kişi', 'Program alanı', 'Yapılan su noktası', 'Desteklenen yetim'],
    workKicker: 'Çalışmalarımız',
    workTitle: 'Çağrıya yanıt verdiğimiz dört alan',
    workAreas: [
      { title: 'Temiz su ve Sağlık', items: ['Temiz suya erişim', 'Bölgesel klinikler', 'Hijyen eğitimi'] },
      { title: 'Eğitim', items: ['Okul inşaatları', 'Öğrenme merkezleri', 'Burs programları'] },
      { title: 'Sürdürülebilir Tarım', items: ['Dayanıklı tarım', 'Sondaj kuyuları', 'Kanal onarımları'] },
      { title: 'Geçim', items: ['Gıda yardımı', 'Nakit yardım', 'Ekonomik güçlendirme'] },
    ],
    urgentAppeal: 'Acil çağrı',
    appealTitle: 'El Niño Yağmurları — Kenya',
    appealText: 'Şiddetli yağmurlar geliyor. Bağışınız, sel gelmeden önce gıda stokları ve acil durum kitleri sağlar.',
    amountRaised: 'Toplanan tutar',
    raisedOf: (raised, goal) => [raised, ` toplandı / hedef ${goal}`],
    giveToAppeal: 'Bu çağrıya bağış yap',
    fieldStory: 'Saha hikâyesi',
  },

  about: {
    story: [
      'On yılı aşkın süredir Najdah Yardım ve Kalkınma Derneği (NORD), Kenya’nın Kuzey ve Kuzeydoğu bölgelerindeki toplulukların en zor anlarında yanlarında durdu ve kalıcı değişime giden yolda onlarla birlikte yürüdü. 2012 yılında bölgeden aynı düşünceyi paylaşan bir grup profesyonel tarafından kurulan NORD, basit ama acil bir inançtan doğdu: Tekrarlayan kuraklık, sel, klan çatışmaları ve tarihsel ötekileştirmeyle karşı karşıya kalan insanlar acil yardımdan fazlasını hak ediyor; onurlu bir yaşamı, dayanıklılığı ve gerçek bir geleceği hak ediyorlar.',
      'İnsani yardım ve kalkınma odaklı bir kuruluş olarak Najdah, kritik çalışmalarını tasarlarken ve geliştirirken toplum liderliğinde ve hak temelli bir yaklaşım benimser. Hizmet ettiğimiz insanların yalnızca yardım alan kişiler değil, kendi iyileşme ve başa çıkma yollarının etkin mimarları olduğuna inanırız.',
      'Güvenilirliğimiz ortaklık üzerine kuruludur. NORD; ulusal ve il yönetimleriyle el ele, Amref Health Africa, Qatar Charity, Care Solidarity and Development Turkey, Hayrat İnsani Yardım, HAK İnsani Yardım Derneği, Eğitim Kültür Derneği ve Beka Derneği gibi saygın uluslararası ve ulusal kuruluşlarla birlikte çalışarak kadınları, çocukları, yetimleri ve yaşlıları yoksulluktan çıkış ve daha iyi bir gelecek yolculuklarında destekler.',
    ],
    vision: 'Vizyonumuz',
    mission: 'Misyonumuz',
    values: [
      {
        title: 'Hesap verebilirlik',
        text: 'Najdah ve çalışanları hesap verebilirliğe bağlıdır; yaptığımız her işte hizmet ettiğimiz topluluklara karşı kendimizi sorumlu tutarız.',
      },
      {
        title: 'Eşitlik ve Sosyal adalet',
        text: 'Najdah, birlikte çalıştığı tüm topluluklara eşit ve ayrım gözetmeden hizmet etmeyi; yaptığı her işte adalet, onur ve sosyal adalet ilkelerini korumayı taahhüt eder.',
      },
      {
        title: 'İnsanlık ve Herkese saygı',
        text: 'İnsani yaklaşımımız; ırk, din, cinsiyet ya da geçmişi ne olursa olsun her insanın onuruna saygı göstermeye dayanır. Herkesin, özellikle de savunmasızların ve yetimlerin adalet, şefkat ve eşitlikle muamele görmeyi hak ettiğine inanırız.',
      },
      {
        title: 'Herkes için eşitlik',
        text: 'Najdah, her insanın eşit yaratıldığına ve koşulları ne olursa olsun aynı haklara, fırsatlara ve onura layık olduğuna inanır. Hizmet ettiğimiz her toplulukta bu eşitliği koruyan bir kalkınma sürecine bağlıyız.',
      },
      {
        title: 'Ayrımcılık yapmama',
        text: 'Najdah, programlarını ve hizmetlerini ırk, din, etnik köken, cinsiyet, klan ya da sosyal statü ayrımı yapmadan sunar. Yardım, destek ve fırsatlar yalnızca ihtiyaca göre verilir; birlikte çalıştığımız her birey ve aile istisnasız aynı adalet ve saygıyla karşılanır.',
      },
    ],
    facts: [
      'bölgeden profesyoneller tarafından kuruldu',
      'yardımdan kalkınmaya temel program',
      'Kenya’da ulaşılan il',
      'kurak ve yarı kurak bölgelerde saha ofisi',
    ],
    heroTitle: 'Najdah Yardım ve Kalkınma Derneği (NORD)',
    heroText:
      'Tekrarlayan kuraklık, sel, klan çatışmaları ve tarihsel ötekileştirmeyle karşı karşıya kalan insanlarla el ele çalışıyoruz; yalnızca acil yardım değil, onur, dayanıklılık ve gerçek bir gelecek inşa ediyoruz.',
    missionText:
      'Sağlık, eğitim, sürdürülebilir geçim, barınma, temiz su ve toplum tesislerine erişimi iyileştirerek savunmasız topluluklara ayrım gözetmeden hizmet etmek.',
    visionText:
      'Yetimler, kadınlar ve çocuklar dahil savunmasız bireylerin onurlu bir şekilde yaşadığı; eğitim, sağlık, temiz su ve sürdürülebilir geçim gibi temel hizmetlere hiçbir ayrımcılığa uğramadan eşit erişime sahip olduğu dayanıklı ve güçlü bir toplum.',
    valuesTitle1: 'Değerlerimiz',
    valuesTitle2: '',
    valuesKicker: 'Bize yol gösteren ilkeler',
    valuesText:
      'Sağlık, eğitim, sürdürülebilir geçim, barınma, temiz su ve toplum tesislerine erişimi iyileştirerek savunmasız topluluklara ayrım gözetmeden hizmet etmek.',
    howTitle: 'Nasıl çalışıyoruz',
    howText:
      'Toplum liderliğinde tasarım · Yerel yönetimler ve din önderleriyle ortaklık · Hizmet ettiğimiz insanlara hesap verebilirlik · Krizlerden önce erken eylem · Her bağışçıya şeffaf raporlama.',
    report: 'Yıllık raporumuzu okuyun',
    reportSoon: 'Yıllık rapor yakında burada yayınlanacak.',
  },

  work: {
    title1: 'Sekiz alan.',
    title2: 'Tek misyon.',
    intro:
      'NORD’un programları, acil insani yardımdan uzun vadeli ve toplumun sahiplendiği kalkınmaya kadar ihtiyacın tamamını kapsar.',
    introWide: 'Aşağıdaki her program kendi sayfasında açılır.',
    carousel: 'Sekiz çalışma alanımız',
    prev: 'Önceki alan',
    next: 'Sonraki alan',
    start: 'Alanları hareket ettir',
    stop: 'Alanları durdur',
    regionsTitle: 'Nairobi’den kurak ve yarı kurak bölgelere',
    regionsText:
      'Merkezi Nairobi’de bulunan NORD’un çalışmaları Kenya’da 20’den fazla ili kapsar ve özellikle ülkenin ulaşılması en zor ve iklim değişikliğine en açık kurak ve yarı kurak (ASAL) bölgelerine stratejik ve sürekli bir şekilde odaklanır. Wajir, Garissa, Tana River, Mandera, Isiolo, Lamu ve Marsabit illerinde saha ofislerimiz bulunmaktadır.',
    headquarters: 'Genel merkez',
    viewOperations: 'Saha çalışmalarını gör',
    showAll: 'Tüm ofisleri göster',
    fieldOffice: 'Saha ofisi',
    breadcrumb: 'Sayfa yolu',
    aboutProgramme: 'Bu program hakkında',
    approaches: 'Yaklaşımlarımız',
    otherThemes: 'Diğer alanları keşfedin',
  },

  themes: {
    education: {
      title: 'Eğitim',
      text: 'Savunmasız çocuklar için eğitime erişim, burs ve mentorluk',
      tagline: 'Eğitime Erişimi Genişletmek ve Her Çocuk İçin Fırsat Yaratmak',
      intro: [
        'Kuzeydoğu Kenya’daki savunmasız topluluklarda çocuklar ve gençler; yoksulluk, yerinden edilme, kuraklık, kısıtlı aile imkânları ve diğer sosyal ve ekonomik zorluklar nedeniyle eğitimde engellerle karşılaşmaya devam ediyor. Bu engeller devamsızlığa, okulu bırakmaya ve çocukların potansiyellerine ulaşma fırsatlarının azalmasına yol açabilir.',
        'Najdah Yardım ve Kalkınma Derneği’nin Eğitim Programı, nitelikli ve kapsayıcı eğitime erişimi iyileştirirken savunmasız çocukların ve gençlerin okulda kalmalarını, potansiyellerini geliştirmelerini ve geleceklerine hazırlanmalarını destekler.',
      ],
      lead: 'Najdah; topluluklar, okullar, eğitim yetkilileri, aileler ve ortaklarla birlikte eğitim fırsatlarını şu yollarla destekler:',
      approaches: [
        { title: 'Eğitime erişim', text: 'Savunmasız çocukların okula kaydolmalarını, okulda kalmalarını ve eğitimlerini başarıyla tamamlamalarını desteklemek.' },
        { title: 'Yetim bursları', text: 'Okula devam etmede maddi engellerle karşılaşan yetim ve savunmasız çocuklara hedefli eğitim desteği ve burs sağlamak.' },
        { title: 'Okul beslenme programları', text: 'Çocukların beslenmesini iyileştiren, okula devamı teşvik eden ve daha destekleyici bir öğrenme ortamı yaratan okul beslenme girişimlerini desteklemek.' },
        { title: 'Mentorluk ve kariyer rehberliği', text: 'Gençlerin eğitimleri, kariyerleri ve gelecekleri hakkında bilinçli kararlar vermelerine yardımcı olmak için mentorluk, kariyer söyleşileri, yaşam becerileri eğitimi ve rehberlik sağlamak.' },
        { title: 'Toplum katılımı', text: 'Eğitimin değerini yaygınlaştırmak ve çocukları okuldan uzak tutan engelleri gidermek için veliler, öğretmenler, toplum liderleri ve diğer paydaşlarla birlikte çalışmak.' },
      ],
      closingTitle: 'Eğitime Yatırım, Geleceğe Yatırım',
      closing: [
        'Najdah, eğitimin yoksulluktan çıkışın güçlü bir yolu ve dayanıklı, güçlü toplulukların temeli olduğuna inanır. Savunmasız çocuklar ve gençler için erişimi, okulda kalmayı, beslenmeyi, mentorluğu ve fırsatları destekleyerek hiçbir çocuğun koşulları nedeniyle geride kalmamasını sağlamayı amaçlıyoruz.',
        'Eğitim Programımızla Najdah, her çocuğun öğrenme, gelişme ve daha iyi bir gelecek kurma fırsatına sahip olduğu topluluklar için çalışır.',
      ],
    },
    'human-child-rights': {
      title: 'İnsan ve Çocuk Hakları',
      text: 'Çocuklar için koruma, onur ve güvenli ortamlar',
      tagline: 'Hakları Korumak, Onuru Yüceltmek ve Çocuklar İçin Güvenli Ortamlar Yaratmak',
      intro: [
        'Kuzeydoğu Kenya’daki çocuklar ve savunmasız bireyler; yoksulluk, zararlı geleneksel uygulamalar, eğitime sınırlı erişim, yerinden edilme ve diğer kırılganlıklar nedeniyle haklarına ve esenliklerine yönelik engellerle karşılaşabilir. Najdah Yardım ve Kalkınma Derneği, her çocuğun ve toplum üyesinin onurunu, eşitliğini, korunmasını ve haklarını desteklemeye kararlıdır.',
        'İnsan ve Çocuk Hakları Programı; çocuk hakları konusunda farkındalığı ve korumayı güçlendirmeye, güvenli ve destekleyici ortamları yaygınlaştırmaya ve çocukların sağlığına, eğitimine, onuruna ve gelecekteki fırsatlarına zarar verebilecek uygulamalarla mücadele etmeye odaklanır.',
      ],
      lead: 'Najdah; çocuklar, aileler, topluluklar, okullar, liderler, devlet kurumları ve diğer ortaklarla birlikte hakları şu yollarla destekler ve korur:',
      approaches: [
        { title: 'Çocuk hakları farkındalığı', text: 'Çocuk hakları, koruma mekanizmaları ve ailelerin ve toplulukların çocukları koruma sorumlulukları konusunda farkındalığı artırmak.' },
        { title: 'Çocuk koruma', text: 'Çocuklara yönelik istismar, ihmal, sömürü, şiddet ve diğer zarar biçimlerini önlemeye ve bunlara müdahale etmeye yönelik toplum temelli yaklaşımları desteklemek.' },
        { title: 'Eğitim desteği', text: 'Çocukların eğitim hakkını savunmak ve okula erişmede ve okulda kalmada engellerle karşılaşan savunmasız çocukları desteklemek.' },
        { title: 'Erken çocukluk gelişimi', text: 'Kritik ilk yıllarda çocukların erken öğrenmesini, gelişimini, korunmasını ve esenliğini desteklemek.' },
        { title: 'Zararlı geleneksel uygulamaların önlenmesi', text: 'Kadın sünneti (FGM) ve çocuk yaşta evlilik dahil, çocukları olumsuz etkileyen uygulamaları önlemek için farkındalık yaratmak ve topluluklar ve etkili liderlerle birlikte çalışmak.' },
        { title: 'Toplumsal diyalog ve katılım', text: 'Olumlu toplumsal normları ve çocuk odaklı koruma yaklaşımlarını yaygınlaştırmak için veliler, yaşlılar, din önderleri, kadınlar, gençler, öğretmenler ve diğer paydaşlarla çalışmak.' },
        { title: 'Yönlendirme ve koordinasyon', text: 'Destek ihtiyacı olan çocuklar ve savunmasız bireyler için topluluklar ile ilgili koruma, sağlık, eğitim, hukuk ve sosyal hizmetler arasındaki bağları güçlendirmek.' },
      ],
      closingTitle: 'Çocukları Korumak, Toplulukları Güçlendirmek',
      closing: [
        'Najdah, her çocuğun güvenlik, eğitim, sağlık, onur ve potansiyeline ulaşma fırsatı hakkı olduğuna inanır. Bu hakları korumak; çocuklar, aileler, topluluklar, kurumlar ve yerel liderlerle anlamlı bir iş birliği gerektirir.',
        'Bu programla Najdah; daha güvenli toplulukları teşvik etmek, çocuk koruma sistemlerini güçlendirmek, zararlı uygulamalarla mücadele etmek ve çocukların şiddet, sömürü, ayrımcılık ve zararlı uygulamalardan uzak bir ortamda büyüyüp gelişebilmelerini sağlamak için çalışır.',
      ],
    },
    'water-sanitation-hygiene': {
      title: 'Su, Sanitasyon ve Hijyen',
      text: 'Hizmet alamayan topluluklar için temiz su ve onurlu sanitasyon',
      tagline: 'Temiz Suya, İyileştirilmiş Sanitasyona ve Sağlıklı Topluluklara Erişimi Genişletmek',
      intro: [
        'Kuzeydoğu Kenya’da, özellikle Mandera ilinde topluluklar temiz suya, yeterli sanitasyona ve temel hijyen hizmetlerine erişimde ciddi zorluklarla karşılaşmaya devam ediyor. Tekrarlayan kuraklıklar, seller, su kıtlığı, yoksulluk, iklim değişikliği ve yetersiz altyapı; kadınları, çocukları, göçebe toplulukları, yaşlıları, engellileri ve diğer savunmasız grupları orantısız biçimde etkiliyor. Bu zorluklar suyla bulaşan hastalıklara maruziyeti artırıyor, insan onurunu zedeliyor, okula devamı etkiliyor ve zaten savunmasız olan hanelere ek yük getiriyor.',
        'Su, Sanitasyon ve Hijyen (WASH) Programı, Najdah Yardım ve Kalkınma Derneği’nin insani yardım ve kalkınma çalışmalarının temel bileşenlerinden biridir. Program, savunmasız ve hizmet alamayan toplulukların temiz suya, onurlu sanitasyona ve uygun hijyen uygulamalarına adil ve sürdürülebilir erişimini sağlamayı amaçlar.',
        'Çalışmalarımız doğrudan Sürdürülebilir Kalkınma Amacı 6’ya (SKA 6): Temiz Su ve Sanitasyon’a katkı sağlarken sağlık, eğitim, toplumsal cinsiyet eşitliği, geçim, koruma ve toplumsal dayanıklılık alanlarındaki ilerlemeyi de destekler. İnsani yardım ortamlarında Najdah, WASH müdahalelerini İnsani Yardım-Kalkınma-Barış Bağlantısı çerçevesinde yürütür; acil ihtiyaçlara yanıt verirken uzun vadeli toplumsal kapasite ve dayanıklılığı da güçlendirir.',
      ],
      lead: null,
      approaches: [],
      closingTitle: null,
      closing: [],
    },
    peacebuilding: {
      title: 'Barış İnşası',
      text: 'Afrika Boynuzu’nda diyalog, uzlaşma ve sosyal uyum',
      tagline: 'Barışı İnşa Etmek, Toplulukları Güçlendirmek ve Sosyal Uyumu Desteklemek',
      intro: [
        'Kenya’nın kurak ve yarı kurak bölgelerinde ve Afrika Boynuzu genelinde topluluklar tekrarlayan çatışmalar, şiddet ve güvensizlik yaşamaya devam ediyor. Bu çatışmalar çoğu zaman komşu topluluklar arasındaki ilişkileri etkiliyor, geçim kaynaklarını bozuyor, temel hizmetlere erişimi kısıtlıyor ve insani yardım ve kalkınma kuruluşlarının ihtiyaç sahiplerine ulaşmasını zorlaştırıyor.',
        'Barış İnşası Programı, Najdah Yardım ve Kalkınma Derneği’nin Doğu Afrika genelinde barışçıl, kapsayıcı ve uyumlu toplulukları desteklemeye odaklanan temel girişimlerinden biridir. “Herkes için İnsanlık” misyonumuz doğrultusunda Najdah, her insanın güvenlik, onur ve barış içinde yaşama hakkı olduğuna inanır. Hiçbir topluluk ya da birey şiddet veya çatışma yüzünden acı çekmemelidir.',
        'Najdah; barışın, insani yardımın ve kalkınmanın birbirine sıkı sıkıya bağlı olduğunun farkındadır. Çatışma geçim kaynaklarını yok edebilir, aileleri yerinden edebilir, yoksulluğu artırabilir ve insanların insani yardıma ve kalkınma fırsatlarına erişmesini engelleyebilir. Bu nedenle çalışmalarımız İnsani Yardım-Kalkınma-Barış Üçlü Bağlantısı’nı izler; acil insani ihtiyaçlara yanıt verirken uzun vadeli barışı, dayanıklılığı ve toplumsal kalkınmayı da destekler.',
      ],
      lead: 'Najdah; topluluklar, yerel liderler, devlet kurumları ve diğer ortaklarla birlikte çatışmayı önlemek ve azaltmak ve barışçıl ilişkileri güçlendirmek için çalışır. Barış inşası faaliyetlerimiz şunlardır:',
      approaches: [
        { title: 'Toplumsal diyalog ve çatışma önleme', text: 'Çatışma kaynaklarını konuşmak, güven inşa etmek ve barışçıl çözümler bulmak için toplulukları, yaşlıları, liderleri ve diğer paydaşları bir araya getirmek.' },
        { title: 'Topluluklar arası barış inşası', text: 'Doğal kaynaklar, otlaklar, su ve diğer ortak kaynaklar için rekabet eden topluluklar dahil, çatışmadan etkilenen topluluklar arasında diyalog ve uzlaşmayı desteklemek.' },
        { title: 'Yaşlılar ve geleneksel liderlerle iş birliği', text: 'Uzlaşmayı, barış içinde bir arada yaşamayı ve yerel çözümleri desteklemek için saygın toplum yaşlıları ve geleneksel uyuşmazlık çözüm yapılarıyla birlikte çalışmak.' },
        { title: 'Kadınların ve gençlerin katılımı', text: 'Kadınların ve gençlerin barış inşacıları olarak rolünü güçlendirmek ve topluluklarını etkileyen kararlara anlamlı katılımlarını desteklemek.' },
        { title: 'Dinler arası barış girişimleri', text: 'Hoşgörüyü, anlayışı, barış içinde bir arada yaşamayı ve farklılıklara saygıyı desteklemek için din önderlerini ve toplulukları bir araya getirmek.' },
        { title: 'Şiddet içeren aşırıcılığın önlenmesi', text: 'Sosyal uyumu, dayanıklılığı, gençlerin olumlu katılımını ve şiddete ve radikalleşmeye karşı barışçıl alternatifleri güçlendiren toplum temelli yaklaşımları desteklemek.' },
        { title: 'Toplum güvenliği ve iş birliği', text: 'Silahsızlanma ve güvenliğin iyileştirilmesine yönelik toplum öncülüğündeki çabalar dahil, çatışma önlemeye barışçıl yaklaşımları desteklemek için il ve ulusal devlet kurumları, güvenlik aktörleri, yaşlılar ve topluluklarla birlikte çalışmak.' },
        { title: 'Barış eğitimi ve farkındalık', text: 'Hoşgörüyü, diyaloğu, şiddetsizliği ve çatışmaların barışçıl çözümünü teşvik eden bilgi, tutum ve davranışları yaygınlaştırmak.' },
      ],
      closingTitle: 'Kalıcı Barış İçin Birlikte Çalışmak',
      closing: [
        'Najdah, kalıcı barışın yerel olarak sahiplenilmesi ve toplum öncülüğünde olması gerektiğine inanır. Bu nedenle yaşlılar, kadınlar, gençler, din önderleri, toplum grupları, devlet kurumları ve diğer ortaklarla yakın çalışarak insanların birbirini dinleyebileceği, anlaşmazlıkları barışçıl yollarla çözebileceği ve daha iyi bir gelecek için birlikte çalışabileceği alanlar yaratırız.',
        'Bu çabalarla Najdah, Kenya’nın kurak ve yarı kurak bölgelerinde ve daha geniş Afrika Boynuzu’nda barışı, sosyal uyumu, toplumsal dayanıklılığı ve barış içinde bir arada yaşamayı güçlendirmeyi amaçlar.',
        'Vizyonumuz basit: İnsanların barış içinde bir arada yaşadığı, anlaşmazlıkları şiddete başvurmadan çözdüğü ve onur ve umutla yaşama fırsatına sahip olduğu topluluklar.',
      ],
    },
    'health-nutrition': {
      title: 'Sağlık ve Beslenme',
      text: 'Çocuklar ve savunmasız haneler için koruyucu sağlık ve beslenme',
      tagline: 'Sağlığı İyileştirmek, Hastalıkları Önlemek ve Savunmasız Hayatları Korumak',
      intro: [
        'Kuzeydoğu Kenya’daki topluluklar nitelikli sağlık hizmetlerine, koruyucu hizmetlere ve yeterli beslenmeye erişimde engellerle karşılaşmaya devam ediyor. Çocuklar, hamile ve emziren kadınlar, yaşlılar ve savunmasız haneler önlenebilir hastalıklardan, yetersiz beslenmeden ve temel sağlık hizmetlerine sınırlı erişimden özellikle etkileniyor.',
        'Najdah Yardım ve Kalkınma Derneği’nin Sağlık ve Beslenme Programı; temel sağlık hizmetlerine erişimi iyileştirmeye, hastalıkların önlenmesini güçlendirmeye, sağlık acil durumlarına müdahale etmeye ve savunmasız topluluklarda daha iyi beslenmeyi yaygınlaştırmaya odaklanır.',
      ],
      lead: 'Najdah; topluluklar, sağlık kuruluşları, devlet kurumları ve ortaklarla birlikte daha sağlıklı ve dayanıklı toplulukları şu yollarla destekler:',
      approaches: [
        { title: 'Çocuk sağlığı', text: 'Temel çocuk sağlığı hizmetlerine, sağlık eğitimine, aşı farkındalığına, büyüme takibine ve sağlık sorunlarının erken tespitine erişimi desteklemek.' },
        { title: 'Hastalıkların önlenmesi ve kontrolü', text: 'Tüberküloz (TB) ve diğer bulaşıcı hastalıklar için toplum farkındalığı, önleme, tarama, yönlendirme ve müdahale faaliyetlerini desteklemek.' },
        { title: 'Salgınlara acil müdahale', text: 'Farkındalık, gözetim desteği, yönlendirme, hijyenin yaygınlaştırılması ve ilgili sağlık yetkilileriyle koordinasyon yoluyla salgın hastalıklara zamanında toplum temelli müdahaleyi desteklemek.' },
        { title: 'Çocuk beslenmesi desteği', text: 'Yetersiz beslenmenin önlenmesini ve erken tespitini teşvik etmek ve çocuklar ile diğer savunmasız gruplar için uygun beslenme müdahalelerini desteklemek.' },
        { title: 'Halk sağlığı farkındalığı', text: 'Hastalıkların önlenmesi, hijyen, beslenme, anne ve çocuk sağlığı ve sağlıklı yaşam alışkanlıkları konularında toplum sağlığı eğitimi ve farkındalık çalışmaları yürütmek.' },
        { title: 'Toplum sağlığının geliştirilmesi', text: 'Sağlık hizmeti arama davranışını, erken yönlendirmeyi ve temel hizmetlere erişimi güçlendirmek için toplum sağlığı yapıları ve yerel sağlık aktörleriyle birlikte çalışmak.' },
      ],
      closingTitle: 'Daha Sağlıklı Topluluklar, Daha Güçlü Gelecekler',
      closing: [
        'Najdah, herkesin temel sağlık hizmetlerine erişimi ve sağlıklı, onurlu bir yaşam sürme fırsatını hak ettiğine inanır. Koruyucu sağlığı, toplum farkındalığını, hastalık kontrolünü, beslenme desteğini ve acil müdahaleyi bir araya getirerek önlenebilir hastalıkları azaltmak ve toplumsal dayanıklılığı güçlendirmek için çalışırız.',
        'Sağlık ve Beslenme Programımızla Najdah, Mandera’da ve Kenya’nın daha geniş Kuzeydoğu bölgesinde daha sağlıklı çocuklara, daha güçlü ailelere ve daha dayanıklı topluluklara katkıda bulunmayı amaçlar.',
      ],
    },
    'food-security-livelihoods': {
      title: 'Gıda Güvenliği ve Geçim',
      text: 'Kriz içindeki aileler için gıda yardımı, nakit destek ve dayanıklı geçim',
      tagline: 'Gıda Güvenliğini Güçlendirmek, Geçim Kaynaklarını Korumak ve Dayanıklılık İnşa Etmek',
      intro: [
        'Kuzeydoğu Kenya’da, özellikle Mandera ilinde tekrarlayan kuraklıklar, seller, hayvan hastalıkları, yoksulluk ve sınırlı ekonomik fırsatlar hanelerin gıda güvenliğini ve geçimini tehdit etmeye devam ediyor. Bu zorluklar göçebe toplulukları ve diğer savunmasız haneleri orantısız biçimde etkiliyor ve insani yardıma bağımlılıklarını artırıyor.',
        'Najdah Yardım ve Kalkınma Derneği’nin Gıda Güvenliği ve Geçim Programı, acil gıda yardımını savunmasız hanelerin geçim kaynaklarını korumalarına, gıda üretimini artırmalarına ve tekrarlayan şoklara karşı dayanıklılıklarını güçlendirmelerine yardımcı olan uzun vadeli müdahalelerle birleştirir.',
      ],
      lead: 'Najdah; topluluklar, devlet kurumları ve ortaklarla birlikte gıda güvenliğini iyileştirmek ve hanelerin dayanıklılığını güçlendirmek için şu yollarla çalışır:',
      approaches: [
        { title: 'Gıda yardımı', text: 'Mevsimsel ve Ramazan gıda yardımı dahil, kuraklık, afet, yerinden edilme ve diğer acil durumlarda savunmasız hanelere gıda desteği sağlamak.' },
        { title: 'Tarım eğitimi ve desteği', text: 'Gıda üretimini artırmak ve iklime dayanıklı geçim kaynaklarını güçlendirmek için topluluklara pratik tarım bilgisi, girdi, alet ve ekipman sağlamak.' },
        { title: 'Sosyal koruma', text: 'Kriz dönemlerinde temel ihtiyaçları karşılamaya, geçim kaynaklarını korumaya ve kırılganlığı azaltmaya yardımcı olan uygun nakit transferi ve diğer sosyal koruma müdahaleleriyle savunmasız haneleri desteklemek.' },
        { title: 'Hayvancılık desteği ve aşılama', text: 'Üretken varlıkları korumak, hayvan kayıplarını azaltmak ve hanelerin geçimini güvence altına almak için hayvan aşılaması ve diğer hayvan sağlığı müdahaleleriyle göçebe toplulukları desteklemek.' },
        { title: 'Geçim dayanıklılığı', text: 'Hanelerin şoklardan toparlanmasına ve sürdürülebilir bir şekilde kendi ayakları üzerinde durmasına yardımcı olmak için tasarruf gruplarını, iklim dostu geçim uygulamalarını, hayvan stokunun yenilenmesini ve çeşitlendirilmiş gelir fırsatlarını teşvik etmek.' },
      ],
      closingTitle: 'Yardımdan Dayanıklılığa',
      closing: [
        'Najdah, sürdürülebilir gıda güvenliğinin yalnızca acil açlığa çözüm bulmaktan fazlasını gerektirdiğine inanır. Yaklaşımımız insani yardımı geçim kaynaklarının iyileştirilmesi, sosyal koruma, tarımsal kalkınma ve hayvancılıkta dayanıklılıkla birleştirerek toplulukların tekrarlayan krizlerden daha fazla kendine yeterliliğe geçmesine yardımcı olur.',
        'Bu çabalarla Najdah; SKA 1 (Yoksulluğa Son), SKA 2 (Açlığa Son), SKA 8 (İnsana Yakışır İş ve Ekonomik Büyüme) ve SKA 13’e (İklim Eylemi) katkıda bulunurken Kenya’da ve Afrika Boynuzu’nda savunmasız toplulukların dayanıklılığını ve onurunu güçlendirmeyi amaçlar.',
      ],
    },
    'emergency-response': {
      title: 'Acil Müdahale',
      text: 'Kuraklık, sel veya çatışma anında hızlı yardım',
      tagline: 'Krizi Öngörmek, Erken Müdahale Etmek ve Savunmasız Toplulukları Korumak',
      intro: [
        'Kuzeydoğu Kenya’daki, özellikle Mandera ilindeki topluluklar tekrarlayan kuraklıklara, sellere, salgın hastalıklara, yerinden edilmeye, çatışmalara ve diğer acil durumlara karşı son derece savunmasızdır. Bu şoklar savunmasız hanelerin gıda güvenliğini, geçimini, sağlığını, suya erişimini ve genel esenliğini hızla etkileyebilir.',
        'Najdah Yardım ve Kalkınma Derneği’nin Acil Müdahale Programı; toplumsal hazırlığı güçlendirmeye, ortaya çıkan riskleri öngörmeye ve krizler yaşandığında zamanında ve koordineli yardım sağlamaya odaklanır. Yaklaşımımız; afetlerin etkisini azaltmak ve hayatları ve geçim kaynaklarını korumak için Afet Riskinin Azaltılması (ARA), Erken Eylem, erken müdahale ve acil yardımı bir araya getirir.',
      ],
      lead: 'Najdah; topluluklar, devlet kurumları, yerel liderler ve insani yardım ortaklarıyla birlikte hazırlığı ve acil müdahaleyi şu yollarla güçlendirir:',
      approaches: [
        { title: 'Toplum Temelli Afet Riskinin Azaltılması', text: 'Toplulukların riskleri belirlemesini, hazırlık önlemleri geliştirmesini, yerel müdahale kapasitesini güçlendirmesini ve afetlerin etkisini azaltmasını desteklemek.' },
        { title: 'Erken Eylem', text: 'Öngörülebilir tehlikeler, özellikle kuraklık ve sel kritik seviyelere ulaşmadan önce zamanında harekete geçmek için erken uyarı bilgilerini ve risk değerlendirmelerini kullanmak.' },
        { title: 'Kuraklıkta Acil Müdahale', text: 'Gıda güvenliği, suya erişim, geçim ve diğer acil ihtiyaçlar için destek dahil, şiddetli kuraklıktan etkilenen savunmasız hanelere zamanında yardım sağlamak.' },
        { title: 'Hızlı Acil Müdahale', text: 'Seller, yerinden edilme, salgın hastalıklar ve diğer insani krizler dahil, ani başlayan acil durumlarda uygun yardımı harekete geçirmek.' },
        { title: 'Acil Durum Hazırlığı ve Koordinasyon', text: 'Hazırlığı, koordinasyonu, bilgi paylaşımını ve zamanında müdahaleyi güçlendirmek için toplum yapıları, il yetkilileri ve insani yardım ortaklarıyla birlikte çalışmak.' },
        { title: 'Hayatların ve Geçim Kaynaklarının Korunması', text: 'Acil durumlarda savunmasız insanları, üretken varlıkları, temel hizmetleri ve toplumsal dayanıklılığı koruyan müdahalelere öncelik vermek.' },
      ],
      closingTitle: 'Müdahaleden Dayanıklılığa',
      closing: [
        'Najdah, etkili acil müdahalenin bir kriz yaşanmadan önce başladığının farkındadır. Hazırlığı güçlendirerek, erken uyarılara göre hareket ederek ve toplulukların şokları öngörmesini ve bunlara dayanmasını destekleyerek insani ihtiyaçları azaltmayı ve acil durumların uzun süreli krizlere dönüşmesini önlemeyi amaçlıyoruz.',
        'Bu yaklaşımla Najdah, Mandera’da ve Kenya’nın daha geniş Kuzeydoğu bölgesinde afetler yaşandığında savunmasız toplulukların daha hazırlıklı, daha korunaklı olmasını ve daha hızlı toparlanabilmesini sağlamak için çalışır.',
      ],
    },
    'charity-community-development': {
      title: 'Hayır İşleri ve Toplum Kalkınması',
      text: 'Kurban, yetimler, yaşlılar ve toplum tesisleri',
      tagline: 'Savunmasız İnsanları Desteklemek, Toplulukları Güçlendirmek ve Onuru Yeniden Kazandırmak',
      intro: [
        'Kuzeydoğu Kenya’da birçok savunmasız hane yoksulluk, temel hizmetlere sınırlı erişim ve yetersiz toplumsal altyapıyla karşı karşıya kalmaya devam ediyor. Najdah Yardım ve Kalkınma Derneği, acil ihtiyaçları karşılarken onuru, kapsayıcılığı ve toplumsal esenliği güçlendirmek üzere tasarlanmış hayır yardımları ve toplum kalkınması girişimleriyle toplulukları destekler.',
      ],
      lead: 'Najdah; topluluklar, yerel liderler, ortaklar ve hayır kurumlarıyla birlikte savunmasız bireyleri desteklemek ve toplum tesislerini güçlendirmek için şu yollarla çalışır:',
      approaches: [
        { title: 'Kurban Programları', text: 'Kurban Bayramı’nda düşük gelirli ailelere, yetimlere, yaşlılara ve diğer savunmasız gruplara öncelik vererek savunmasız hanelere et ulaştırmak.' },
        { title: 'Yetimler ve savunmasız çocuklar', text: 'Yetim ve savunmasız çocukları; esenliklerine, korunmalarına, eğitimlerine ve onurlarına katkıda bulunan temel ihtiyaçlar ve yardımlarla desteklemek.' },
        { title: 'Yaşlılara destek', text: 'Yoksulluk, sosyal yalnızlık ve temel hane ihtiyaçlarına sınırlı erişimle karşı karşıya kalan yaşlılara hedefli yardım sağlamak.' },
        { title: 'Cami inşası ve onarımı', text: 'İbadet ve toplum faaliyetleri için güvenli ve işlevsel alanlar sağlamak amacıyla camilerin inşasını, onarımını ve iyileştirilmesini desteklemek.' },
        { title: 'İslami kurumlar ve toplum tesisleri', text: 'Eğitime, sosyal uyuma, manevi esenliğe ve toplum kalkınmasına katkıda bulunan uygun toplum ve İslami kurumları desteklemek.' },
      ],
      closingTitle: 'Şefkatli ve Kapsayıcı Topluluklar İnşa Etmek',
      closing: [
        'Najdah, hayır işlerinin insanlara onur, adalet ve şefkatle ulaştığında en anlamlı hâle geldiğine inanır. Bu nedenle toplum kalkınması çalışmalarımız, daha geniş topluma hizmet eden kurum ve tesisleri güçlendirirken savunmasız bireylerin geride kalmamasını sağlamayı amaçlar.',
        'Bu girişimlerle Najdah, savunmasız insanların onur ve umutla yaşayabildiği daha güçlü, daha kapsayıcı ve dayanıklı topluluklara katkıda bulunur.',
      ],
    },
  },

  places: {
    Nairobi: 'Nairobi',
    Wajir: 'Wajir',
    Garissa: 'Garissa',
    'Tana River': 'Tana River',
    Mandera: 'Mandera',
    Isiolo: 'Isiolo',
    Lamu: 'Lamu',
    Marsabit: 'Marsabit',
    Mogadishu: 'Mogadişu',
  },
  placeRoles: { hq: 'Genel merkez, Koinange Caddesi', somalia: 'Somali', headOffice: 'Genel merkez' },

  partners: {
    heroTitle1: 'Ortaklık üzerine',
    heroTitle2: 'kurulu güven',
    heroText:
      'NORD; ulusal ve il yönetimleriyle el ele, Amref Health Africa, Qatar Charity, Care Solidarity and Development Turkey, Hayrat İnsani Yardım, HAK İnsani Yardım Derneği, Eğitim Kültür Derneği ve Beka Derneği gibi saygın uluslararası ve ulusal kuruluşlarla birlikte çalışarak kadınları, çocukları, yetimleri ve yaşlıları yoksulluktan çıkış ve daha iyi bir gelecek yolculuklarında destekler.',
    title: 'Ortaklarımız',
    international: 'Uluslararası ortak',
    ctaTitle: 'Hayır İşleri ve Toplum Kalkınmasında bizimle ortak olun',
    ctaText: 'Kurumsal ortakları, il yönetimlerini ve toplum kuruluşlarını aramızda görmekten memnuniyet duyarız.',
    become: 'Ortağımız olun',
  },

  news: {
    kicker: 'Haberler ve Blog',
    title: 'Sahadan hikâyeler',
    intro: 'Najdah’ın programlarından ve hizmet ettiğimiz topluluklardan haberler.',
    readStory: 'Hikâyeyi oku',
    more: 'Diğer hikâyeler',
  },

  posts: {
    'qurbani-2026': {
      category: 'Hayır İşleri ve Toplum Kalkınması',
      label: 'Kurban 2026',
      title: 'Kurban 2026: Fedakârlığın ve Umudun Bereketini Paylaşmak',
      excerpt:
        'Çare Dayanışma Derneği’nin desteğiyle Najdah’ın Kurban Programı, Mandera ilinde 200.000’den fazla savunmasız insana bayramın bereketini ulaştırdı.',
      homeText: 'Taze kurban eti, Mandera’da 200.000’den fazla savunmasız insana ulaştı ve onunla birlikte bayram sevinci de.',
      body: [
        'Kurban Bayramı; iman, itaat, fedakârlık ve şefkatin kutsal bir hatırlatıcısıdır. Hz. İbrahim’in Allah’a bağlılıkla kurban etmeye hazır oluşunun ruhundan ilham alan Kurban, et dağıtımından çok daha fazlasıdır; paylaşmanın, dayanışmanın ve ihtiyaç sahiplerini gözetmenin bir ifadesidir. Tekrarlayan kuraklık, yoksulluk, gıda güvensizliği ve sınırlı geçim imkânlarının savunmasız aileleri etkilemeye devam ettiği Mandera ilinde, Najdah Kurban Programları Çare Dayanışma Derneği’nin cömert desteğiyle büyük zorluklar yaşayan topluluklara bayramın bereketini ulaştırdı.',
        'Kurban 2026’da Najdah, 200.000’den fazla savunmasız insanı başarıyla destekledi. Ulaşılanlar arasında kuraklıktan etkilenen haneler, yetim çocuklar, dullar, yaşlılar, engelliler ile okullar, güvenlik kurumları ve kolejler gibi önemli kurumlar vardı. Taze kurban eti; yerel yöneticiler, toplum liderleri, din önderleri ve toplum temsilcilerinin katıldığı, şeffaflığı, kapsayıcılığı ve adil erişimi güvence altına alan koordineli bir süreçle topluluklara ve kurumlara ulaştırıldı. Bu çalışma, fedakârlık ruhunu somut bir şefkat ifadesine dönüştürerek ailelerin karşılaştıkları zorluklara rağmen bayramın sevincini ve onurunu yaşamalarına yardımcı oldu.',
        'Yaşlıların, engellilerin, yetimlerin, yoksul hanelerin ve din önderlerinin yükünü daha da hafifletmek için Najdah, CARE Dayanışma ile ortaklaşa çok amaçlı nakit desteği dağıttı. Bu çalışmalar birlikte sosyal dayanışmayı güçlendirdi ve savunmasız ailelerin temel ihtiyaçlarını karşılamalarını ve bayramı onurla kutlamalarını sağladı. Kurban 2026’nın başarısı; cömertlik, iman, toplumsal eylem ve insani ortaklık bir araya geldiğinde nelerin mümkün olduğunu gösteriyor.',
      ],
      ctaTitle: undefined,
    },
    'orphan-school-fees': {
      category: 'Eğitim',
      label: 'Eğitim',
      title: 'Bir burs, bir okul üniforması ve bir yetimin okul ücreti',
      excerpt:
        'Anne ya da babasını kaybetmiş bir çocuk için okula devam etmek her gün bir mücadeleye dönüşebilir. Zamanında ödenen bir okul ücreti hayallerini yaşatabilir.',
      homeText: '50 $, bir yetimi bütün bir dönem okulda tutar ve hayallerini yaşatır.',
      body: [
        'Anne ya da babasını kaybetmiş bir çocuk için okula devam etmek her gün bir mücadeleye dönüşebilir. Okul ücretleri, üniformalar, kitaplar ve diğer temel ihtiyaçlar savunmasız aileler için taşınamaz bir yük hâline gelebilir. **Najdah’ın Yetimlere Okul ve Medrese Destek Programı** aracılığıyla bireysel bağışçıların cömertliğini, eğitimine devam etmek için yardıma ihtiyaç duyan çocuklarla buluşturuyoruz.',
        'Zamanında ödenen bir okul ücreti, yeni bir üniforma ya da bir burs yalnızca bir eğitim ihtiyacını karşılamakla kalmaz; bir çocuğun özgüvenini yeniden kazandırabilir, öğrenme hakkını koruyabilir ve genel olarak güçlenmesine katkıda bulunurken hayallerini yaşatabilir. Her katkı, bir yetime okulda kalma, akranlarıyla birlikte öğrenme ve daha parlak bir gelecek kurma fırsatı verir.',
        '**Desteğiniz bir çocuğun hikâyesini değiştirebilir.** Bir yetimin eğitimine sponsor olduğunuzda yalnızca okul ücreti ödemiş olmazsınız; umuda, onura ve daha iyi bir geleceğe yatırım yaparsınız. Birlikte, anne ya da babasını kaybetmenin öğrenme ve hayal kurma şansını kaybetmek anlamına gelmemesini sağlayabiliriz.',
        '**50 $** bir çocuğun bütün bir dönemlik okul ücretini karşılayabilir; **100 $** ise okul ücretini karşılarken o dönem için gerekli kitapları da sağlayabilir.',
      ],
      ctaTitle: 'Bugün bağış yapın. Bir çocuğun eğitimine destek olun.',
    },
  },

  contact: {
    kicker: 'İletişim',
    title: 'Sizden haber almak isteriz',
    intro: 'Bağış, ortaklık veya gönüllülük hakkında sorularınız mı var, ya da Najdah’a ihtiyacı olan bir topluluk mu biliyorsunuz? Bize yazın.',
    sentTitle: 'Mesajınız gönderildi',
    sentText: 'Teşekkür ederiz, ekibimiz en kısa sürede size dönüş yapacak.',
    sendAnother: 'Başka bir mesaj gönder',
    formTitle: 'Bize mesaj gönderin',
    intros: {
      Volunteering: {
        title: 'Najdah’ta gönüllü olun',
        text: 'Bize biraz kendinizden, nerede yaşadığınızdan ve nasıl yardım etmek istediğinizden bahsedin. Ekibimiz size dönüş yapacak.',
      },
      Partnerships: {
        title: 'Najdah ile ortak olun',
        text: 'Bize kuruluşunuzdan ve düşündüğünüz ortaklıktan bahsedin. Ekibimiz size dönüş yapacak.',
      },
    },
    name: 'Ad soyad',
    email: 'E-posta adresi',
    subject: 'Konu',
    subjectPrompt: 'Konu — Bağış · Ortaklık · Gönüllülük · Basın',
    subjects: { Donations: 'Bağış', Partnerships: 'Ortaklık', Volunteering: 'Gönüllülük', Media: 'Basın' },
    message: 'Mesajınız',
    send: 'Mesajı gönder',
    sending: 'Gönderiliyor…',
    privacy: 'Adınızı ve e-postanızı yalnızca mesajınıza yanıt vermek için kullanırız. Ayrıntılar için:',
    cards: { Email: 'E-posta', Phone: 'Telefon', Office: 'Ofis', Social: 'Sosyal medya' },
    stats: ['Yapılan su noktası', 'Desteklenen yetim', 'Dönem başına okul yemeği', 'Hizmet verilen il'],
  },

  donate: {
    kicker: 'Bağış',
    title1: 'Bağışınız ailelere',
    title2: 'en çok ihtiyaç duydukları anda ulaşır',
    intro:
      'Sadakanızı, zekâtınızı veya kurbanınızı Najdah aracılığıyla verin; Kenya ve Afrika Boynuzu genelinde acil yardım, temiz su, eğitim ve geçim desteği için.',
    loading: 'Yükleniyor',
    confirming: 'Ödemeniz onaylanıyor',
    checking: 'IntaSend ile kontrol ediliyor…',
    paidTitle: 'Teşekkürler, ödemeniz alındı',
    paidText: (type, amount) => `${amount} tutarındaki ${type} bağışınız alındı. Allah kabul etsin.`,
    another: 'Yeni bir bağış yap',
    failedTitle: 'Ödeme tamamlanmadı',
    notCompleted: 'Ödeme tamamlanmadı.',
    noConfirmation: 'Henüz onay almadık. Ödemeyi tamamladıysanız yine de kaydedilecektir.',
    tryAgain: 'Yeniden dene',
    paybillTitle: 'M-Pesa Paybill ile bağış yapın',
    account: 'Hesap',
    comingSoon: 'Çevrim içi ödemeler yakında. Banka bilgileri ve tüm hesap numaraları aşağıdadır.',
    seeAll: 'Tüm bağış yollarını gör',
    mpesa: 'M-Pesa',
    card: 'Kart',
    soon: '(yakında)',
    otherAmount: 'Başka bir tutar',
    otherAmountIn: (currency) => `${currency} olarak başka bir tutar`,
    name: 'Adınız (isteğe bağlı)',
    nameLabel: 'Adınız',
    phone: 'M-Pesa telefon numarası, örn. 0712 345 678',
    phoneLabel: 'M-Pesa telefon numarası',
    email: 'Makbuz için e-posta adresiniz',
    emailLabel: 'E-posta',
    sendingLabel: 'Gönderiliyor',
    mpesaNote: 'Ödemeyi IntaSend’in güvenli ödeme sayfasında M-Pesa şifrenizle onaylayacaksınız',
    cardNote: 'Ödemeyi IntaSend’in güvenli ödeme sayfasında yapacaksınız',
    agree1: 'Bağış yaparak',
    terms: 'Kullanım Koşullarımızı',
    and: 've',
    refunds: 'Bağış ve iade politikamızı',
    agree2: ' kabul etmiş olursunuz. Bilgilerinizi yalnızca bağışınızı işlemek için kullanırız. Ayrıntılar için:',
  },

  giving: {
    kicker: 'Diğer bağış yolları',
    title: 'M-Pesa Paybill veya banka havalesiyle bağış yapın',
    paybill: 'M-Pesa Paybill',
    step1: ['M-Pesa’da şu adımları izleyin: ', 'Lipa na M-Pesa', ' → ', 'Pay Bill'],
    business: 'İşletme numarası:',
    paybillNumber: 'Paybill numarası',
    accountStep: 'Hesap numarası: bağışınızın amacı, örneğin',
    lastStep: 'Tutarı ve M-Pesa şifrenizi girin',
    accounts: 'Hesap numaraları:',
    paybillName: 'Paybill adı:',
    bank: 'Banka havalesi',
    accountName: 'Hesap adı',
    accountNumber: 'Hesap numarası',
    bankName: 'Banka',
    branch: 'Şube',
    swift: 'SWIFT kodu (yurt dışından)',
    reference: 'Lütfen ödeme açıklamasına bağışınızın amacını yazın (örneğin ZAKAT).',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyLabel: (label) => `${label} kopyala`,
  },

  notFound: {
    kicker: 'Sayfa bulunamadı',
    title: 'Aradığınız sayfayı bulamadık',
    text: 'Sayfa taşınmış ya da bağlantı hatalı yazılmış olabilir.',
    home: 'Ana sayfaya dön',
  },

  unsubscribe: {
    title: 'Bülten aboneliğinden çık',
    done: 'Tamam. Bu e-posta adresine artık bülten gönderilmeyecek.',
    email: 'E-posta adresi',
    button: 'Abonelikten çık',
    sending: 'Abonelikten çıkılıyor…',
  },

  legalNote:
    'Bu sayfa yalnızca İngilizce olarak mevcuttur. Yasal metinlerin doğru olması için resmî sürüm İngilizce sürümdür.',

  seo: {
    '/': {
      title: 'Najdah Yardım ve Kalkınma Derneği (NORD)',
      description:
        'Najdah, Kenya ve Afrika Boynuzu’ndaki savunmasız toplulukların çağrısına acil yardım, eğitim, sağlık, su ve geçim desteğiyle yanıt verir.',
    },
    '/about-us': {
      title: 'Hakkımızda',
      description:
        'Bölgeden profesyoneller tarafından kurulan Najdah, yardım ve kalkınmaya toplum liderliğinde, hak temelli bir yaklaşım benimser. Misyonumuz, vizyonumuz ve değerlerimiz.',
    },
    '/our-work': {
      title: 'Çalışmalarımız',
      description:
        'Sekiz program: eğitim, çocuk hakları, su, barış inşası, sağlık, gıda güvenliği, acil durumlar ve hayır işleri ile toplum kalkınması.',
    },
    '/our-work/education': { title: 'Eğitim', description: 'Eğitime erişimi genişletmek ve her çocuk için fırsat yaratmak. Savunmasız çocuklar için burs ve mentorluk.' },
    '/our-work/human-child-rights': { title: 'İnsan ve Çocuk Hakları', description: 'Hakları korumak, onuru yüceltmek ve çocuklar için güvenli ortamlar yaratmak.' },
    '/our-work/water-sanitation-hygiene': { title: 'Su, Sanitasyon ve Hijyen', description: 'Hizmet alamayan topluluklar için temiz su, onurlu sanitasyon ve sağlıklı yaşam.' },
    '/our-work/peacebuilding': { title: 'Barış İnşası', description: 'Afrika Boynuzu’nda diyalog, uzlaşma ve sosyal uyum yoluyla barışı inşa etmek.' },
    '/our-work/health-nutrition': { title: 'Sağlık ve Beslenme', description: 'Çocuklar ve savunmasız haneler için koruyucu sağlık ve beslenme desteği.' },
    '/our-work/food-security-livelihoods': { title: 'Gıda Güvenliği ve Geçim', description: 'Kriz içindeki aileler için gıda yardımı, nakit destek ve dayanıklı geçim kaynakları.' },
    '/our-work/emergency-response': { title: 'Acil Müdahale', description: 'Kuraklık, sel veya çatışma anında hızlı yardım; krizi öngörmek ve erken müdahale etmek.' },
    '/our-work/charity-community-development': { title: 'Hayır İşleri ve Toplum Kalkınması', description: 'Kurban, yetimler, yaşlılar ve toplum tesisleri için destek.' },
    '/our-partners': {
      title: 'Ortaklarımız',
      description:
        'Najdah, ulusal ve il yönetimleri ile uluslararası ve ulusal kuruluşlarla birlikte çalışır. Bizimle nasıl ortak olabileceğinizi öğrenin.',
    },
    '/contact': {
      title: 'İletişim',
      description: 'Bağış, ortaklık, gönüllülük veya basın konularında Najdah ile iletişime geçin. Genel merkezimiz Nairobi, Kenya’dadır.',
    },
    '/donate': {
      title: 'Bağış Yap',
      description:
        'Sadakanızı, zekâtınızı veya kurbanınızı Najdah aracılığıyla verin; Kenya ve Afrika Boynuzu’nda acil yardım, temiz su, eğitim ve geçim için.',
    },
    '/privacy': { title: 'Gizlilik politikası', description: 'Najdah’ın kişisel bilgilerinizi nasıl topladığı, kullandığı ve koruduğu.' },
    '/terms': { title: 'Kullanım Koşulları', description: 'Najdah web sitesini kullanma ve site üzerinden bağış yapma koşulları.' },
    '/refunds': { title: 'Bağış ve iade politikası', description: 'Najdah’a yapılan bağışlar: ödemeler, makbuzlar ve iadenin mümkün olduğu durumlar.' },
    '/news': { title: 'Haberler ve Blog', description: 'Najdah’ın programlarından ve hizmet ettiğimiz topluluklardan hikâyeler.' },
    '/news/qurbani-2026': {
      title: 'Kurban 2026: Fedakârlığın ve Umudun Bereketini Paylaşmak',
      description: 'Najdah’ın Kurban Programı, Mandera ilinde 200.000’den fazla savunmasız insana bayramın bereketini ulaştırdı.',
    },
    '/news/orphan-school-fees': {
      title: 'Bir burs, bir okul üniforması ve bir yetimin okul ücreti',
      description: 'Anne ya da babasını kaybetmiş bir çocuk için zamanında ödenen bir okul ücreti hayallerini yaşatabilir.',
    },
    '/cookies': { title: 'Çerez politikası', description: 'Najdah web sitesi ziyaretçiler için çerez kullanmaz. Bu sayfa personelin kullandığı tek giriş çerezini açıklar.' },
    '/unsubscribe': { title: 'Abonelikten çık', description: 'Najdah’tan e-posta bülteni almayı durdurun.' },
    '/admin': { title: 'Personel paneli', description: 'Najdah personel paneli.' },
  },
  notFoundSeo: { title: 'Sayfa bulunamadı', description: 'Bu sayfa mevcut değil.' },
}
