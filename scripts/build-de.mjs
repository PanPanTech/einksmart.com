import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { base, catalog, products, escape, media } from './site-templates.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = (path, html) => {
  const dest = resolve(root, path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
};

const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
const quoteDe = (model = '', intent = 'quote') =>
  `/de/kontakt.html?${new URLSearchParams({ model, intent })}#inquiry`;

const list = (items) =>
  `<ul class="feature-list">${items.map((v) => `<li>${v}</li>`).join('')}</ul>`;

const table = (rows) =>
  `<table class="spec-table"><tbody>${rows
    .map(([a, b]) => `<tr><th scope="row">${escape(a)}</th><td>${escape(b)}</td></tr>`)
    .join('')}</tbody></table>`;

const downloadDe = (slug) =>
  `<a class="btn secondary" data-analytics="file_download" href="/assets/datasheets/${slug}-en.pdf" download><img src="/assets/icons/download.svg" width="18" height="18" alt="" /> Datenblatt herunterladen (Englisch · PDF)</a>`;

function headerDe(active = '', enAlt = '/en/') {
  const nav = [
    ['', 'Start'],
    ['produkte.html', 'Produkte'],
    ['e-paper-digital-signage.html', 'Digital Signage'],
    ['blog/', 'Ratgeber'],
    ['kontakt.html', 'Kontakt'],
  ];
  return `<header class="site-header"><nav class="nav" aria-label="Hauptnavigation"><a class="brand" href="/de/"><img class="brand-logo" src="/assets/brand/header-lockup.svg" width="210" height="44" alt="einksmart" /></a><div class="nav-links" id="main-nav">${nav
    .map(
      ([url, label]) =>
        `<a${url === active ? ' class="active" aria-current="page"' : ''} href="/de/${url}">${label}</a>`
    )
    .join('')}</div><div class="nav-actions"><a class="lang-link" href="${enAlt}">EN</a><a class="btn teal" data-analytics="quote_click" data-placement="header" href="${quoteDe()}">Angebot anfragen</a><button class="nav-toggle" type="button" data-nav-toggle aria-controls="main-nav" aria-expanded="false" aria-label="Navigation umschalten" title="Navigation"><img src="/assets/icons/menu.svg" width="22" height="22" alt="" /></button></div></nav></header>`;
}

function footerDe() {
  return `<footer class="site-footer"><div class="container footer-grid"><div><a href="/de/" class="brand"><img class="brand-logo" src="/assets/brand/footer-lockup.svg" width="210" height="44" alt="einksmart" loading="lazy" /></a><p>Farbige E-Ink-Bilderrahmen, großformatige E-Paper-Displays und OEM-Integration.</p></div><div class="footer-links"><strong>Produkte</strong><a href="/de/produkte/canvas-a2-28-5.html">Canvas A2 · 28,5 Zoll</a><a href="/de/produkte/canvas-a1-40-5.html">Canvas A1 · 40,5 Zoll</a><a href="/de/produkte/canvas-a3-20-2.html">Canvas A3 · 20,2 Zoll</a><a href="/de/produkte/canvas-31-5.html">Canvas 31,5 Zoll (16:9)</a><a href="/de/produkte/e6-displaymodule.html">E6-Displaymodule mit TCON</a><a href="/de/produkte.html">Alle Formate im Vergleich</a></div><div class="footer-links"><strong>Ratgeber &amp; Rechtliches</strong><a href="/de/e-paper-digital-signage.html">Digital Signage mit E-Paper</a><a href="/de/blog/grosse-e-ink-displays-vergleich.html">Große E-Ink-Displays im Vergleich</a><a href="/de/blog/alternativen-zu-samsung-the-frame.html">Alternativen zu Samsung The Frame</a><a href="/de/blog/farbige-e-ink-bilderrahmen-2026.html">Farbige E-Ink-Bilderrahmen 2026</a><a href="/de/datenschutz.html">Datenschutz</a></div><div class="footer-contact"><strong>Kontakt</strong><a href="mailto:info@einksmart.com">info@einksmart.com</a><a href="https://wa.me/8613925118851" data-analytics="whatsapp_click" target="_blank" rel="noopener">WhatsApp +86 13925118851</a><span>Building A1, Yuexiu iPARK Yuegang Zhigu, Nansha District, Guangzhou, Guangdong Province, China</span></div></div><div class="container footer-brand-row" aria-label="PanPanTech Group brands"><a href="https://www.panpantechnology.com" target="_blank" rel="noopener">PanPanTech® · Group Site</a><a href="https://www.aieinksmart.com" target="_blank" rel="noopener">AiEInkSmart · Electronic Shelf Labels</a><a href="https://www.pyroglaux.com" target="_blank" rel="noopener">Pyroglaux · Footfall Analytics</a><a href="https://www.aiesl.com" target="_blank" rel="noopener">AiESL · Retail Data Platform</a></div><div class="container footer-legal"><span>© 2026 EinkSmart | Guangzhou PanPanTech Co., Ltd. Alle Rechte vorbehalten.</span><a href="/de/datenschutz.html">Datenschutz</a></div></footer>`;
}

