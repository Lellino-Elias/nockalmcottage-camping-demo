import type { CampsiteConfig } from "../types";

/**
 * Nockalm Cottage — Apartmenthaus, St. Oswald bei Bad Kleinkirchheim, Kärnten.
 * Alle Texte/Fakten belegt aus nockalmcottage.at (Stand-Scrape 2026-06):
 * Startseite (Sommer), Winter-Home, Impressum.
 * EHRLICH:
 *  - KEIN Campingplatz, sondern ein "traditionell-modernes Apartmenthaus"
 *    ("Vermietung von Ferienwohnungen", Impressum) mit 4 Apartments für 2–7 Pers.
 *    → brandKind = "Ferienapartments", keine Camping-/Stellplatz-Behauptungen.
 *  - KEIN See am Haus → `see` weggelassen (Berglage, Nockberge).
 *  - PREISE: Auf der Website (Start, Winter, Impressum) steht KEIN Preis — gebucht
 *    wird extern über bookingandmore.com. → pricesArePlaceholder = true, Werte sind
 *    realistische Platzhalter (Apartment-Niveau, kein Camping). Offen disclosed.
 *  - Bilder = ausschließlich EIGENE Cottage-Fotos in /public/campsites/nockalmcottage/.
 *    Die drei regional-touristischen Fotos der Quelle (© BRM Franz Gerdl,
 *    © KW Johannes Puch) tragen sichtbare Fremd-Wasserzeichen → NICHT verwendet.
 *    Personen-/Kinderfotos der Quelle aus Datenschutzgründen NICHT verwendet.
 *  - Auszeichnung: Booking.com Traveller Review Award 2023 (9,2/10) — auf der
 *    eigenen Seite belegt → in awards aufgenommen.
 */
const IMG = "/campsites/nockalmcottage";

