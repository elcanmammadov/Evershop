/*
 * Səhifələr arası ortaq tərcümələr (menyu, footer ünvanları, səhifə başlıqları,
 * standart adları və s.). Elementlər `data-i18n-common="açar"` ilə işarələnir.
 * Hər səhifənin öz dil funksiyası <html lang> atributunu dəyişir; bu skript həmin
 * dəyişikliyi izləyib ortaq mətnləri yeniləyir.
 */
(function () {
  "use strict";

  var COMMON = {
    navShop: { az: "Mağaza", en: "Shop", ru: "Магазин" },
    navQuality: { az: "Keyfiyyət İdarəetməsi", en: "Quality Management", ru: "Управление Качеством" },
    addr1: {
      az: "Badamdar Mülkləri, M. Muşfiq küçəsi 1C, AZ1006, Bakı, Azərbaycan",
      en: "Badamdar Estates, M. Mushfiq Street 1C, AZ1006, Baku, Azerbaijan",
      ru: "Бадамдар Эстейтс, ул. М. Мушфига 1C, AZ1006, Баку, Азербайджан",
    },
    addr2: {
      az: "Salyan şossesi, 32 km, Bakı, Azərbaycan",
      en: "Salyan Highway, 32 km, Baku, Azerbaijan",
      ru: "Сальянское шоссе, 32 км, Баку, Азербайджан",
    },
    gost: { az: "GOST", en: "GOST", ru: "ГОСТ" },
    stdEn: { az: "EN Standartları", en: "EN Standards", ru: "Стандарты EN" },
    stdGost: { az: "GOST Standartları", en: "GOST Standards", ru: "Стандарты ГОСТ" },
    stdApi: { az: "API Standartları", en: "API Standards", ru: "Стандарты API" },
    stdAsmeApi: { az: "ASME və API", en: "ASME & API", ru: "ASME и API" },
    stdApiEnGost: { az: "API / EN / GOST", en: "API / EN / GOST", ru: "API / EN / ГОСТ" },
    stdEnGost: { az: "EN / GOST", en: "EN / GOST", ru: "EN / ГОСТ" },
    stdGostAsme: { az: "GOST, ASME, API, PD5500", en: "GOST, ASME, API, PD5500", ru: "ГОСТ, ASME, API, PD5500" },
    stdGostEn1090: { az: "GOST, EN 1090", en: "GOST, EN 1090", ru: "ГОСТ, EN 1090" },
    metallurgy: { az: "Metallurgiya", en: "Metallurgy", ru: "Металлургия" },
    capNdt: { az: "NDT və Hidrostatik Sınaq", en: "NDT & Hydrostatic Testing", ru: "НК и гидростатические испытания" },
    capUStamp: { az: "U-Stamp Sertifikatı", en: "U-Stamp Certification", ru: "Сертификация U-Stamp" },
    capAlloy: { az: "Ekzotik Ərintilər üzrə Təcrübə", en: "Exotic Alloy Expertise", ru: "Экспертиза по экзотическим сплавам" },
    capE2E: { az: "Başdan-sona Koordinasiya", en: "End-to-End Coordination", ru: "Комплексная координация" },
    capTrace: { az: "Materialların İzlənə Bilməsi", en: "Material Traceability", ru: "Прослеживаемость материалов" },
    item81001: { az: "Məhsul 81001", en: "Item 81001", ru: "Изделие 81001" },
    item51001: { az: "Məhsul 51001", en: "Item 51001", ru: "Изделие 51001" },
    size81001: { az: "8 x 3 x 3½ düym", en: "8 x 3 x 3½ in", ru: "8 x 3 x 3½ дюйма" },
    size51001: { az: "5 x 2 x 2 düym", en: "5 x 2 x 2 in", ru: "5 x 2 x 2 дюйма" },
    pack50: { az: "50 ədəd / qutu", en: "50 pcs / CTN", ru: "50 шт. / коробка" },
    pack135: { az: "135 ədəd / qutu", en: "135 pcs / CTN", ru: "135 шт. / коробка" },
    badge50: { az: "Qutu · 50 ədəd", en: "CTN · 50 pcs", ru: "Коробка · 50 шт." },
    badge135: { az: "Qutu · 135 ədəd", en: "CTN · 135 pcs", ru: "Коробка · 135 шт." },
    videoFallback: {
      az: "Brauzeriniz video təqdimatını dəstəkləmir.",
      en: "Your browser does not support the video.",
      ru: "Ваш браузер не поддерживает видео.",
    },
  };

  // Öz başlıq tərcüməsi olmayan səhifələr üçün <title>
  var TITLES = {
    "index.html": {
      az: "EVERSHOP MMC - Sənaye Həlləri və Mühəndislik Xidmətləri",
      en: "EVERSHOP MMC - Industrial Solutions and Engineering Services",
      ru: "EVERSHOP MMC - Промышленные Решения и Инженерные Услуги",
    },
    "shop.html": {
      az: "Mağaza - Məhsul Kataloqu | EVERSHOP MMC",
      en: "Shop - Product Catalog | EVERSHOP MMC",
      ru: "Магазин - Каталог Продукции | EVERSHOP MMC",
    },
    "custom.html": {
      az: "Xüsusi Metal Konstruksiyalar - EVERSHOP",
      en: "Custom Fabricated Structures - EVERSHOP",
      ru: "Металлоконструкции на Заказ - EVERSHOP",
    },
    "engineering.html": {
      az: "EVERSHOP - Mühəndislik və Texniki Məsləhət",
      en: "EVERSHOP - Engineering & Technical Consulting",
      ru: "EVERSHOP - Инжиниринг и Технический Консалтинг",
    },
    "fabrication.html": {
      az: "EVERSHOP - Xüsusi Mühəndislik Həlləri və İstehsal",
      en: "EVERSHOP - Fabrication Custom-Engineered Solutions",
      ru: "EVERSHOP - Изготовление Инженерных Решений на Заказ",
    },
    "machined.html": {
      az: "Mexaniki Hissələr - Yüksək Dəqiqlikli İstehsal - EVERSHOP",
      en: "Machined Components - High Precision Manufacturing - EVERSHOP",
      ru: "Механические Детали - Высокоточное Производство - EVERSHOP",
    },
    "material.html": {
      az: "Xam Material və Hazır Komponentlər Təchizatı - EVERSHOP",
      en: "Raw Material & Finished Components Supply - EVERSHOP",
      ru: "Поставка Сырья и Готовых Компонентов - EVERSHOP",
    },
    "oem.html": {
      az: "Boru Dayaqları - EVERSHOP MMC",
      en: "Pipe Chocks - EVERSHOP MMC",
      ru: "Опоры для Труб - EVERSHOP MMC",
    },
    "packages.html": {
      az: "EVERSHOP - Açar Təhvil Modul Həllər",
      en: "EVERSHOP - Turnkey Modular Solutions",
      ru: "EVERSHOP - Модульные Решения под Ключ",
    },
    "parts.html": {
      az: "Yüksək Dəqiqlikli Emal - EVERSHOP",
      en: "High Precision Machining - EVERSHOP",
      ru: "Высокоточная Обработка - EVERSHOP",
    },
    "prototype.html": {
      az: "EVERSHOP - Tədqiqat və Prototip İstehsalı",
      en: "EVERSHOP - Research & Development",
      ru: "EVERSHOP - Исследования и Прототипирование",
    },
    "sealing.html": {
      az: "Kipləndirici Həllər - EVERSHOP",
      en: "Sealing Solutions - EVERSHOP",
      ru: "Уплотнительные Решения - EVERSHOP",
    },
    "static.html": {
      az: "Statik Avadanlıq Həlləri - EVERSHOP",
      en: "Static Equipment Solutions - EVERSHOP",
      ru: "Решения для Статического Оборудования - EVERSHOP",
    },
    "steel.html": {
      az: "Polad və Boru Aksesuarları - EVERSHOP MMC",
      en: "Steel & Piping Accessories - EVERSHOP MMC",
      ru: "Сталь и Трубная Арматура - EVERSHOP MMC",
    },
    "supply.html": {
      az: "Qlobal Strateji Tədarük - EVERSHOP",
      en: "Global Strategic Sourcing - EVERSHOP",
      ru: "Глобальные Стратегические Поставки - EVERSHOP",
    },
  };

  var LANGS = ["az", "en", "ru"];
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function currentLang() {
    var l = document.documentElement.lang;
    if (LANGS.indexOf(l) !== -1) return l;
    try {
      l = localStorage.getItem("preferredLanguage");
    } catch (e) {}
    return LANGS.indexOf(l) !== -1 ? l : "az";
  }

  function apply() {
    var lang = currentLang();
    var els = document.querySelectorAll("[data-i18n-common]");
    for (var i = 0; i < els.length; i++) {
      var entry = COMMON[els[i].getAttribute("data-i18n-common")];
      if (entry && entry[lang] && els[i].textContent !== entry[lang]) els[i].textContent = entry[lang];
    }
    if (TITLES[page] && TITLES[page][lang]) document.title = TITLES[page][lang];
  }

  window.EvershopCommonI18n = { apply: apply, t: function (k, l) { var e = COMMON[k]; return e ? e[l || currentLang()] : ""; } };

  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