function shellDe({
  path,
  title,
  description,
  main,
  active = 'produkte.html',
  model = '',
  schema = [],
  enUrl,
  zhUrl = '',
}) {
  const url = base + `/de/${path}`;
  const alternates = [
    `<link rel="alternate" hreflang="de" href="${url}" />`,
    enUrl ? `<link rel="alternate" hreflang="en" href="${base}${enUrl}" />` : '',
    zhUrl ? `<link rel="alternate" hreflang="zh-CN" href="${base}${zhUrl}" />` : '',
    enUrl ? `<link rel="alternate" hreflang="x-default" href="${base}${enUrl}" />` : '',
  ]
    .filter(Boolean)
    .join('');
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escape(title)}</title><meta name="description" content="${escape(description)}" />
<link rel="canonical" href="${url}" />${alternates}
<meta property="og:site_name" content="einksmart" /><meta property="og:type" content="website" /><meta property="og:title" content="${escape(title)}" /><meta property="og:description" content="${escape(description)}" /><meta property="og:url" content="${url}" /><meta property="og:image" content="${base}/assets/brand/og-share-lockup.png" /><meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/assets/brand/google-search-icon-512.png" sizes="512x512" type="image/png" /><link rel="icon" href="/favicon.ico" /><link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon-180.png" />
<link rel="stylesheet" href="/assets/styles.css" /><link rel="stylesheet" href="/assets/catalog.css" /><link rel="stylesheet" href="/assets/product-gallery.css" />
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script></head>
<body class="catalog-page"${model ? ` data-product-model="${model}"` : ''}>${headerDe(active, enUrl || '/en/')}<main id="main">${main}</main>${footerDe()}
<script src="/assets/analytics-config.js"></script><script src="/assets/analytics.js"></script><script src="/assets/site-config.js"></script><script src="/assets/site.js"></script><script src="/assets/product-gallery.js"></script></body></html>\n`;
}

function actionsDe(model = '', sample = false) {
  const waText = encodeURIComponent(
    `Guten Tag einksmart, ich interessiere mich für ${model || 'ein farbiges E-Paper-Display'} und möchte ein Angebot anfragen.`
  );
  return `<div class="product-actions"><a class="btn teal" data-analytics="${sample ? 'sample_request' : 'quote_click'}" data-model="${model}" data-intent="${sample ? 'sample' : 'quote'}" href="${quoteDe(model, sample ? 'sample' : 'quote')}">${sample ? 'Mustergerät anfragen' : 'Projektangebot anfordern'}</a><a class="btn secondary" href="https://wa.me/8613925118851?text=${waText}" data-analytics="whatsapp_click" data-model="${model}" target="_blank" rel="noopener">WhatsApp</a></div>`;
}

const commonNotesDe =
  'Das Panel benötigt keinen Strom, um ein unverändertes Bild zu halten. Steuerung und Funkverbindung verbrauchen bei Bildwechseln oder im Betrieb jedoch weiterhin Energie. Die Akkulaufzeit hängt von Firmware, Wechselhäufigkeit und Anbindung ab. Zertifizierungen, Gewährleistung und Softwareumfang werden für die jeweils bestellte Ausführung bestätigt.';

function faqDe(deliveryText) {
  return `<div class="faq"><details><summary>Kann ich ein einzelnes Mustergerät anfragen?</summary><p>${deliveryText}</p></details><details><summary>Enthält das Angebot Software, Versand und Einfuhrkosten?</summary><p>Wir erstellen ein aufgeschlüsseltes Angebot, das Hardware, optionale Software, Anpassungen und Versand getrennt ausweist. Fracht, Versicherung sowie Einfuhrabgaben (auch für Lieferungen in die Schweiz) sind nicht stillschweigend enthalten.</p></details><details><summary>Eignet sich das Display für Videos oder schnelle Bildfolgen?</summary><p>Nein. Reflektierendes farbiges E-Paper ist für Standbilder mit gelegentlichem Bildwechsel ausgelegt. Ein vollständiger Bildwechsel erfolgt mit sichtbarem Flackern in mehreren Sekunden.</p></details><details><summary>Sind zentrale Geräteverwaltung, Zeitpläne oder eine API standardmäßig enthalten?</summary><p>Nein. Zentrale Geräteverwaltung (CMS), zeitgesteuerter Bildwechsel, Gerätegruppen und eine Anbindung über API oder SDK sind projektbezogene Optionen und werden nur nach erfolgreicher Demonstration und schriftlicher Vereinbarung geliefert.</p></details></div>`;
}

// German localized specs for the 4 large-format products
const deLargeProducts = [
  {
    slug: 'canvas-a2-28-5',
    dePath: 'produkte/canvas-a2-28-5.html',
    enPath: '/en/products/canvas-a2-28-5.html',
    zhPath: '/zh-cn/products/canvas-a2-28-5.html',
    title: 'Canvas A2 – E-Paper-Display mit 28,5 Zoll im Hochformat',
    description:
      'Planen Sie ein digitales Plakat im A2-Format? Vergleichen Sie Bildfläche, Gehäusemaße und Stromversorgung. Fragen Sie ein Mustergerät an.',
    h1: 'Canvas A2 – farbiges E-Paper-Display für Plakate im Hochformat',
    eyebrow: 'Komplettgerät im DIN-A2-Format · AES-2850V',
    lead: 'Reflektierendes Farbdisplay mit E Ink Spectra 6 (28,5 Zoll) als Ersatz für selten gewechselte Druckplakate in Hotels, Galerien und im Handel. Komplettgerät und Open-Cell-Panel zur Integration werden getrennt angeboten.',
    sizeDe: '28,5 Zoll',
    resDe: '2 160 × 3 060',
    ratioDe: '1:√2 (wie DIN A2)',
    ppiDe: '131 ppi',
    areaDe: '418,00 × 592,17 mm',
    dimsDe: '458 × 632,2 × 29 mm (Referenzausführung)',
    powerDe: 'Je nach Ausführung mit externem Akkupack oder im Netzbetrieb',
    updatesDe: 'Bildwechsel aus der Ferne; Ablauf wird mit der vorgesehenen Projektfirmware bestätigt',
    statusDe: 'Mustergerät / Projektangebot',
    sample: true,
    deliveryDe:
      'Für eine Anfrage sind weder eine Mindestbestellmenge noch ein Vertriebsvertrag erforderlich. Fragen Sie die Verfügbarkeit eines Mustergeräts, die gewünschte Ausführung und die Lieferzeit für Ihr Zielland an.',
    mountingDe:
      'Die aktive Bildfläche (418,00 × 592,17 mm) entspricht nahezu einem DIN-A2-Blatt (420 × 594 mm), die Außenmaße des Gehäuses liegen in der Referenzausführung jedoch bei 458 × 632,2 × 29 mm. Prüfen Sie vor der Wand- oder Nischenmontage stets die Maßzeichnung, Befestigungspunkte und die Lage der Stromversorgung.',
    includedDe: [
      '28,5-Zoll-Display mit E Ink Spectra 6 und integrierter Steuerung',
      'Metallgehäuse in der Komplettgerät-Ausführung',
      'Stromversorgung und Montageumfang wie im Angebot aufgeführt',
      'Softwareumfang wird getrennt vereinbart',
    ],
    optionsDe: [
      'Optional erhältliches Deckglas mit Anti-Glare-Oberfläche (AG)',
      'Externer Akkupack oder Netzbetrieb je nach Einsatzort',
      'Gehäuseoberfläche und kundenspezifisches Branding',
      'Zentrale Geräteverwaltung (CMS), zeitgesteuerter Bildwechsel, Gerätegruppen oder API-Anbindung nach Demonstration',
    ],
  },
  {
    slug: 'canvas-a1-40-5',
    dePath: 'produkte/canvas-a1-40-5.html',
    enPath: '/en/products/canvas-a1-40-5.html',
    zhPath: '/zh-cn/products/canvas-a1-40-5.html',
    title: 'Canvas A1 – großes E-Paper-Display mit 40,5 Zoll',
    description:
      'Für großformatige Plakate im Hochformat: Prüfen Sie die aktive Fläche und die Maße des Gehäuses. Fordern Sie ein Projektangebot an.',
    h1: 'Canvas A1 – farbiges E-Paper-Display mit 40,5 Zoll',
    eyebrow: 'Komplettgerät im DIN-A1-Format · AES-4050V',
    lead: 'Großformatiges, reflektierendes Farbdisplay mit E Ink Spectra 6 (40,5 Zoll) für digitale Plakate im Hochformat an Empfangs-, Galerie- und Handelsflächen. Komplettgerät und Open-Cell-Panel mit TCON werden getrennt spezifiziert.',
    sizeDe: '40,5 Zoll',
    resDe: '3 060 × 4 320',
    ratioDe: '1:√2 (wie DIN A1)',
    ppiDe: '131 ppi',
    areaDe: '594,56 × 839,38 mm',
    dimsDe: '616,2 × 916,2 × 29 mm (Referenzausführung)',
    powerDe: 'Je nach Ausführung mit externem Akkupack oder im Netzbetrieb',
    updatesDe: 'Projektfirmware und Ablauf für den Bildwechsel werden bei der Demonstration abgestimmt',
    statusDe: 'Projektangebot',
    sample: false,
    deliveryDe:
      'Projektangebot auf Anfrage. Fragen Sie aktuelle Musterverfügbarkeit, Gehäuseausführung, Stromversorgung sowie Versand- und Einfuhrbedingungen für Ihr Zielland an.',
    mountingDe:
      'Die aktive Fläche (594,56 × 839,38 mm) entspricht dem Seitenverhältnis von DIN A1; das Referenzgehäuse misst 616,2 × 916,2 × 29 mm. Fordern Sie vor der Planung von Wandhalterungen oder Einbaunischen die aktuelle Maßzeichnung an. Das Standardgerät ist für Innenräume ausgelegt.',
    includedDe: [
      '40,5-Zoll-Display mit E Ink Spectra 6 und Steuerung',
      'Metallgehäuse in der Komplettgerät-Ausführung',
      'Stromversorgung, Montage- und Softwareumfang gemäß aufgeschlüsseltem Angebot',
    ],
    optionsDe: [
      'Optional erhältliches reflexminderndes Deckglas (AG)',
      'Gehäuse-Branding und projektspezifische Wand- oder Standmontage',
      'Demonstrationsgeprüfte CMS-, Gruppen- oder API-Anbindung',
    ],
  },
  {
    slug: 'canvas-a3-20-2',
    dePath: 'produkte/canvas-a3-20-2.html',
    enPath: '/en/products/canvas-a3-20-2.html',
    zhPath: '/zh-cn/products/canvas-a3-20-2.html',
    title: 'Canvas A3 – E-Paper-Display mit 20,2 Zoll für den Empfang',
    description:
      'Für Hinweise am Empfang oder vor dem Aufzug: Prüfen Sie die Gehäusemaße. Fragen Sie ein Mustergerät an und klären Sie die Lieferzeit für die Serie.',
    h1: 'Canvas A3 – digitales Plakat für Empfang und Aufzugsvorraum',
    eyebrow: 'Komplettgerät im DIN-A3-Format · AES-2020V',
    lead: 'Kompaktes E-Paper-Display im DIN-A3-Seitenverhältnis (20,2 Zoll) für Aushänge, Speisekarten und Hinweise am Empfang, die ohne Hintergrundbeleuchtung auskommen. Komplettgerät und Displaymodul mit integriertem TCON werden getrennt angeboten.',
    sizeDe: '20,2 Zoll',
    resDe: '1 530 × 2 160',
    ratioDe: '1:√2 (wie DIN A3)',
    ppiDe: '131 ppi',
    areaDe: '297,28 × 419,69 mm',
    dimsDe: '375,6 × 480,2 × 29 mm (Referenzausführung)',
    powerDe: 'Je nach Ausführung mit externem Akkupack oder im Netzbetrieb',
    updatesDe: 'Projektfirmware und Bildwechsel-Ablauf werden bei der Demonstration bestätigt',
    statusDe: 'Mustergerät; Serienzeitplan auf Anfrage',
    sample: true,
    deliveryDe:
      'Ein Mustergerät zur Bewertung kann angefragt werden. Da sich Angaben zum Serienanlauf je nach Quelle unterscheiden, klären Sie die aktuelle Serienverfügbarkeit bitte vor einer Rollout-Planung.',
    mountingDe:
      'Aktive Bildfläche 297,28 × 419,69 mm; Referenzgehäuse 375,6 × 480,2 × 29 mm. Klären Sie vor der Bestellung die Maßzeichnung, Befestigungsart und Zugänglichkeit der Stromversorgung.',
    includedDe: [
      '20,2-Zoll-Display mit E Ink Spectra 6 und Steuerung',
      'Metallgehäuse in der Komplettgerät-Ausführung',
      'Stromversorgung, Software- und Montageumfang gemäß Angebot',
    ],
    optionsDe: [
      'Optional erhältliches Deckglas mit Anti-Glare-Oberfläche (AG)',
      'Gehäuse-Branding und projektspezifische Montage',
      'Demonstrationsgeprüfte CMS- oder API-Integration',
    ],
  },
  {
    slug: 'canvas-31-5',
    dePath: 'produkte/canvas-31-5.html',
    enPath: '/en/products/canvas-31-5.html',
    zhPath: '/zh-cn/products/canvas-31-5.html',
    title: 'Canvas 31,5 Zoll – E-Paper-Display im Querformat',
    description:
      'Digitale Infotafel im Format 16:9 für Besprechungsräume und Foyers. Vergleichen Sie Maße und Auflösung und prüfen Sie den Ablauf beim Bildwechsel.',
    h1: 'Canvas mit 31,5 Zoll – digitale Infotafel im Querformat (16:9)',
    eyebrow: 'Komplettgerät im Querformat (16:9) · AES-3150V',
    lead: 'Großformatige digitale Infotafel im Querformat (31,5 Zoll, 16:9) mit E Ink Spectra 6 für Foyers, Handel und Besprechungsräume. Prüfen Sie Schriftgrößen und Leseabstand idealerweise direkt mit Ihren eigenen Inhalten.',
    sizeDe: '31,5 Zoll',
    resDe: '2 560 × 1 440',
    ratioDe: '16:9 (Querformat)',
    ppiDe: '93 ppi',
    areaDe: '696,32 × 391,68 mm',
    dimsDe: '730,2 × 428 × 20,9 mm (Referenzausführung)',
    powerDe: 'Je nach Ausführung mit externem Akkupack oder im Netzbetrieb',
    updatesDe: 'Bildwechsel aus der Ferne; Ablauf wird mit der vorgesehenen Projektfirmware bestätigt',
    statusDe: 'Mustergerät / Projektangebot',
    sample: true,
    deliveryDe:
      'Projektangebot auf Anfrage. Lagerbestand, Musterverfügbarkeit und Lieferzeit werden für die gewählte Ausführung bestätigt; es wird kein unverbindlicher fixer Versandtermin impliziert.',
    mountingDe:
      'Natives 16:9-Querformat (aktive Fläche 696,32 × 391,68 mm; Referenzgehäuse 730,2 × 428 × 20,9 mm). Prüfen Sie vor Freigabe der Halterung den Wandabstand, die Kabel- oder Akkuführung sowie den Leseabstand bei 93 ppi.',
    includedDe: [
      '31,5-Zoll-Display mit E Ink Spectra 6 und Steuerung',
      'Metallgehäuse in der Komplettgerät-Ausführung',
      'Stromversorgung und Montagepaket wie im Angebot ausgewiesen',
      'Softwareumfang wird getrennt vereinbart',
    ],
    optionsDe: [
      'Optional erhältliches Deckglas mit Anti-Glare-Oberfläche (AG)',
      'Wandhalterung oder freistehender Standfuß',
      'Gehäuseoberfläche und Branding',
      'Zentrale Geräteverwaltung, Zeitpläne, Gruppen oder API-Anbindung nach Demonstration',
    ],
  },
];

// 1. Generate the 4 German large-format product pages (A2, A1, A3, 31.5)
for (const dp of deLargeProducts) {
  const p = bySlug[dp.slug];
  const specRowsDe = [
    ['Modellcode', p.model],
    ['Displaytechnologie', 'Reflektierendes Farbdisplay mit E Ink Spectra 6 (6 Farbpigmente)'],
    ['Bildschirmdiagonale', dp.sizeDe],
    ['Auflösung', dp.resDe],
    ['Seitenverhältnis', dp.ratioDe],
    ['Pixeldichte', dp.ppiDe],
    ['Aktive Bildfläche (B × H)', dp.areaDe],
    ['Gehäusemaße (B × H × T)', dp.dimsDe],
    ['Stromversorgung', dp.powerDe],
    ['Bildwechsel', dp.updatesDe],
  ];
  const crumbs = `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/de/">Start</a><span aria-hidden="true">/</span><a href="/de/produkte.html">Produkte</a><span aria-hidden="true">/</span><span>${escape(dp.sizeDe)}</span></nav>`;
  const main = `<section class="product-intro"><div class="container">${crumbs}<span class="eyebrow">${escape(dp.eyebrow)}</span><h1>${escape(dp.h1)}</h1><p class="product-lead">${escape(dp.lead)}</p></div></section>
<section class="section product-overview"><div class="container detail-grid">${media(p, 'en')}<div class="product-summary"><div class="quick-specs"><div><strong>${escape(dp.sizeDe)}</strong><span>Diagonale</span></div><div><strong>${escape(dp.ppiDe)}</strong><span>${escape(dp.resDe)}</span></div><div><strong>${escape(dp.ratioDe)}</strong><span>Verhältnis</span></div></div><h2>Passende Ausführung vorab prüfen.</h2><p class="product-status">${escape(dp.statusDe)}</p><p>${escape(dp.deliveryDe)}</p><p class="price-note">${dp.sample ? 'Angebot für ein Mustergerät anfordern' : 'Projektangebot anfordern'} · Hardware, Optionen und Versand werden getrennt ausgewiesen.</p>${actionsDe(p.model, dp.sample)}<div class="download-row">${downloadDe(p.slug)}</div><a class="text-link" href="/de/produkte.html#compare">Alle Formate im Vergleich</a></div></div></section>
<section class="section alt"><div class="container detail-grid"><div><div class="section-head"><h2>Technische Eckdaten</h2></div>${table(specRowsDe)}</div><div><h2>Abmessungen &amp; Montage</h2><p>${escape(dp.mountingDe)}</p><h3>Lieferumfang der Komplettgerät-Ausführung</h3>${list(dp.includedDe)}<h3>Projektoptionen</h3>${list(dp.optionsDe)}</div></div></section>
<section class="section"><div class="container"><div class="section-head"><h2>Vor Ihrer Muster- oder Projektanfrage</h2><p>${commonNotesDe}</p></div>${faqDe(dp.deliveryDe)}<div class="conversion-band"><div><h2>Beschreiben Sie uns Ihren Einsatzort.</h2><p>Wir klären mit Ihnen Modell, Stückzahl, Lieferland (DE, AT, CH oder weltweit) und den genauen Lieferumfang.</p></div>${actionsDe(p.model, dp.sample)}</div></div></section>`;

  const productSchema = {
    '@type': 'Product',
    '@id': `${base}/de/${dp.dePath}#product`,
    name: dp.h1,
    model: p.model,
    sku: p.model,
    brand: { '@type': 'Brand', name: 'einksmart' },
    description: dp.description,
    url: `${base}/de/${dp.dePath}`,
    additionalProperty: specRowsDe.map(([name, value]) => ({
      '@type': 'PropertyValue',
      name,
      value,
    })),
  };
  if (p.image) productSchema.image = (p.gallery || [{ src: p.image }]).map((item) => base + item.src);

  output(
    `de/${dp.dePath}`,
    shellDe({
      path: dp.dePath,
      title: dp.title,
      description: dp.description,
      main,
      model: p.model,
      enUrl: dp.enPath,
      zhUrl: dp.zhPath,
      schema: [
        productSchema,
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Produkte', item: `${base}/de/produkte.html` },
            { '@type': 'ListItem', position: 2, name: dp.h1, item: `${base}/de/${dp.dePath}` },
          ],
        },
      ],
    })
  );
}