export const nockalmcottage: CampsiteConfig = {
  name: "Nockalm Cottage",
  shortName: "Nockalm Cottage",
  slug: "nockalmcottage",
  ort: "St. Oswald bei Bad Kleinkirchheim",
  region: "Kärnten",
  brandKind: "Ferienapartments",
  // Kein See am Haus — Berglage in den Nockbergen. `see` bewusst weggelassen.
  regionLong: "Nockberge · Bad Kleinkirchheim · Kärnten · Österreich",

  claim: "Dein Bergurlaub im Herzen der Nockberge",
  claimEmphasis: "im Herzen der Nockberge",
  intro:
    "Traditionell-modernes Apartmenthaus in St. Oswald — vier topmodern ausgestattete Apartments für 2–7 Personen, Gondelbahn und die Trails der Nockberge direkt vor der Tür.",

  // Logo der Quelle ist eine weiße Wortmarke auf Transparenz (auf hellem Footer
  // unsichtbar) → kein Logo gesetzt, der Footer zeigt die saubere Wortmarke.

  statement: {
    text:
      "Topmodern ausgestattete Apartments mit spektakulärem Blick auf die Berge — Gondelbahn, Pisten und Trails beginnen direkt vor der Tür.",
    emphasis: "spektakulärem Blick auf die Berge",
  },

  pillars: [
    {
      title: "Spektakulärer Bergblick",
      text: "Vier Apartments in verschiedenen Größen für 2–7 Personen — mit weitem Blick auf die Nockberge.",
      image: { src: `${IMG}/bergblick-balkon.webp`, alt: "Blick vom Balkon des Nockalm Cottage über das Tal von St. Oswald" },
    },
    {
      title: "Vier Jahreszeiten",
      text: "Ski im Winter, Mountainbike und Wandern im Sommer — der alpine Wohlfühlort St. Oswald begeistert das ganze Jahr.",
      image: { src: `${IMG}/cottage-winter-goldlicht.webp`, alt: "Nockalm Cottage im winterlichen Abendlicht, eingeschneite Berglandschaft" },
    },
    {
      title: "Topmodern eingerichtet",
      text: "Komplett und hochwertig ausgestattete Apartments — zum Ankommen und Wohlfühlen, auch für längere Aufenthalte.",
      image: { src: `${IMG}/apartment-studio-modern.webp`, alt: "Helles, modern eingerichtetes Studio-Apartment im Nockalm Cottage" },
    },
  ],

  usps: [
    "Gratis Wi-Fi · 300 MBit Glasfaser",
    "Gratis Parkplätze",
    "Haustierfreundlich",
    "Grillplatz & Spielplatz",
    "4 topmoderne Apartments",
    "Für 2–7 Personen",
    "Gondelbahn ~500 m",
    "Bike- & Ski-Storage",
  ],

  trust: {
    heading: "Worauf du dich im Nockalm Cottage verlassen kannst",
    headingEmphasis: "verlassen",
    intro:
      "Persönlich geführtes Apartmenthaus in exzellenter Alleinlage am Ortseingang von St. Oswald — topmodern ausgestattet, haustierfreundlich und mit Gondelbahn, Pisten und Trails direkt vor der Tür.",
  },

  // Echte, auf der eigenen Seite belegte Auszeichnung.
  awards: [
    {
      label: "Booking.com Traveller Review Award 2023 · 9,2 / 10",
      image: { src: `${IMG}/award-booking-2023.png`, alt: "Booking.com Traveller Review Award 2023 für das Nockalm Cottage, 9,2 von 10" },
    },
  ],

  // Sommer- wie Winter-Saison: ganzjährig geöffnetes Apartmenthaus.
  saison: { von: "Ganzjährig", bis: "geöffnet" },

  hero: {
    aerial: { src: `${IMG}/hero-cottage-tal-sommer.webp`, alt: "Luftaufnahme: Nockalm Cottage im grünen Tal von St. Oswald, umgeben von den Nockbergen" },
  },

  camping: {
    heading: "Wohnen im Nockalm Cottage",
    intro:
      "Vier topmodern ausgestattete Apartments in verschiedenen Größen für 2–7 Personen — in wunderschöner Alleinlage am Ortseingang von St. Oswald, mit Gondelbahn, Skipisten und den Trails der Nockberge direkt vor der Tür.",
    features: [
      {
        title: "Exzellente Alleinlage",
        text: "Das Nockalm Cottage liegt in wunderschöner Alleinlage am Ortseingang von St. Oswald — Gondelbahn, Skipisten, Ski-Schule, Mountainbikeverleih und Restaurants sind zu Fuß erreichbar.",
        image: { src: `${IMG}/cottage-aussen-sommer.webp`, alt: "Nockalm Cottage im Sommer, alpines Chalet vor den grünen Nockbergen" },
      },
      {
        title: "Topmodern ausgestattet",
        text: "Komplett und hochwertig eingerichtete Apartments mit voll ausgestatteter Küchenzeile und eigenem Bad — einfach ankommen und wohlfühlen.",
        image: { src: `${IMG}/apartment-kueche-bad.webp`, alt: "Studio-Apartment im Nockalm Cottage mit Küchenzeile und eigenem Bad" },
      },
      {
        title: "Homeoffice & Langzeit",
        text: "Stabile 300-MBit-Glasfaser, Netzwerk-Drucker und Arbeitsplätze in den größeren Apartments — mit attraktiven Langzeit-Tarifen von September–Dezember und März–Juli.",
        image: { src: `${IMG}/homeoffice-sommer.webp`, alt: "Arbeitsplatz am Fenster eines Apartments im Nockalm Cottage" },
      },
      {
        title: "Spielplatz & Grillplatz",
        text: "Gratis Parkplätze, Grillplatz und Spielplatz direkt am Haus — und der Vierbeiner ist herzlich willkommen.",
        image: { src: `${IMG}/cottage-spielplatz-luft.webp`, alt: "Nockalm Cottage von oben mit Spielplatz direkt am Haus" },
      },
      {
        title: "Winter direkt vom Haus",
        text: "Die Gondelbahn Brunnach ist nur rund 500 m entfernt — retour geht es mit den Skiern fast bis zum Haus.",
        image: { src: `${IMG}/cottage-winter-lichter.webp`, alt: "Nockalm Cottage am verschneiten Winterabend mit warmer Beleuchtung" },
      },
    ],
  },

  mobilheime: {
    heading: "Die Apartments",
    intro:
      "Das Nockalm Cottage verfügt über vier topmodern ausgestattete Apartments in verschiedenen Größen für 2 bis 7 Personen. Zwei davon im Überblick:",
    items: [
      {
        name: "Wiesennock",
        kind: "Studio-Apartment · 2 Personen",
        text: "Kleines, ebenerdiges Studio-Apartment — alles für den perfekten Urlaub zu Zweit: Doppelbett, Küchenzeile mit ausziehbarem Esstisch und ein großzügiges Badezimmer.",
        image: { src: `${IMG}/apartment-wiesennock.webp`, alt: "Studio-Apartment Wiesennock mit Doppelbett und Küchenzeile" },
        features: ["2 Personen", "ebenerdig", "Küchenzeile", "großes Bad"],
      },
      {
        name: "Bachmühle",
        kind: "Ferienwohnung · bis 5 Personen",
        text: "Ebenerdige Ferienwohnung — ideal für den Urlaub alleine, zu zweit oder als Familie mit größeren Kindern: Schlafzimmer mit Doppelbett und voll ausgestattete Wohnküche, Maximalbelegung 5 Personen.",
        image: { src: `${IMG}/apartment-bachmuehle.webp`, alt: "Ferienwohnung Bachmühle mit voll ausgestatteter Wohnküche und Esstisch" },
        features: ["bis 5 Personen", "ebenerdig", "Wohnküche", "Schlafzimmer"],
      },
    ],
  },

  aktivitaeten: {
    heading: "Sommer & Winter in den Nockbergen",
    intro:
      "St. Oswald im Verbund mit dem Skigebiet Bad Kleinkirchheim: 24 Liftanlagen und 103 Pistenkilometer im Winter — und hunderte Kilometer Trails für Mountainbike und Wanderungen im Sommer.",
    items: [
      {
        title: "Ski & Snowboard",
        text: "Das zusammenhängende Skigebiet Bad Kleinkirchheim–St. Oswald bietet 103 km Pisten, 24 Lifte und die längsten Abfahrten Kärntens — die Skischule liegt in unmittelbarer Nähe.",
        image: { src: `${IMG}/ski-stoswald.webp`, alt: "Skifahren auf den Pisten oberhalb von St. Oswald" },
      },
      {
        title: "Mountainbike & Wandern",
        text: "Die besten Trails der Nockberge starten direkt vom Haus — Herzstück ist der rund 15 km lange Flow Country Trail, der Aufstieg gelingt bequem mit der Gondelbahn.",
        image: { src: `${IMG}/nockberge-sommer-luft.webp`, alt: "Sommerliche Bergwelt der Nockberge rund um das Nockalm Cottage" },
      },
      {
        title: "Schneeschuh & Winterwandern",
        text: "Die sanfte Topografie der Nockberge ist ideal für Schneeschuhwanderungen — eine der schönsten Routen startet mit der Gondelbahn Brunnach direkt beim Cottage.",
        image: { src: `${IMG}/winter-schneelandschaft.webp`, alt: "Verschneite Winterlandschaft mit Bergwald rund um das Nockalm Cottage" },
      },
    ],
  },

  anreise: {
    heading: "Anreise & Lage",
    modes: [
      { title: "Mit dem Auto", text: "Wunderschöne Alleinlage am Ortseingang von St. Oswald, Rosennockstraße 16 — gratis Parkplätze direkt am Haus." },
      { title: "Gondelbahn & Pisten", text: "Die Gondelbahn Brunnach ist rund 500 m entfernt; Skipisten, Ski-Schule und Mountainbikeverleih sind zu Fuß erreichbar." },
      { title: "Einkaufen & Versorgung", text: "Minimarket im Ort, Supermärkte im rund 5 km entfernten Bad Kleinkirchheim; öffentlicher Verkehr in der Nähe." },
    ],
  },

  galerie: {
    heading: "Eindrücke vom Nockalm Cottage",
    headingEmphasis: "Nockalm Cottage",
    intro:
      "Vom verschneiten Bergpanorama bis zu den hellen, modernen Apartments — ein paar Eindrücke vom Cottage in St. Oswald.",
    tag: "Sommer & Winter",
    images: [
      { src: `${IMG}/cottage-winter-abendrot.webp`, alt: "Balkon des Nockalm Cottage im winterlichen Abendrot über verschneitem Bergwald" },
      { src: `${IMG}/apartment-schlafzimmer.webp`, alt: "Gemütliches Schlafzimmer in einem Apartment des Nockalm Cottage" },
      { src: `${IMG}/apartment-studio-hell.webp`, alt: "Helles Studio-Apartment mit Küchenzeile im Nockalm Cottage" },
      { src: `${IMG}/homeoffice-winter.webp`, alt: "Arbeitsplatz am Fenster mit winterlichem Ausblick im Nockalm Cottage" },
    ],
  },

  booking: {
    heading: "Verfügbarkeit & Anfrage",
    intro:
      "Wähle Zeitraum, Apartment und Personen — wir melden uns mit deiner persönlichen Verfügbarkeit.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise — auf der Website sind keine Preise angegeben; diese Werte sind realistische Platzhalter und noch mit dem Gastgeber zu bestätigen.",
    highlight: {
      title: "Langzeit-Tarife",
      text: "Für längere Aufenthalte (September–Dezember & März–Juli) bietet das Nockalm Cottage attraktive Langzeit-Tarife.",
    },
    categories: [
      // PLATZHALTER-Preise (Apartment-Niveau, kein Camping) — Quelle nennt keine Preise.
      { id: "studio", label: "Studio · 2 Pers.", perNight: 95, perExtraGuest: 0 },
      { id: "apartment", label: "Apartment · bis 5", perNight: 135, perExtraGuest: 20 },
      { id: "familie", label: "Großes Apartment · bis 7", perNight: 185, perExtraGuest: 20 },
    ],
  },

  kontakt: {
    tel: "+43 660 5262574",
    telHref: "tel:+436605262574",
    mail: "nockalmcottage@gmail.com",
    adresse: "Rosennockstraße 16 · 9546 St. Oswald · Kärnten",
    // Explizite Koordinaten aus den Google-Maps-Links der Quelle (nicht erfunden).
    coords: { lat: 46.838908, lng: 13.765058 },
  },

  languages: ["DE"],

  nav: [
    {
      label: "Cottage",
      href: "#camping",
      children: [
        { label: "Lage", href: "#camping" },
        { label: "Ausstattung", href: "#camping" },
        { label: "Galerie", href: "#galerie" },
      ],
    },
    {
      label: "Apartments",
      href: "#mobilheime",
      children: [
        { label: "Wiesennock", href: "#mobilheime" },
        { label: "Bachmühle", href: "#mobilheime" },
        { label: "Langzeit & Homeoffice", href: "#camping" },
      ],
    },
    {
      label: "Region",
      href: "#aktivitaeten",
      children: [
        { label: "Ski & Snowboard", href: "#aktivitaeten" },
        { label: "Bike & Wandern", href: "#aktivitaeten" },
        { label: "Winter", href: "#aktivitaeten" },
      ],
    },
    {
      label: "Lage",
      href: "#anreise",
      children: [
        { label: "Anreise", href: "#anreise" },
        { label: "Gondelbahn", href: "#anreise" },
        { label: "Kontakt", href: "#anreise" },
      ],
    },
    {
      label: "Preise",
      href: "#booking",
      children: [
        { label: "Verfügbarkeit", href: "#booking" },
        { label: "Anfrage", href: "#booking" },
      ],
    },
  ],
};

export default nockalmcottage;
