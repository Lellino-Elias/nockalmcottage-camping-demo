import type { CampsiteConfig } from "../types";

const IMG = "/campsites/nockalmcottage";

const nockalmcottage: CampsiteConfig = {
  name: "Nockalm Cottage",
  shortName: "Nockalm",
  slug: "nockalmcottage",
  ort: "St. Oswald",
  region: "Kärnten",
  brandKind: "Familiäres Apartmenthaus",
  regionLong: "Nockberge · Bad Kleinkirchheim · Kärnten · Österreich",

  heroVariant: "center",

  claim: "Ankommen, wo Pisten und Trails beginnen",
  claimEmphasis: "Pisten und Trails",
  emailDetail: "eure Lage nur 500 m von der Gondelbahn Brunnach",
  intro:
    "Vier topmodern ausgestattete Apartments für 2 bis 7 Personen, in sonniger Alleinlage am Ortseingang von St. Oswald — Gondelbahn, Skipisten und die Trails der Nockberge starten fast vor deiner Haustür.",

  logo: { src: `${IMG}/logo.webp`, alt: "Nockalm Cottage Logo" },

  statement: {
    text: "Morgens auf der Piste, mittags am Trail, abends auf dem Balkon mit Blick auf die Nockberge.",
    emphasis: "Blick auf die Nockberge",
  },

  pillars: [
    {
      title: "Bergblick inklusive",
      text: "Von Balkon und Sonnenterrasse fällt der Blick weit über die Wiesen auf das Bergpanorama der Nockberge — Geranien am Geländer und Kirchturm im Tal gibt es gratis dazu.",
      image: { src: `${IMG}/pillar-bergblick.webp`, alt: "Balkon des Nockalm Cottage mit Geranien und Blick auf die Nockberge" },
    },
    {
      title: "Topmodern eingerichtet",
      text: "Komplett und topmodern ausgestattete Apartments in verschiedenen Größen für 2 bis 7 Personen — mit Küchenzeile, gemütlichen Betten und 300-MBit-Glasfaser fürs Homeoffice.",
      image: { src: `${IMG}/pillar-apartment.webp`, alt: "Helles, modern eingerichtetes Apartment im Nockalm Cottage" },
    },
    {
      title: "Mittendrin im Skiort",
      text: "Alleinlage am Ortseingang von St. Oswald: Gondelbahn und Skipisten sind wenige 100 m entfernt, und die Mountainbike-Trails der Nockberge starten direkt am Haus.",
      image: { src: `${IMG}/pillar-lage.webp`, alt: "Luftbild: Nockalm Cottage am Ortseingang von St. Oswald in den Nockbergen" },
    },
  ],

  usps: [
    "Gondelbahn nur 500 m",
    "Gratis WLAN & Glasfaser",
    "Haustiere willkommen",
    "Gratis Parkplätze",
    "Grill- & Spielplatz",
    "Ski-in fast bis zum Haus",
  ],

  trust: {
    heading: "Warum Gäste wiederkommen",
    headingEmphasis: "wiederkommen",
    intro:
      "Begeisterte Wintersportler und Mountainbiker: die Gastgeberfamilie hat sich mit dem Nockalm Cottage einen Traum erfüllt — und teilt ihn mit jedem Gast. Bestätigt mit 9,2 von 10 beim Booking.com Traveller Review Award 2023.",
  },

  awards: [
    { label: "Booking.com Traveller Review Award 2023 · 9,2/10", image: { src: `${IMG}/award-booking.png`, alt: "Booking.com Traveller Review Award 2023 für das Nockalm Cottage" } },
  ],

  hero: {
    aerial: { src: `${IMG}/hero-aerial.webp`, alt: "Luftaufnahme des Nockalm Cottage vor dem Bergpanorama der Nockberge" },
  },

  breather: {
    image: { src: `${IMG}/breather-winterabend.webp`, alt: "Nockalm Cottage im Abendrot über verschneiten Wäldern" },
    line: "Wenn die Nockberge im Abendrot leuchten.",
  },

  camping: {
    heading: "Dein Zuhause auf Zeit in St. Oswald",
    intro:
      "Ein traditionell-modernes Apartmenthaus in sonniger Alleinlage — mit allem, was Urlaub und Homeoffice mitten in den Bergen braucht.",
    features: [
      {
        title: "Sonnige Alleinlage",
        text: "Das Cottage liegt am Ortseingang von St. Oswald — Skischule, Mountainbikeverleih, Greißlerei und mehrere Restaurants erreichst du bequem zu Fuß.",
        image: { src: `${IMG}/feature-lage.webp`, alt: "Nockalm Cottage in sonniger Alleinlage auf der Bergwiese" },
      },
      {
        title: "Homeoffice mit Glasfaser",
        text: "Stabile 300-MBit-Glasfaser, Netzwerkdrucker und in den größeren Apartments ein eigener Arbeitsplatz — ideal für Workation und Langzeitaufenthalte.",
        image: { src: `${IMG}/feature-homeoffice.webp`, alt: "Laptop am Schreibtisch mit Blick auf verschneite Tannen durch das Fenster im Nockalm Cottage" },
      },
      {
        title: "Wohnen mit Komfort",
        text: "Komplett und topmodern ausgestattete Apartments in verschiedenen Größen für 2 bis 7 Personen — mit Küchenzeile, viel Holz und gemütlichen Betten.",
        image: { src: `${IMG}/feature-schlafen.webp`, alt: "Gemütliches Schlafzimmer in einem Apartment des Nockalm Cottage" },
      },
      {
        title: "Moderne Bäder",
        text: "Jedes Apartment hat sein eigenes, modern gefliestes Badezimmer mit ebenerdiger Dusche und Handtuchwärmer — gepflegt bis ins Detail.",
        image: { src: `${IMG}/feature-bad.webp`, alt: "Modernes Badezimmer mit Dusche im Nockalm Cottage" },
      },
      {
        title: "Terrasse & Grillplatz",
        text: "Nach dem Skitag oder der Tour: Grillplatz, Terrasse und lange Abende mit Lichterketten unter dem Bergpanorama.",
        image: { src: `${IMG}/feature-terrasse.webp`, alt: "Beleuchtete Terrasse des Nockalm Cottage an einem Winterabend" },
      },
      {
        title: "Garten & Spielplatz",
        text: "Vor dem Haus liegen Spielplatz, Sandkiste und weite Wiese — Platz zum Toben für die Kleinen, gratis Parkplätze für dich.",
        image: { src: `${IMG}/feature-spielplatz.webp`, alt: "Nockalm Cottage mit Garten und Spielplatz von oben" },
      },
    ],
  },

  mobilheime: {
    heading: "Die Apartments",
    intro:
      "Individuell eingerichtete Apartments — vom Studio für zwei bis zur Ferienwohnung für die ganze Familie.",
    items: [
      {
        name: "Wiesennock",
        kind: "Studio-Apartment · bis 2 Personen",
        text: "Ein kleines, ebenerdiges Studio für den perfekten Urlaub zu zweit — mit Doppelbett, Küchenzeile samt ausziehbarem Esstisch und großzügigem Badezimmer.",
        image: { src: `${IMG}/apartment-wiesennock.webp`, alt: "Studio-Apartment Wiesennock mit Doppelbett und Küchenzeile" },
        priceFrom: 89,
        features: ["Ebenerdig", "Doppelbett", "Küchenzeile", "ca. 2 Personen"],
      },
      {
        name: "Bachmühle",
        kind: "Ferienwohnung · bis 5 Personen",
        text: "Ebenerdige Ferienwohnung mit zwei Schlafzimmern — ideal für Familie oder Freunde. Schlafzimmer mit Doppelbett und voll ausgestattete Wohnküche, Maximalbelegung 5 Personen.",
        image: { src: `${IMG}/apartment-bachmuehle.webp`, alt: "Ferienwohnung Bachmühle mit Wohnküche und Essbereich" },
        priceFrom: 139,
        features: ["2 Schlafzimmer", "Wohnküche", "bis 5 Personen", "Ebenerdig"],
      },
    ],
  },

  aktivitaeten: {
    heading: "Sommer wie Winter aktiv",
    intro:
      "Die besten Wander- und Mountainbike-Trails der Nockberge starten direkt am Haus, im Winter warten 103 Pistenkilometer und zwei Thermen.",
    items: [
      {
        title: "Ski-in, Ski-out",
        text: "Das Skigebiet Bad Kleinkirchheim–St. Oswald bietet 103 km Pisten und 24 Lifte. Die Gondelbahn Brunnach liegt 500 m entfernt, retour geht es mit den Skiern fast bis zum Haus.",
        image: { src: `${IMG}/aktiv-winter.webp`, alt: "Verschneite Hänge und Wälder rund um das Nockalm Cottage" },
      },
      {
        title: "Wandern & Mountainbike",
        text: "Hunderte Kilometer Trails der Nockberge starten direkt am Cottage. Mit der Biosphärenparkbahn Brunnach geht es hinauf auf 2.100 m — Almhütten und Kärntner Schmankerln inklusive.",
        image: { src: `${IMG}/aktiv-berge.webp`, alt: "Bergpanorama der Nockberge rund um St. Oswald" },
      },
    ],
  },

  anreise: {
    heading: "Anreise nach St. Oswald",
    modes: [
      { title: "Mit dem Auto", text: "Über die Tauernautobahn A10 bis Spittal an der Drau, weiter über Radenthein nach Bad Kleinkirchheim und St. Oswald — kostenlose Parkplätze direkt am Haus." },
      { title: "Mit der Bahn", text: "Bahnhof Spittal-Millstättersee an der Tauernbahn, von dort per Bus oder Transfer ins rund 25 km entfernte St. Oswald." },
      { title: "Mit dem Flugzeug", text: "Flughafen Klagenfurt liegt rund 60 km entfernt, Salzburg etwa 130 km — beide in gut einer bis knapp zwei Autostunden erreichbar." },
    ],
  },

  galerie: {
    heading: "Ein Blick in die Apartments",
    headingEmphasis: "die Apartments",
    intro:
      "Helle Studios, voll ausgestattete Wohnküchen und der Arbeitsplatz mit Bergblick — ein paar Eindrücke aus dem Nockalm Cottage.",
    tag: "4 Apartments · 2–7 Personen",
    moreCount: 12,
    images: [
      { src: `${IMG}/gallery-apartment2.webp`, alt: "Helles Apartment mit Doppelbett und Küchenzeile im Nockalm Cottage" },
      { src: `${IMG}/gallery-apartment3.webp`, alt: "Voll ausgestattete Küchenzeile in einem Apartment des Nockalm Cottage" },
      { src: `${IMG}/gallery-homeoffice-winter.webp`, alt: "Modern ausgestattete Wohnküche mit Essbereich und Blick auf verschneite Berge im Nockalm Cottage" },
      { src: `${IMG}/gallery-apartment4.webp`, alt: "Wohnbereich mit Fernseher und Küchenzeile im Nockalm Cottage" },
    ],
  },

  booking: {
    heading: "Sichere dir dein Apartment",
    headingEmphasis: "dein Apartment",
    intro:
      "Wähle Apartment, Zeitraum und Personen — deine Gastgeber melden sich persönlich mit deiner Verfügbarkeit und einem fairen Angebot.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise pro Nacht — auf der Website sind keine Preise angegeben (bitte bestätigen). Inkl. WLAN, zzgl. Ortstaxe.",
    highlight: {
      title: "Ski-in fast bis zum Haus",
      text: "Die Gondelbahn Brunnach liegt nur 500 m entfernt — retour geht es mit den Skiern fast bis zur Tür.",
    },
    categories: [
      { id: "studio", label: "Studio-Apartment", perNight: 89, perExtraGuest: 15 },
      { id: "fewo", label: "Ferienwohnung", perNight: 139, perExtraGuest: 15 },
    ],
  },

  kontakt: {
    tel: "+43 660 5262574",
    telHref: "tel:+436605262574",
    mail: "nockalmcottage@gmail.com",
    adresse: "Rosennockstraße 16 · 9546 St. Oswald · Kärnten",
    coords: { lat: 46.838908, lng: 13.765058 },
  },

  languages: ["DE", "EN", "CS", "SL", "HR", "RO"],

  nav: [
    { label: "Apartments", href: "#mobilheime", children: [
      { label: "Wiesennock", href: "#mobilheime" },
      { label: "Bachmühle", href: "#mobilheime" },
    ]},
    { label: "Ausstattung", href: "#camping" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default nockalmcottage;