// 2. Generate M: E6-Displaymodule mit TCON (/de/produkte/e6-displaymodule.html)
{
  const mPath = 'produkte/e6-displaymodule.html';
  const mTitle = 'E6-Displaymodule mit TCON für A1, A2 und A3 | einksmart';
  const mDesc =
    'Für OEMs und Integratoren: Prüfen Sie Panel, TCON und Lieferumfang. Klären Sie vorab, welche Steuerung und Stromversorgung Sie benötigen.';
  const mH1 = 'E6-Displaymodule mit TCON zur Integration in eigene Geräte';
  const moduleRows = [
    ['A1 · 40,5 Zoll', 'LP405A6NW01', '3 060 × 4 320 · 131 ppi', '594,56 × 839,38 mm', 'Passender TCON'],
    ['A2 · 28,5 Zoll', 'LP285A6NW01', '2 160 × 3 060 · 131 ppi', '418,00 × 592,17 mm', 'Passender TCON'],
    ['A3 · 20,2 Zoll', 'Artikelnummer auf Anfrage', '1 530 × 2 160 · 131 ppi', '297,28 × 419,69 mm', 'Integrierter TCON'],
  ];
  const mMain = `<section class="product-intro"><div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/de/">Start</a><span aria-hidden="true">/</span><a href="/de/produkte.html">Produkte</a><span aria-hidden="true">/</span><span>E6-Displaymodule</span></nav><span class="eyebrow">OEM / Systemintegration · E6-PANEL-MODULES</span><h1>${mH1}</h1><p class="product-lead">E-Paper-Panel ohne Gehäuse (Open-Cell-Panel) mit passendem Timing-Controller (TCON) für Rahmenhersteller und Display-Integratoren. Gehäuse, Systemsteuerung, Stromversorgung und Software sind nicht enthalten.</p></div></section>
<section class="section product-overview"><div class="container detail-grid"><figure class="product-media"><img src="/assets/blog/e-ink-display-module-bare-panel.jpg" width="1200" height="1000" alt="Open-Cell-E-Paper-Panel ohne Gehäuse als Referenzbild" /><figcaption>Referenzbild eines Open-Cell-Panels. Prüfen Sie vor der Konstruktion stets die exakte Panel-Nummer, Steckverbinder und Steuerung.</figcaption></figure><div><h2>Lieferumfang und zusätzlich erforderliche Komponenten.</h2><p>Das Modulangebot umfasst das Open-Cell-Panel mit E Ink Spectra 6 und den passenden TCON. Ein TCON steuert die Waveform des Glases – er ist <strong>kein</strong> WLAN-Player und kein kompletter Signage-Rechner.</p><h3>Lieferumfang</h3>${list([
    'E-Paper-Panel ohne Gehäuse (Open-Cell-Panel) mit passendem TCON (bei A3 integriert)',
    'Muster, Lagerbestand und Serienmengen werden je nach Format bestätigt',
    'Maßzeichnungen und Schnittstellendokumentation auf Anfrage (teilweise mit NDA)',
  ])}<h3>Zusätzlich erforderlich (bauseits / durch den Integrator)</h3>${list([
    'Mechanischer Träger, Schutzglas und Gehäuse mit geeigneten Einbautoleranzen',
    'Host-Controller (MCU/SoC), passende Firmware und Bildübertragung (WLAN/LAN/etc.)',
    'Stromversorgung und Schutzverpackung für den Transport',
  ])}<div class="product-actions"><a class="btn teal" data-analytics="quote_click" data-model="E6-PANEL-MODULES" data-intent="integration" href="${quoteDe('E6-PANEL-MODULES', 'integration')}">Muster für die Integration anfragen</a><a class="btn secondary" href="https://wa.me/8613925118851?text=${encodeURIComponent('Guten Tag einksmart, ich interessiere mich für E6-Displaymodule mit TCON (LP405A6NW01 / LP285A6NW01 / A3).')}" data-analytics="whatsapp_click" data-model="E6-PANEL-MODULES" target="_blank" rel="noopener">WhatsApp</a></div><div class="download-row">${downloadDe('e6-panel-modules')}</div></div></div></section>
<section class="section alt"><div class="container"><div class="section-head"><h2>Verfügbare Panel-Formate</h2><p>Die folgenden Angaben betreffen die reine Bildfläche der Open-Cell-Panels und entsprechen keinen Komplettgerät-Maßen.</p></div><div class="table-scroll" tabindex="0" role="region" aria-label="Vergleich der E6-Displaymodule"><table class="spec-table"><thead><tr><th>Format</th><th>Panel-Modell</th><th>Auflösung</th><th>Aktive Bildfläche</th><th>TCON</th></tr></thead><tbody>${moduleRows
    .map((r) => `<tr>${r.map((v) => `<td>${escape(v)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div><p class="section-note">Sie möchten lieber ein anschlussfertiges Komplettgerät im Metallgehäuse oder ein OEM-Einbaumodul für eigene Bilderrahmen? Vergleichen Sie alle Lieferformen auf unserer <a class="text-link" href="/de/produkte.html">Produktübersicht</a>.</p></div></section>`;

  output(
    `de/${mPath}`,
    shellDe({
      path: mPath,
      title: mTitle,
      description: mDesc,
      main: mMain,
      model: 'E6-PANEL-MODULES',
      enUrl: '/en/products/e6-panel-modules.html',
      zhUrl: '/zh-cn/products/e6-panel-modules.html',
      schema: [
        { '@type': 'CollectionPage', name: mTitle, url: `${base}/de/${mPath}` },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Produkte', item: `${base}/de/produkte.html` },
            { '@type': 'ListItem', position: 2, name: mH1, item: `${base}/de/${mPath}` },
          ],
        },
      ],
    })
  );
}

