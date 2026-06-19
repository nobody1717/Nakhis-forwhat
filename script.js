/* =========================================================
   Naxış — QR Menu logic
   - menuData: editable source of truth for every dish
   - translations: UI copy in EN / RU / AZ
   - render functions paint the DOM for the active language
   ========================================================= */

const CURRENCY = '₼';

/* ---------------------------------------------------------
   1) MENU DATA — edit dishes, prices and descriptions here.
   Each category has an id (used for #anchors), a localized
   name, and an items array. Each item has localized name +
   description and a single numeric price.
   --------------------------------------------------------- */
const menuData = [
  {
    id: 'starters',
    name: { en: 'Starters', ru: 'Закуски', az: 'Başlanğıclar' },
    items: [
      {
        name: { en: 'Saffron Qutab', ru: 'Кутаб с шафраном', az: 'Zəfəranlı qutab' },
        description: {
          en: 'Wild greens, sumac, melted butter',
          ru: 'Дикая зелень, сумах, топлёное масло',
          az: 'Yabanı göyərti, sumaq, əridilmiş kərə yağı'
        },
        price: 12
      },
      {
        name: { en: 'Burrata & Pomegranate', ru: 'Буррата с гранатом', az: 'Burrata və nar' },
        description: {
          en: 'Saffron honey, toasted walnut, basil oil',
          ru: 'Шафрановый мёд, жареный грецкий орех, базиликовое масло',
          az: 'Zəfəranlı bal, qovrulmuş qoz, reyhan yağı'
        },
        price: 18
      },
      {
        name: { en: 'Caspian Sturgeon Tartare', ru: 'Тартар из каспийского осетра', az: 'Xəzər nərəsindən tartar' },
        description: {
          en: 'Caper berries, quail egg, rye crisp',
          ru: 'Каперсы, перепелиное яйцо, ржаной хлебец',
          az: 'Kapares giləsi, bildirçin yumurtası, çovdar qaxacı'
        },
        price: 24
      },
      {
        name: { en: 'Three Dolma', ru: 'Долма трёх видов', az: 'Üç növ dolma' },
        description: {
          en: 'Grape leaf, eggplant, bell pepper, mint yoghurt',
          ru: 'Виноградный лист, баклажан, перец, йогурт с мятой',
          az: 'Üzüm yarpağı, badımcan, bibər, nanəli qatıq'
        },
        price: 16
      },
      {
        name: { en: 'Charred Beetroot', ru: 'Печёная свёкла', az: 'Köz çuğundur' },
        description: {
          en: 'Walnut tarator, pomegranate molasses, dill',
          ru: 'Ореховый соус тараторы, наршараб, укроп',
          az: 'Qoz tarator sousu, nar şərbəti, şüyüd'
        },
        price: 11
      }
    ]
  },
  {
    id: 'mains',
    name: { en: 'Mains', ru: 'Горячее', az: 'Əsas yeməklər' },
    items: [
      {
        name: { en: 'Saffron Lamb Şah Plov', ru: 'Шах-плов с бараниной', az: 'Quzu ətli şah plov' },
        description: {
          en: 'Basmati, barberry, chestnut, lavash crust',
          ru: 'Басмати, барбарис, каштан, лавашная корочка',
          az: 'Basmati düyüsü, zirinc, şabalıd, lavaş qabıqlı'
        },
        price: 38
      },
      {
        name: { en: 'Grilled Sturgeon Kebab', ru: 'Кебаб из осетрины на углях', az: 'Köz üstə nərə balığı kababı' },
        description: {
          en: 'Caspian sturgeon, sumac onion, pomegranate',
          ru: 'Каспийский осётр, лук с сумахом, гранат',
          az: 'Xəzər nərəsi, sumaqlı soğan, nar'
        },
        price: 32
      },
      {
        name: { en: 'Duck Breast Narsharab', ru: 'Утиная грудка наршараб', az: 'Narşərablı ördək döşü' },
        description: {
          en: 'Sour cherry, pomegranate glaze, roasted root vegetables',
          ru: 'Вишня, гранатовая глазурь, печёные коренья',
          az: 'Albalı, nar şərbəti qlazuru, köz tərəvəzlər'
        },
        price: 29
      },
      {
        name: { en: 'Piti in Clay Pot', ru: 'Пити в глиняном горшочке', az: 'Saxsı qazanda piti' },
        description: {
          en: 'Slow-cooked lamb, chestnut, chickpea, saffron broth',
          ru: 'Томлёная баранина, каштан, нут, шафрановый бульон',
          az: 'Yavaş bişmiş quzu əti, şabalıd, noxud, zəfəranlı bulyon'
        },
        price: 27
      },
      {
        name: { en: 'Herb-Crusted Sea Bass', ru: 'Морской окунь в травяной корочке', az: 'Otlu qabıqda dəniz balığı' },
        description: {
          en: 'Green olive, lemon, charred fennel',
          ru: 'Зелёная олива, лимон, печёный фенхель',
          az: 'Yaşıl zeytun, limon, köz razyana'
        },
        price: 31
      }
    ]
  },
  {
    id: 'desserts',
    name: { en: 'Desserts', ru: 'Десерты', az: 'Şirniyyatlar' },
    items: [
      {
        name: { en: 'Rose Pakhlava', ru: 'Пахлава с розой', az: 'Gül pəxləvəsi' },
        description: {
          en: 'Pistachio, cardamom syrup, saffron',
          ru: 'Фисташка, кардамоновый сироп, шафран',
          az: 'Püstə, hil şərbəti, zəfəran'
        },
        price: 9
      },
      {
        name: { en: 'Şəkərbura', ru: 'Шекербура', az: 'Şəkərbura' },
        description: {
          en: 'Crescent pastry, spiced walnut filling',
          ru: 'Выпечка-полумесяц, пряная начинка из грецкого ореха',
          az: 'Aypara şəkilli xəmir, ədviyyatlı qoz içliyi'
        },
        price: 8
      },
      {
        name: { en: 'Saffron Panna Cotta', ru: 'Шафрановая панна-котта', az: 'Zəfəranlı panna kotta' },
        description: {
          en: 'Poached quince, almond crumble',
          ru: 'Томлёная айва, миндальная крошка',
          az: 'Bişirilmiş heyva, badam qırıntısı'
        },
        price: 10
      },
      {
        name: { en: 'Pomegranate Sorbet', ru: 'Гранатовый сорбет', az: 'Nar sorbeti' },
        description: {
          en: 'Mint, candied pistachio',
          ru: 'Мята, цукаты из фисташки',
          az: 'Nanə, şəkərlənmiş püstə'
        },
        price: 7
      },
      {
        name: { en: 'Honey Walnut Baklava', ru: 'Медовая баклава с орехом', az: 'Ballı qoz baklavası' },
        description: {
          en: 'Clove syrup, vanilla cream',
          ru: 'Гвоздичный сироп, ванильный крем',
          az: 'Mixək şərbəti, vanil kremi'
        },
        price: 9
      }
    ]
  },
  {
    id: 'drinks',
    name: { en: 'Drinks', ru: 'Напитки', az: 'İçkilər' },
    items: [
      {
        name: { en: 'Samovar Black Tea', ru: 'Чёрный чай из самовара', az: 'Samovar qara çayı' },
        description: {
          en: 'Served with sour cherry jam and rock sugar',
          ru: 'Подаётся с вишнёвым вареньем и колотым сахаром',
          az: 'Albalı mürəbbəsi və qənd qəlpəsi ilə təqdim olunur'
        },
        price: 6
      },
      {
        name: { en: 'Pomegranate Sherbet', ru: 'Гранатовый шербет', az: 'Nar şərbəti' },
        description: {
          en: 'Fresh mint, rose water',
          ru: 'Свежая мята, розовая вода',
          az: 'Təzə nanə, gül suyu'
        },
        price: 7
      },
      {
        name: { en: 'Azeri Coffee', ru: 'Азербайджанский кофе', az: 'Azərbaycan qəhvəsi' },
        description: {
          en: 'Cardamom, served in a copper cezve',
          ru: 'Кардамон, подаётся в медной турке',
          az: 'Hil ədviyyatı, mis cəzvədə təqdim olunur'
        },
        price: 6
      },
      {
        name: { en: 'Sea-buckthorn Lemonade', ru: 'Облепиховый лимонад', az: 'Çaytikanı limonadı' },
        description: {
          en: 'Ginger, citrus',
          ru: 'Имбирь, цитрус',
          az: 'Zəncəfil, sitrus'
        },
        price: 8
      },
      {
        name: { en: 'Saffron Sherbet Cocktail (N/A)', ru: 'Шафрановый шербет-коктейль (безалк.)', az: 'Zəfəranlı şərbət kokteyl (alkoqolsuz)' },
        description: {
          en: 'Saffron syrup, soda, orange blossom water',
          ru: 'Шафрановый сироп, содовая, цветок апельсина',
          az: 'Zəfəran şərbəti, soda, portağal çiçəyi suyu'
        },
        price: 9
      }
    ]
  }
];