// 3. Generate P: Produktübersicht (/de/produkte.html)
{
  const pPath = 'produkte.html';
  const pTitle = 'Canvas im Vergleich: E-Paper-Displays und Bilderrahmen';
  const pDesc =
    'Hochformat oder Querformat? Vergleichen Sie Bildschirmdiagonale, Bildfläche und Stromversorgung. Finden Sie das passende Gerät oder Einbaumodul.';
  const pH1 = 'Canvas im Vergleich: Welches Format passt zu Ihrem Projekt?';

  const largeCards = deLargeProducts
    .map((dp) => {
      const p = bySlug[dp.slug];
      return `<article class="product-card"><figure class="product-media compact"><img src="${p.image}" alt="${escape(dp.h1)}" loading="lazy" width="1200" height="1000" /></figure><div class="product-card-body"><span class="product-type">${escape(dp.eyebrow.split(' · ')[0])}</span><h3><a data-model="${p.model}" href="/de/${dp.dePath}">Canvas ${dp.slug.includes('31-5') ? '31,5 Zoll' : dp.slug.includes('a2') ? 'A2 · 28,5 Zoll' : dp.slug.includes('a1') ? 'A1 · 40,5 Zoll' : 'A3 · 20,2 Zoll'}</a></h3><p class="model-code">${p.model}</p><span class="product-status">${escape(dp.statusDe)}</span><p>${escape(dp.areaDe)} · ${escape(dp.ratioDe)}</p><div class="product-card-spec">${escape(dp.resDe)} · ${escape(dp.ppiDe)}</div><a class="text-link" data-model="${p.model}" href="/de/${dp.dePath}">Technische Details ansehen <span aria-hidden="true">→</span></a></div></article>`;
    })
    .join('');

  const pMain = `<section class="catalog-intro"><div class="container"><span class="eyebrow">einksmart / Canvas</span><h1>${pH1}</h1><p class="product-lead">Komplettgeräte im DIN-A-Hochformat und 16:9-Querformat, OEM-Einbaumodule für eigene Bilderrahmen sowie E6-Open-Cell-Panels mit TCON. Klären Sie vor der Anfrage, welche Lieferform Ihr Projekt benötigt.</p><div class="product-actions"><a class="btn teal" href="#grossformat">Großformatige Displays</a><a class="btn secondary" data-analytics="quote_click" href="${quoteDe()}">Projektangebot anfordern</a><a class="text-link" href="#compare">Direktvergleich</a><a class="text-link" href="/de/e-paper-digital-signage.html">Digital Signage nach Einsatzort</a></div></div></section>
<section class="section catalog-models" id="grossformat"><div class="container"><div class="section-head"><h2>Großformatige E-Paper-Displays (Komplettgeräte)</h2><p>Reflektierende Farbdisplays mit E Ink Spectra 6 – ohne Hintergrundbeleuchtung, für Plakate, Infotafeln und Ausstellungen.</p></div><div class="catalog-grid">${largeCards}</div>
<div class="module-entry"><div><span class="eyebrow">OEM / Systemintegration</span><h2>E6-Displaymodule mit TCON (A1, A2, A3)</h2><p>Open-Cell-Panel mit passendem Timing-Controller für Hersteller und Integratoren mit eigenem Gehäuse, Host-Controller und eigener Software.</p></div><a class="btn secondary" href="/de/produkte/e6-displaymodule.html">Displaymodule ansehen</a></div>
<div class="module-entry"><div><span class="eyebrow">Bilderrahmen &amp; OEM-Einbaumodule (13,3″ / 10,1″)</span><h2>Canvas 13,3 CNC &amp; OEM-Einbaumodul für Bilderrahmen</h2><p>Für Kunstwände und Rahmenmarken: digitaler Kunstrahmen mit CNC-gefrästem Aluminiumgehäuse (AES-1330CNC) oder 16 mm dünnes OEM-Einbaumodul ohne Zierrahmen (AES-1330V) mit WLAN-Bildübertragung und TF-Karten-Import.</p></div><a class="btn secondary" data-analytics="sample_request" data-model="AES-1330CNC" href="${quoteDe('AES-1330CNC', 'sample')}">Mustergerät anfragen</a></div></div></section>
<section class="section alt" id="compare"><div class="container"><div class="section-head"><h2>Abmessungen, Auflösung und Lieferform im Vergleich</h2><p>Ein Komplettgerät, ein OEM-Einbaumodul und ein Open-Cell-Panel lösen unterschiedliche Aufgaben. Vergleichen Sie die Kernwerte vor der Anfrage.</p></div><div class="table-scroll" tabindex="0" role="region" aria-label="Produktvergleich"><table class="spec-table comparison-table"><thead><tr><th>Modell</th><th>Lieferform</th><th>Auflösung · Bildfläche</th><th>Stromversorgung</th><th>Nächster Schritt</th></tr></thead><tbody>
<tr><th scope="row"><a href="/de/produkte/canvas-a3-20-2.html">Canvas A3 · 20,2 Zoll</a><small>AES-2020V</small></th><td>Komplettgerät (Hochformat 1:√2)</td><td>1 530 × 2 160 · 131 ppi<br />297,28 × 419,69 mm</td><td>Externer Akkupack oder Netzbetrieb</td><td><a class="text-link" data-analytics="sample_request" data-model="AES-2020V" href="${quoteDe('AES-2020V', 'sample')}">Mustergerät anfragen</a></td></tr>
<tr><th scope="row"><a href="/de/produkte/canvas-a2-28-5.html">Canvas A2 · 28,5 Zoll</a><small>AES-2850V</small></th><td>Komplettgerät (Hochformat 1:√2)</td><td>2 160 × 3 060 · 131 ppi<br />418,00 × 592,17 mm</td><td>Externer Akkupack oder Netzbetrieb</td><td><a class="text-link" data-analytics="quote_click" data-model="AES-2850V" href="${quoteDe('AES-2850V', 'quote')}">Projektangebot</a></td></tr>
<tr><th scope="row"><a href="/de/produkte/canvas-31-5.html">Canvas 31,5 Zoll</a><small>AES-3150V</small></th><td>Komplettgerät (Querformat 16:9)</td><td>2 560 × 1 440 · 93 ppi<br />696,32 × 391,68 mm</td><td>Externer Akkupack oder Netzbetrieb</td><td><a class="text-link" data-analytics="quote_click" data-model="AES-3150V" href="${quoteDe('AES-3150V', 'quote')}">Projektangebot</a></td></tr>
<tr><th scope="row"><a href="/de/produkte/canvas-a1-40-5.html">Canvas A1 · 40,5 Zoll</a><small>AES-4050V</small></th><td>Komplettgerät (Hochformat 1:√2)</td><td>3 060 × 4 320 · 131 ppi<br />594,56 × 839,38 mm</td><td>Externer Akkupack oder Netzbetrieb</td><td><a class="text-link" data-analytics="quote_click" data-model="AES-4050V" href="${quoteDe('AES-4050V', 'quote')}">Projektangebot</a></td></tr>
<tr><th scope="row"><a href="/de/produkte/e6-displaymodule.html">E6-Displaymodule + TCON</a><small>E6-PANEL-MODULES</small></th><td>Open-Cell-Panel + TCON (OEM)</td><td>A3 / A2 / A1 · 131 ppi</td><td>Kundenseitige Steuerung &amp; Versorgung</td><td><a class="text-link" data-analytics="quote_click" data-model="E6-PANEL-MODULES" href="${quoteDe('E6-PANEL-MODULES', 'integration')}">Integration anfragen</a></td></tr>
<tr><th scope="row"><a href="/en/products/canvas-13-3-cnc.html">Canvas 13,3 CNC (EN)</a><small>AES-1330CNC</small></th><td>Kunstrahmen (Alugehäuse)</td><td>1 600 × 1 200 · 150 ppi<br />202,8 × 270,4 mm</td><td>5 000 mAh Akku (Option 10 000 mAh)</td><td><a class="text-link" data-analytics="sample_request" data-model="AES-1330CNC" href="${quoteDe('AES-1330CNC', 'sample')}">Mustergerät anfragen</a></td></tr>
<tr><th scope="row"><a href="/en/products/canvas-13-3-insert.html">Canvas 13,3 Einbaumodul (EN)</a><small>AES-1330V</small></th><td>OEM-Einbaumodul ohne Zierrahmen</td><td>1 600 × 1 200 · 150 ppi<br />202,8 × 270,4 mm</td><td>5 000 mAh Akku (Option 10 000 mAh)</td><td><a class="text-link" data-analytics="sample_request" data-model="AES-1330V" href="${quoteDe('AES-1330V', 'sample')}">Mustergerät anfragen</a></td></tr>
</tbody></table></div><p class="section-note">Alle weiteren Größen (7,5″ Kalender, Konferenz-Tischaufsteller, Bluetooth-Tags und 1,54″-Module) finden Sie im <a class="text-link" href="/en/product.html">vollständigen englischen Produktkatalog</a>.</p></div></section>
<section class="section"><div class="container"><div class="section-head"><h2>Vom Mustergerät bis zum Projekt-Rollout</h2></div><div class="delivery-steps"><div><strong>01</strong><h3>Auswählen</h3><p>Format, Lieferform, Inhalte und Montageort festlegen.</p></div><div><strong>02</strong><h3>Prüfen</h3><p>Eigene Motive auf einem Mustergerät bei realem Raumlicht testen.</p></div><div><strong>03</strong><h3>Spezifizieren</h3><p>Stückzahl, Softwareumfang, Lieferland und Gewährleistung klären.</p></div><div><strong>04</strong><h3>Ausrollen</h3><p>Produktion, Versand und Einfuhrbedingungen verbindlich abstimmen.</p></div></div><p class="section-note">${commonNotesDe}</p><div class="conversion-band"><div><h2>Noch unsicher bei Format oder Lieferform?</h2><p>Nennen Sie uns Einsatzort, gewünschte Größe und Lieferland – wir schlagen die passende Ausführung vor.</p></div>${actionsDe()}</div></div></section>`;

  output(
    `de/${pPath}`,
    shellDe({
      path: pPath,
      title: pTitle,
      description: pDesc,
      main: pMain,
      active: 'produkte.html',
      enUrl: '/en/product.html',
      zhUrl: '/zh-cn/product.html',
      schema: [
        { '@type': 'CollectionPage', name: pTitle, url: `${base}/de/${pPath}` },
      ],
    })
  );
}

// 4. Generate S: Digital Signage mit E-Paper (/de/e-paper-digital-signage.html)
{
  const sPath = 'e-paper-digital-signage.html';
  const sTitle = 'Digital Signage mit E-Paper für Hotels und Handel';
  const sDesc =
    'Für Aushänge, Speisekarten und Hinweise am Empfang: Prüfen Sie Lesbarkeit, Montage und Bildwechsel bei selten aktualisierten Inhalten.';
  const sH1 = 'Digital Signage mit E-Paper für statische Inhalte';

  const signageFaqs = [
    [
      'Kann Digital Signage mit farbigem E-Paper Videos oder Animationen abspielen?',
      'Nein. Farbiges E-Paper zeigt Standbilder und führt bei jedem Wechsel einen vollständigen Bildwechsel mit sichtbarem Flackern in mehreren Sekunden aus. Für Bewegtbilder oder schnelle Bildfolgen bleibt LCD die richtige Wahl.',
    ],
    [
      'Ist immer ein fest verlegtes Stromkabel erforderlich?',
      'Nicht zwingend. Das Panel benötigt keinen Strom, um ein unverändertes Bild zu halten. Kleinere Modelle arbeiten mit integriertem Akku; A3, A2, A1 und 31,5 Zoll werden je nach Ausführung mit externem Akkupack oder im Netzbetrieb geliefert.',
    ],
    [
      'Welche digitalen Bilderrahmen eignen sich für Empfang und Besprechungsräume?',
      'Für Empfangsbereiche und Aufzugsvorräume passen je nach Leseabstand Canvas A3 (20,2 Zoll) oder Canvas A2 (28,5 Zoll) im Hochformat; für breite Informationstafeln in Besprechungsräumen das Canvas 31,5 Zoll im 16:9-Querformat.',
    ],
    [
      'Wie wechselt eine Galerie oder ein Hotel die Bilder über mehrere Standorte?',
      'Das hängt von Modell und Projektfirmware ab: 13,3-Zoll-Rahmen unterstützen WLAN-Übertragung und TF-Karten-Import; große Displays nutzen einen projektbezogenen Bildwechsel-Ablauf. Zentrale Geräteverwaltung (CMS), Zeitpläne, Gerätegruppen und API-Anbindung sind optionale Projektpakete.',
    ],
  ];

  const sMain = `<section class="product-intro"><div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/de/">Start</a><span aria-hidden="true">/</span><span>Digital Signage mit E-Paper</span></nav><span class="eyebrow">Digital Signage · E Ink Spectra 6</span><h1>${sH1}</h1><p class="product-lead">Für Wände, die informieren sollen, ohne zu leuchten: Aushänge im Hotelfoyer, Speisekarten, Galeriehinweise und Plakate im Handel. Formate bis 40,5 Zoll (DIN A1) – als Mustergerät oder Projektangebot.</p>${actionsDe()}<p><a class="text-link" href="#einsatzorte">Nach Einsatzort wählen</a> · <a class="text-link" href="#vergleich">E-Paper vs. LCD</a></p></div></section>
<section class="section"><div class="container detail-grid"><div><h2>Wo Digital Signage mit E-Paper überzeugt</h2><p>Ein reflektierendes Farbdisplay mit E Ink Spectra 6 nutzt das vorhandene Umgebungslicht – genau wie gedrucktes Papier. Es leuchtet im Dunkeln nicht und eignet sich überall dort, wo Plakate, Speisekarten oder Hinweise täglich, wöchentlich oder saisonal wechseln und kein fest verlegtes Stromkabel gewünscht ist.</p><p>Für bewegte Werbung, Videos oder Live-Ticker ist E-Paper bewusst nicht gedacht. Vertiefende technische Einordnung finden Sie in unserem <a class="text-link" href="/de/blog/grosse-e-ink-displays-vergleich.html">Vergleich großer E-Ink-Displays</a>.</p></div><div><h3>Auf einen Blick</h3>${list([
    'Matte, papierähnliche Oberfläche mit sechs Farbpigmenten (E Ink Spectra 6), ohne Hintergrundbeleuchtung.',
    'Bistabiles Display: Das Panel benötigt keinen Strom, um ein unverändertes Bild zu halten; Steuerung und Funk verbrauchen beim Wechsel Energie.',
    'Vollständiger Bildwechsel mit sichtbarem Flackern: ausgelegt für Standbilder mit gelegentlichem Bildwechsel.',
    'Hochformat im Seitenverhältnis von DIN A3, A2 und A1 (1:√2) sowie 31,5 Zoll im 16:9-Querformat.',
    'Je nach Ausführung mit externem Akkupack oder im Netzbetrieb montierbar.',
  ])}</div></div></section>
<section class="section alt" id="einsatzorte"><div class="container"><div class="section-head"><h2>Passende Formate nach Einsatzort</h2><p>Wählen Sie zuerst Einsatzort, Leseabstand und Seitenverhältnis Ihrer bestehenden Vorlagen.</p></div><div class="catalog-grid">${deLargeProducts
    .map((dp) => {
      const p = bySlug[dp.slug];
      return `<article class="product-card"><figure class="product-media compact"><img src="${p.image}" alt="${escape(dp.h1)}" loading="lazy" width="1200" height="1000" /></figure><div class="product-card-body"><span class="product-type">${escape(dp.sizeDe)} · ${escape(dp.ratioDe)}</span><h3><a data-model="${p.model}" href="/de/${dp.dePath}">${escape(dp.h1.split(' – ')[0])}</a></h3><p class="model-code">${p.model}</p><p>${escape(dp.areaDe)} · ${escape(dp.ppiDe)}</p><a class="text-link" data-model="${p.model}" href="/de/${dp.dePath}">Spezifikationen ansehen →</a></div></article>`;
    })
    .join('')}</div></div></section>
<section class="section" id="vergleich"><div class="container"><div class="section-head"><h2>E-Paper-Display oder LCD für Digital Signage?</h2></div><div class="table-scroll" tabindex="0" role="region" aria-label="E-Paper vs LCD"><table class="spec-table comparison-table"><thead><tr><th>Kriterium</th><th>Farbiges E-Paper (Spectra 6)</th><th>LCD mit Hintergrundbeleuchtung</th></tr></thead><tbody>
<tr><th scope="row">Wirkung im Raum</th><td>Reflektierend, papierähnlich, leuchtet im Dunkeln nicht</td><td>Aktiv beleuchtet, wirkt als Bildschirm</td></tr>
<tr><th scope="row">Inhalte</th><td>Standbilder mit gelegentlichem Bildwechsel</td><td>Videos, Animationen, schnelle Bildfolgen</td></tr>
<tr><th scope="row">Stromversorgung an der Wand</th><td>Je nach Ausführung mit Akkupack oder Netzbetrieb</td><td>Dauerhafter Netzanschluss erforderlich</td></tr>
<tr><th scope="row">Tageslicht-Lesbarkeit</th><td>Bleibt bei starkem Umgebungslicht gut lesbar</td><td>Benötigt hohe Hintergrundhelligkeit</td></tr>
<tr><th scope="row">Typischer Einsatz</th><td>Hotelfoyer, Galerie, Empfang, Plakate, Schaufenster innen</td><td>Werbe-Loops, dynamische Menüs, Video-Wände</td></tr>
</tbody></table></div><p class="section-note">Hinweis für Schaufenster / Auslagen: Standard-A-Serien-Geräte sind für Innenräume (0–50 °C) ausgelegt; bei direkter Sonneneinstrahlung oder Außenmontage bitte vorab die thermischen Grenzen prüfen.</p></div></section>
<section class="section alt"><div class="container"><div class="section-head"><h2>Häufige Fragen zur Beschaffung</h2></div><div class="faq">${signageFaqs
    .map(([q, a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`)
    .join('')}</div><div class="conversion-band"><div><h2>Projekt oder Mustergerät besprechen?</h2><p>Senden Sie uns Einsatzort, gewünschtes Format und Lieferland – wir erstellen ein aufgeschlüsseltes Angebot (für die Schweiz auf Wunsch als Offerte).</p></div>${actionsDe()}</div></div></section>`;

  output(
    `de/${sPath}`,
    shellDe({
      path: sPath,
      title: sTitle,
      description: sDesc,
      main: sMain,
      active: 'e-paper-digital-signage.html',
      enUrl: '/en/e-ink-digital-signage.html',
      zhUrl: '/zh-cn/e-ink-digital-signage.html',
      schema: [
        { '@type': 'WebPage', name: sTitle, description: sDesc, url: `${base}/de/${sPath}`, inLanguage: 'de' },
        {
          '@type': 'FAQPage',
          mainEntity: signageFaqs.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ],
    })
  );
}

// 5. Generate K: Kontakt (/de/kontakt.html) — keeping exact form field names & option values!
{
  const kPath = 'kontakt.html';
  const kTitle = 'Mustergerät oder Projektangebot anfragen | einksmart';
  const kDesc =
    'Fragen Sie ein Mustergerät oder ein Angebot für Ihr Projekt an. Für den ersten Kontakt genügen Name und E-Mail-Adresse.';
  const kH1 = 'Angebot für ein Mustergerät oder ein Projekt anfragen';

  const opt = (value, label) => `<option value="${value}">${label}</option>`;
  const modelOptions = [
    opt('', 'Bitte bei der Auswahl helfen'),
    opt('AES-2850V', 'Canvas A2 · 28,5 Zoll · AES-2850V'),
    opt('AES-4050V', 'Canvas A1 · 40,5 Zoll · AES-4050V'),
    opt('AES-2020V', 'Canvas A3 · 20,2 Zoll · AES-2020V'),
    opt('AES-3150V', 'Canvas 31,5 Zoll (16:9) · AES-3150V'),
    opt('E6-PANEL-MODULES', 'E6-Displaymodule mit TCON (A1 / A2 / A3)'),
    opt('AES-1330CNC', 'Canvas 13,3 CNC (Alurahmen) · AES-1330CNC'),
    opt('AES-1330V', 'Canvas 13,3 OEM-Einbaumodul · AES-1330V'),
    opt('AES-1010V', 'Canvas 10,1 OEM-Einbaumodul · AES-1010V'),
    opt('AES-0750V', 'Canvas Calendar 7,5 · AES-0750V'),
    opt('AES-0730D6', 'Canvas Tischaufsteller 7,3 · 6-Farben · AES-0730D6'),
    opt('AES-0750D4', 'Canvas Tischaufsteller 7,5 · 4-Farben · AES-0750D4'),
    opt('AES-0589V', 'Canvas 5,89 Tag · AES-0589V'),
    opt('AES-0370V', 'Canvas 3,7 Badge / Magnet · AES-0370V'),
  ].join('');

  const formHtml = `<form class="form-panel" id="inquiry" data-inquiry-form method="post" action="https://inquiry.panpantechnology.com/api/inquiries"><div class="form-head"><p class="form-head-title">Nur Name und E-Mail-Adresse sind Pflichtfelder</p><p class="form-head-sub">Für eine Anfrage sind weder eine Mindestbestellmenge noch ein Vertriebsvertrag erforderlich. In der Regel antworten wir innerhalb eines Arbeitstags (Mo–Fr, UTC+8).</p><p class="form-prefill-note" data-prefill-note hidden></p></div><div class="form-grid"><label>Name *<input name="name" autocomplete="name" required maxlength="120" /></label><label>E-Mail-Adresse *<input name="email" type="email" autocomplete="email" required maxlength="254" /></label><label>Anliegen<select name="intent">${opt('quote', 'Projektangebot / Serie (CH: Offerte)')}${opt('sample', 'Angebot für ein Mustergerät')}${opt('integration', 'OEM-Einbaumodul / Open-Cell + TCON')}${opt('demo', 'Demonstration Bildwechsel / Firmware')}${opt('partner', 'Vertriebs- oder Projektpartnerschaft')}</select></label><label>Modell<select name="model">${modelOptions}</select></label><label>Stückzahl (optional)<input name="quantity" type="number" min="1" max="1000000" step="1" inputmode="numeric" placeholder="z. B. 1 Mustergerät oder 20 Stück" /></label><label>Einsatzbereich (optional)<select name="application">${opt('', 'Einsatzbereich wählen')}${opt('Hospitality', 'Hotel / Hotelfoyer')}${opt('Gallery / art', 'Galerie / Ausstellung / Kunst')}${opt('Retail signage', 'Handel / Digital Signage')}${opt('Education', 'Bildung / Campus')}${opt('OEM frame brand', 'Rahmenmarke / OEM-Einbau')}${opt('Panel integration', 'Display-Integration (Open-Cell + TCON)')}${opt('Other', 'Sonstiges')}</select></label><label class="full">Projektnotizen (optional)<textarea name="message" maxlength="3000" placeholder="Wandmaße, Innenraum/Auslage, gewünschtes Format, Lieferland (DE/AT/CH) oder Anforderungen an die Bildübertragung"></textarea></label><details class="form-optional full"><summary>Unternehmen, Lieferland oder WhatsApp ergänzen (optional)</summary><div class="form-grid form-optional-grid"><label>Unternehmen<input name="company" autocomplete="organization" maxlength="160" /></label><label>Lieferland / Region<input name="country" autocomplete="country-name" maxlength="100" placeholder="z. B. Deutschland, Österreich, Schweiz" /></label><label>Telefon / WhatsApp<input name="phone" type="tel" autocomplete="tel" maxlength="60" /></label></div></details><button class="btn teal full" type="submit">Anfrage senden</button></div><p class="inquiry-note">Ihre Anfrage geht direkt an unser Vertriebsteam bei Guangzhou PanPanTech Co., Ltd. und wird ausschließlich zur Bearbeitung verwendet. <a class="text-link" href="/de/datenschutz.html">Datenschutz</a></p><p class="inquiry-status" data-inquiry-status role="status" aria-live="polite" aria-atomic="true"></p><a class="text-link" data-email-fallback hidden href="mailto:info@einksmart.com">Stattdessen per E-Mail senden</a><noscript><p>Für das Online-Formular ist JavaScript erforderlich. Bitte schreiben Sie an <a href="mailto:info@einksmart.com">info@einksmart.com</a>.</p></noscript></form>`;

  const kMain = `<section class="product-intro"><div class="container"><span class="eyebrow">Kontakt · einksmart</span><h1>${kH1}</h1><p class="product-lead">Beschreiben Sie kurz Einsatzort, gewünschtes Format und Lieferland. Wir unterstützen Sie bei der Auswahl zwischen Komplettgerät, OEM-Einbaumodul und Open-Cell-Panel mit TCON.</p></div></section>