/* ---------------------------------------------------------
   2) UI TRANSLATIONS — static copy outside the menu data.
   --------------------------------------------------------- */
const translations = {
  en: {
    brandName: 'Naxış',
    heroEyebrow: 'Fine Dining · Baku',
    heroTagline: 'Modern Azerbaijani cuisine, shaped by the flavours of the Caucasus and the Caspian Sea.',
    footerAddress: 'Icherisheher, Baku, Azerbaijan',
    footerHours: 'Daily · 12:00 – 00:00',
    footerNote: 'Prices are listed in Azerbaijani manat (₼). Please inform your server of any allergies.'
  },
  ru: {
    brandName: 'Naxış',
    heroEyebrow: 'Высокая кухня · Баку',
    heroTagline: 'Современная Азербайджанская кухня, рождённая вкусами Кавказа и Каспия.',
    footerAddress: 'Ичери-шехер, Баку, Азербайджан',
    footerHours: 'Ежедневно · 12:00 – 00:00',
    footerNote: 'Цены указаны в азербайджанских манатах (₼). Сообщите официанту об аллергии.'
  },
  az: {
    brandName: 'Naxış',
    heroEyebrow: 'Fine Dining · Bakı',
    heroTagline: 'Qafqazın və Xəzərin dadları ilə yoğrulmuş müasir Azərbaycan mətbəxi.',
    footerAddress: 'İçərişəhər, Bakı, Azərbaycan',
    footerHours: 'Hər gün · 12:00 – 00:00',
    footerNote: 'Qiymətlər Azərbaycan manatı (₼) ilə göstərilib. Allergiyalarınız barədə ofisiantı məlumatlandırın.'
  }
};