<section class="section product-overview"><div class="container split"><div><h2>Beginnen Sie mit der passenden Hardware.</h2><p>Einzelmuster, Projektmengen, OEM-Einbaumodule und Display-Integrationen sind willkommen. Für Anfragen aus der Schweiz erstellen wir gern eine Offerte mit getrennt ausgewiesenen Versand- und Lieferbedingungen.</p><div class="contact-quick-actions"><a class="btn secondary" href="https://wa.me/8613925118851?text=${encodeURIComponent('Guten Tag einksmart, ich möchte ein Mustergerät oder Projektangebot anfragen.')}" target="_blank" rel="noopener" data-analytics="whatsapp_click" data-placement="contact-page">Direkt per WhatsApp (+86 13925118851)</a></div><ol class="contact-steps"><li><strong>1. Ausführung klären</strong> — Komplettgerät, OEM-Einbaumodul oder Open-Cell-Panel + TCON passend zu Wand und Stromversorgung.</li><li><strong>2. Aufgeschlüsseltes Angebot</strong> — Hardware, optionale Software, Anpassungen und Versand getrennt ausgewiesen.</li><li><strong>3. Optionaler Motiv-Check</strong> — Prüfung Ihrer eigenen Bilder und des vollständigen Bildwechsels vor der Bestellung.</li></ol><div class="contact-list"><div class="contact-card"><span>E-Mail</span><a href="mailto:info@einksmart.com">info@einksmart.com</a></div><div class="contact-card"><span>WhatsApp</span><a class="text-link" href="https://wa.me/8613925118851" target="_blank" rel="noopener" data-analytics="whatsapp_click">+86 13925118851</a></div><div class="contact-card"><span>Standort (Hersteller / Versand)</span><p>Building A1, Yuexiu iPARK Yuegang Zhigu, Nansha District, Guangzhou, Guangdong Province, China</p></div></div><p><a class="text-link" href="/de/produkte.html#compare">Zuerst Modelle vergleichen</a></p></div>${formHtml}</div></section>
<section class="section alt"><div class="container"><div class="section-head"><h2>Häufige Fragen vor der Anfrage</h2></div>${faqDe('Für eine Anfrage sind weder eine Mindestbestellmenge noch ein Vertriebsvertrag erforderlich. Musterverfügbarkeit, Lieferzeit und Dokumentation werden für die gewählte Ausführung vor der Bestellung bestätigt.')}</div></section>`;

  output(
    `de/${kPath}`,
    shellDe({
      path: kPath,
      title: kTitle,
      description: kDesc,
      main: kMain,
      active: 'kontakt.html',
      enUrl: '/en/contact.html',
      zhUrl: '/zh-cn/contact.html',
      schema: [{ '@type': 'ContactPage', name: kTitle, url: `${base}/de/${kPath}`, inLanguage: 'de' }],
    })
  );
}

// 6. Generate D: Datenschutz (/de/datenschutz.html)
{
  const dPath = 'datenschutz.html';
  const dTitle = 'Datenschutzerklärung | einksmart';
  const dDesc =
    'Wie verarbeitet einksmart Daten aus Anfragen? Hinweise zu Formular, E-Mail, WhatsApp und Analyse sowie zu Berichtigung und Löschung.';
  const dMain = `<section class="product-intro"><div class="container"><h1>Datenschutzerklärung</h1></div></section>
<section class="section"><div class="container reading-width"><h2>Verantwortliche Stelle &amp; Zweck der Datenverarbeitung</h2><p>Verantwortlich für diese Website ist Guangzhou PanPanTech Co., Ltd. (Building A1, Yuexiu iPARK Yuegang Zhigu, Nansha District, Guangzhou, Guangdong Province, China). Wenn Sie uns über das Kontaktformular eine Anfrage senden, verarbeiten wir die von Ihnen angegebenen Kontakt- und Projektdaten, um Ihre Anfrage zu beantworten, Angebote zu erstellen und Rückfragen zu klären.</p><p>Formularanfragen werden über unseren zentralen Gruppen-Anfragedienst unter <code>inquiry.panpantechnology.com</code> übermittelt und außerhalb der EU/des EWR bzw. der Schweiz (u. a. in China) bearbeitet. Bitte übermitteln Sie über das Formular keine sensiblen personenbezogenen Daten und keine privaten Fotos.</p><h2>Besuchs-, Herkunfts- und Analysedaten</h2><p>Während Ihres Besuchs speichert der Browser im <code>sessionStorage</code> die Einstiegsseite, die verweisende Website sowie etwaige Kampagnenparameter, damit wir nachvollziehen können, welche Inhalte zu einer Anfrage geführt haben. Soweit Google Analytics (GA4) aktiv ist, erfassen wir Seitenaufrufe, Produktinteraktionen und Anfrage-Ereignisse. Namen, E-Mail-Adressen, Telefonnummern oder Freitextnachrichten aus dem Formular werden nicht als Analyse-Ereignisse übermittelt.</p><h2>E-Mail und WhatsApp</h2><p>Wenn Sie uns per E-Mail oder über einen WhatsApp-Link kontaktieren, öffnet sich der jeweilige Dienst und es gelten zusätzlich die Datenschutzbestimmungen des jeweiligen Anbieters.</p><h2>Auskunft, Berichtigung und Löschung</h2><p>Für Fragen zur Verarbeitung Ihrer Anfragedaten sowie für Anträge auf Auskunft, Berichtigung oder Löschung wenden Sie sich bitte direkt an <a class="text-link" href="mailto:info@einksmart.com">info@einksmart.com</a>.</p></div></section>`;

  output(
    `de/${dPath}`,
    shellDe({
      path: dPath,
      title: dTitle,
      description: dDesc,
      main: dMain,
      active: '',
      enUrl: '/en/privacy.html',
      zhUrl: '/zh-cn/privacy.html',
      schema: [{ '@type': 'WebPage', name: dTitle, url: `${base}/de/${dPath}`, inLanguage: 'de' }],
    })
  );
}

// 7. Generate H: Startseite (/de/index.html)
{
  const hTitle = 'E-Ink-Bilderrahmen und E-Paper-Displays | einksmart';
  const hDesc =
    'Für Galerien, Hotels und Unternehmen: Vergleichen Sie farbige E-Ink-Bilderrahmen, große E-Paper-Displays und Module für den Einbau.';
  const hMain = `<section class="hero" data-bg-key="heroEn"><div class="hero-inner"><div class="eyebrow">Farbiges E-Paper · E Ink Spectra 6</div><h1>Digitale Bilderrahmen und Displays mit farbigem E-Paper</h1><p class="hero-copy">Für Galerien, Hotels, Handel und Rahmenmarken: Vergleichen Sie Komplettgeräte im DIN-A3- bis DIN-A1-Format, 31,5-Zoll-Infotafeln, OEM-Einbaumodule und Open-Cell-Panels mit TCON.</p><div class="hero-actions"><a class="btn teal" data-analytics="quote_click" href="${quoteDe()}">Projektangebot anfordern</a><a class="btn secondary" href="/de/produkte.html">Formate vergleichen</a></div><div class="hero-facts"><div><strong>20,2–40,5 Zoll</strong><span>DIN A3, A2, A1 &amp; 31,5″ (16:9)</span></div><div><strong>Erst prüfen</strong><span>Eigene Motive auf Mustergerät testen</span></div><div><strong>Klare Lieferform</strong><span>Komplettgerät, Einbaumodul oder Panel</span></div></div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Drei Beschaffungswege</span><h2>Wählen Sie nach Lieferform statt nur nach Zollgröße.</h2><p>Trennen Sie vor der Anfrage klar zwischen anschlussfertigem Komplettgerät, OEM-Einbaumodul für eigene Rahmen und nacktem Open-Cell-Panel.</p></div><div class="capability-list"><div><span class="status-label available">Komplettgerät</span><h3>E-Paper-Displays im Hoch- &amp; Querformat</h3><p>Display mit E Ink Spectra 6, Steuerung und Metallgehäuse für Hotels, Galerien, Empfang und Handel. Verfügbar als A3 (20,2″), A2 (28,5″), 31,5″ (16:9) und A1 (40,5″).</p><p><a class="text-link" href="/de/e-paper-digital-signage.html">Digital Signage mit E-Paper ansehen →</a></p></div><div><span class="status-label optional">OEM-Einbaumodul</span><h3>Displayeinsatz ohne Zierrahmen</h3><p>Für Rahmenmarken und Innenausbauer: 13,3″ und 10,1″ Einbaumodule mit ABS/PC-Gehäuse, Akku und WLAN/TF-Import – bereit für Ihren eigenen Zierrahmen.</p><p><a class="text-link" href="/de/produkte.html#compare">Einbaumodule vergleichen →</a></p></div><div><span class="status-label planned">Systemintegration</span><h3>Open-Cell-Panel + TCON (A1 / A2 / A3)</h3><p>E-Paper-Panel ohne Gehäuse mit passendem Timing-Controller (LP405A6NW01 / LP285A6NW01 / A3) für Integratoren mit eigener Hardware und Firmware.</p><p><a class="text-link" href="/de/produkte/e6-displaymodule.html">E6-Displaymodule ansehen →</a></p></div></div></div></section>