/* ---------------------------------------------------------
   3) STATE + DOM REFERENCES
   --------------------------------------------------------- */
let currentLang = 'en';

const elHeader = document.getElementById('siteHeader');
const elLangSwitch = document.getElementById('langSwitch');
const elCategoryNav = document.getElementById('categoryNav');
const elMenuContainer = document.getElementById('menuContainer');

let revealObserver = null;
let spyObserver = null;

/* ---------------------------------------------------------
   4) RENDERING
   --------------------------------------------------------- */
function updateStaticText(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const value = translations[lang][key];
    if (value) node.textContent = value;
  });
}

function buildCategoryNav(lang) {
  elCategoryNav.innerHTML = '';
  menuData.forEach((category) => {
    const pill = document.createElement('a');
    pill.href = `#${category.id}`;
    pill.className = 'nav-pill flex-shrink-0';
    pill.textContent = category.name[lang];
    pill.dataset.target = category.id;
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(category.id).scrollIntoView({ behavior: 'smooth' });
    });
    elCategoryNav.appendChild(pill);
  });
}

function formatPrice(price) {
  return `${price} ${CURRENCY}`;
}

function buildMenuSections(lang) {
  elMenuContainer.innerHTML = '';

  menuData.forEach((category) => {
    const section = document.createElement('section');
    section.id = category.id;
    section.className = 'menu-section scroll-mt-32';

    const head = document.createElement('div');
    head.className = 'section-head reveal flex items-center gap-4 mb-8';
    head.innerHTML = `
      <h2 class="section-label">${category.name[lang]}</h2>
      <div class="section-rule flex-1"></div>
    `;
    section.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 md:grid-cols-2 gap-5';

    category.items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-card reveal';
      card.innerHTML = `
        <div class="card-head">
          <h3 class="card-name">${item.name[lang]}</h3>
          <span class="card-leader" aria-hidden="true"></span>
          <span class="card-price">${formatPrice(item.price)}</span>
        </div>
        <p class="card-desc mt-2">${item.description[lang]}</p>
      `;
      grid.appendChild(card);
    });

    section.appendChild(grid);
    elMenuContainer.appendChild(section);
  });
}

function renderMenu(lang) {
  currentLang = lang;
  updateStaticText(lang);
  buildCategoryNav(lang);
  buildMenuSections(lang);
  initRevealObserver();
  initScrollSpy();
}

/* ---------------------------------------------------------
   5) LANGUAGE SWITCH
   --------------------------------------------------------- */
elLangSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (!btn) return;
  const lang = btn.dataset.lang;
  if (lang === currentLang) return;

  elLangSwitch.querySelectorAll('.lang-btn').forEach((b) => {
    b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
  });

  renderMenu(lang);
});

/* ---------------------------------------------------------
   6) SCROLL-DRIVEN BEHAVIOUR
   --------------------------------------------------------- */
function initRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
}

function initScrollSpy() {
  if (spyObserver) spyObserver.disconnect();
  const pills = elCategoryNav.querySelectorAll('.nav-pill');
  spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          pills.forEach((p) => p.classList.toggle('is-active', p.dataset.target === entry.target.id));
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  document.querySelectorAll('.menu-section').forEach((section) => spyObserver.observe(section));
}

window.addEventListener('scroll', () => {
  elHeader.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

/* ---------------------------------------------------------
   7) INIT
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderMenu(currentLang);
});