<section class="section alt"><div class="container"><div class="section-head"><span class="eyebrow">Beliebte Großformate</span><h2>Direkt zu Abmessungen, Datenblättern und Anfrage.</h2></div><div class="catalog-grid">${deLargeProducts
    .map((dp) => {
      const p = bySlug[dp.slug];
      return `<article class="product-card"><figure class="product-media compact"><img src="${p.image}" alt="${escape(dp.h1)}" loading="lazy" width="1200" height="1000" /></figure><div class="product-card-body"><span class="product-type">${escape(dp.sizeDe)} · ${escape(dp.ratioDe)}</span><h3><a data-model="${p.model}" href="/de/${dp.dePath}">${escape(dp.h1.split(' – ')[0])}</a></h3><p class="model-code">${p.model}</p><span class="product-status">${escape(dp.statusDe)}</span><p>${escape(dp.areaDe)}</p><div class="product-card-spec">${escape(dp.resDe)} · ${escape(dp.ppiDe)}</div><a class="text-link" data-model="${p.model}" href="/de/${dp.dePath}">Spezifikationen ansehen →</a></div></article>`;
    })
    .join('')}</div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Ratgeber &amp; Vergleiche</span><h2>Entscheidungshilfen vor dem Kauf oder Musterauftrag.</h2></div><div class="related-grid"><a class="card article-card" href="/de/blog/grosse-e-ink-displays-vergleich.html"><div class="article-card-media"><img class="article-card-image" src="/assets/products/gallery/large-04.webp" width="1200" height="1000" loading="lazy" alt="Canvas A2 und Canvas A1 im Größenvergleich" /></div><div class="article-card-body"><span class="tag">Ratgeber</span><h3>Große E-Ink-Displays im Vergleich: A3 bis A1 und 16:9</h3><p>Komplettgerät oder Open-Cell-Panel? Abmessungen, Stromversorgung und Checkliste für Projekte.</p><span class="btn secondary">Ratgeber lesen</span></div></a><a class="card article-card" href="/de/blog/alternativen-zu-samsung-the-frame.html"><div class="article-card-media"><img class="article-card-image" src="/assets/blog/e-ink-picture-frames-living-room.jpg" width="1500" height="1125" loading="lazy" alt="Kabellose farbige E-Ink-Bilderrahmen an einer Wohnzimmerwand" /></div><div class="article-card-body"><span class="tag">Vergleich</span><h3>Alternativen zu Samsung The Frame für Fotos und Kunst</h3><p>Wann sich ein reflektierender Kunstrahmen ohne Stromkabel lohnt – und wann ein Fernseher besser passt.</p><span class="btn secondary">Vergleich lesen</span></div></a><a class="card article-card" href="/de/blog/farbige-e-ink-bilderrahmen-2026.html"><div class="article-card-media"><img class="article-card-image" src="/assets/images/magirealm-blue-gallery.webp" width="1680" height="768" loading="lazy" alt="Galeriewand mit farbigen E-Ink-Bildern" /></div><div class="article-card-body"><span class="tag">Vergleich</span><h3>Farbige E-Ink-Bilderrahmen im Vergleich 2026</h3><p>Aura Ink, InkPoster, SwitchBot, BLOOMIN8, IONNYK und Canvas nach Bildwirkung, Größe und eigenen Fotos.</p><span class="btn secondary">Vergleich lesen</span></div></a></div></div></section>`;

  output(
    'de/index.html',
    shellDe({
      path: '',
      title: hTitle,
      description: hDesc,
      main: hMain,
      active: '',
      enUrl: '/en/',
      zhUrl: '/zh-cn/',
      schema: [
        {
          '@type': 'Organization',
          name: 'einksmart',
          url: `${base}/`,
          email: 'info@einksmart.com',
          logo: {
            '@type': 'ImageObject',
            url: `${base}/assets/brand/google-search-icon-512.png`,
            width: 512,
            height: 512,
          },
        },
        { '@type': 'WebPage', name: hTitle, description: hDesc, url: `${base}/de/`, inLanguage: 'de' },
      ],
    })
  );
}

// 8. Generate German Blog Hub (/de/blog/index.html)
{
  const bTitle = 'Ratgeber zu E-Ink-Bilderrahmen & E-Paper-Displays | einksmart';
  const bDesc =
    'Praxisnahe Vergleiche zu großen E-Ink-Displays (A3 bis A1), Alternativen zu Samsung The Frame und farbigen E-Ink-Bilderrahmen 2026.';
  const bMain = `<section class="product-intro"><div class="container"><span class="eyebrow">Ratgeber</span><h1>Ratgeber &amp; Vergleiche zu farbigem E-Paper</h1><p class="product-lead">Sachliche Entscheidungshilfen für Unternehmen, Galerien und Käufer: Formate, Bildwirkung bei Tageslicht, Stromversorgung und faire Markenvergleiche.</p></div></section>
<section class="section"><div class="container article-grid"><a class="card article-card" href="/de/blog/grosse-e-ink-displays-vergleich.html"><div class="article-card-media"><img class="article-card-image" src="/assets/products/gallery/large-04.webp" width="1200" height="1000" loading="lazy" alt="Canvas A2 und Canvas A1 im Größenvergleich" /><span class="article-card-readtime">9 Min. Lesezeit</span></div><div class="article-card-body"><span class="tag">B2B &amp; Integration</span><h2>Große E-Ink-Displays im Vergleich: A3 bis A1 und 16:9</h2><p>Aktive Bildfläche, Gehäusemaße, Stromversorgung und die klare Trennung zwischen Komplettgerät und Open-Cell-Panel mit TCON.</p><span class="btn secondary">Artikel lesen</span></div></a>
<a class="card article-card" href="/de/blog/alternativen-zu-samsung-the-frame.html"><div class="article-card-media"><img class="article-card-image" src="/assets/blog/e-ink-picture-frames-living-room.jpg" width="1500" height="1125" loading="lazy" alt="Farbige E-Ink-Kunstrahmen an einer Wohnzimmerwand" /><span class="article-card-readtime">8 Min. Lesezeit</span></div><div class="article-card-body"><span class="tag">Vergleich</span><h2>Alternativen zu Samsung The Frame für Fotos und Kunst</h2><p>Sie möchten Fotos und Kunst ohne Stromkabel an der Wand – ohne Fernseher? Ein sachlicher Vergleich von E-Ink und mattem LCD.</p><span class="btn secondary">Artikel lesen</span></div></a>
<a class="card article-card" href="/de/blog/farbige-e-ink-bilderrahmen-2026.html"><div class="article-card-media"><img class="article-card-image" src="/assets/images/magirealm-blue-gallery.webp" width="1680" height="768" loading="lazy" alt="Galeriewand mit farbigen E-Ink-Bildern" /><span class="article-card-readtime">9 Min. Lesezeit</span></div><div class="article-card-body"><span class="tag">Kaufberatung</span><h2>Farbige E-Ink-Bilderrahmen im Vergleich 2026</h2><p>Aura Ink, PocketBook InkPoster, SwitchBot AI Art Frame, BLOOMIN8, IONNYK und einksmart Canvas im Vergleich.</p><span class="btn secondary">Artikel lesen</span></div></a></div></section>`;

  output(
    'de/blog/index.html',
    shellDe({
      path: 'blog/',
      title: bTitle,
      description: bDesc,
      main: bMain,
      active: 'blog/',
      enUrl: '/en/blog/insights/',
      zhUrl: '/zh-cn/blog/insights/',
      schema: [{ '@type': 'CollectionPage', name: bTitle, url: `${base}/de/blog/`, inLanguage: 'de' }],
    })
  );
}

console.log('Generated 10 German core, product, signage, contact, privacy and blog-hub pages.');
