import { useState } from "react";

const img = (name) => `/images/${name}`;

export default function App() {
  const [language, setLanguage] = useState("it");
  const [page, setPage] = useState("home");

  const t = {
    it: {
      navApartments: "Appartamenti",
      navExperience: "Esperienza",
      navBook: "Prenota",
      heroTitle: "Il lusso silenzioso sopra la costa mediterranea.",
      heroText:
        "Appartamenti loft panoramici immersi tra ulivi e luce marina. Un rifugio contemporaneo pensato per mattine lente, tramonti e silenzio.",
      book: "Prenota il tuo soggiorno",
      experience: "L'esperienza",
      experienceTitle: "Vivere il Mediterraneo contemporaneo.",
      experienceText1:
        "Villa Letizia unisce interni minimalisti, materiali naturali e viste panoramiche mozzafiato.",
      experienceText2:
        "Gli appartamenti offrono soggiorni a doppia altezza, soppalchi panoramici, grandi terrazze e bagni raffinati ispirati all'estetica dei boutique hotel.",
      experienceText3:
        "Pensata per coppie, famiglie e viaggiatori che cercano quiete, privacy ed eleganza discreta.",
      signatureLabel: "Terrazza panoramica",
      signatureTitle: "Cene al tramonto affacciate sul mare.",
      discover: "Scopri gli appartamenti",
      discoverTitle: "Tre modi diversi di vivere Villa Letizia.",
      discoverText:
        "Ogni appartamento ha una propria atmosfera, viste panoramiche e un carattere architettonico distinto. Esplora interni, terrazze e gallery prima di prenotare direttamente con noi.",
      apartment4Text:
        "Il più ampio degli appartamenti, con cucina separata, grande camera matrimoniale e terrazzino privato immerso negli ulivi.",
      apartment5Text:
        "Loft boutique con terrazza panoramica, doppia altezza e atmosfera quiet luxury.",
      apartment6Text:
        "Loft vista mare disegnato intorno alla luce, alle finestre panoramiche e alla semplicità mediterranea contemporanea.",
      viewApartment: "Vedi appartamento",
      directBooking: "Prenotazione diretta",
      directBookingTitle: "Prenota direttamente con Villa Letizia.",
      directBookingText1:
        "Prenotare direttamente garantisce le migliori tariffe, assistenza personalizzata e un rapporto più autentico con la villa.",
      directBookingText2:
        "Contattaci per disponibilità, soggiorni lunghi e consigli personalizzati tra Terracina, il Circeo e le Isole Pontine.",
      whatsapp: "WhatsApp",
      email: "Email",
      finalTitle: "Un modo più lento di vivere la costa.",
      finalText:
        "Svegliati sopra gli ulivi. Vivi lunghe serate in terrazza. Lascia che il mare diventi parte del silenzio.",
      reserve: "Prenota il tuo appartamento",
      backHome: "Torna alla home",
      gallery: "Gallery",
      amenities: "Dotazioni",
      apartments: "Appartamenti",
      sleeps: "Fino a 4 ospiti",
      bedroom1: "Camera matrimoniale al piano terra",
      bedroom2: "Seconda camera matrimoniale su soppalco",
      bathroom: "Bagno moderno",
      terrace: "Terrazza panoramica vista mare",
      kitchenette: "Soggiorno con angolo cottura",
      separateKitchen: "Cucina separata",
      apartmentIntro:
        "Spazi luminosi, linee pulite e un panorama che entra naturalmente negli ambienti.",
      directBenefitTitle: "Perché prenotare direttamente",
      directBenefits: [
        "Migliore tariffa disponibile",
        "Contatto diretto con la villa",
        "Assistenza personalizzata",
        "Consigli locali su spiagge, tramonti e ristoranti",
      ],
    },
    en: {
      navApartments: "Apartments",
      navExperience: "Experience",
      navBook: "Book",
      heroTitle: "Quiet luxury above the Mediterranean coast.",
      heroText:
        "Panoramic loft apartments immersed in olive trees and sea light. A contemporary retreat designed for slow mornings, sunsets and silence.",
      book: "Book your stay",
      experience: "The experience",
      experienceTitle: "Contemporary Mediterranean living.",
      experienceText1:
        "Villa Letizia blends minimalist interiors, natural materials and breathtaking panoramic views.",
      experienceText2:
        "The apartments feature double-height living areas, loft bedrooms, large terraces and refined bathrooms inspired by boutique hotel aesthetics.",
      experienceText3:
        "Designed for couples, families and travellers looking for calm, privacy and understated elegance.",
      signatureLabel: "Panoramic terrace",
      signatureTitle: "Sunset dinners overlooking the sea.",
      discover: "Discover the apartments",
      discoverTitle: "Three distinct ways to experience Villa Letizia.",
      discoverText:
        "Each apartment has its own atmosphere, panoramic views and architectural character. Explore the interiors, terraces and galleries before booking directly with us.",
      apartment4Text:
        "The largest apartment, with separate kitchen, spacious double bedroom and private terrace surrounded by olive trees.",
      apartment5Text:
        "Boutique loft apartment with panoramic terrace, double-height spaces and a quiet luxury atmosphere.",
      apartment6Text:
        "Sea-view loft designed around light, panoramic windows and contemporary Mediterranean simplicity.",
      viewApartment: "View apartment",
      directBooking: "Direct booking",
      directBookingTitle: "Book directly with Villa Letizia.",
      directBookingText1:
        "Booking directly guarantees the best rates, personalised assistance and a more authentic relationship with the villa.",
      directBookingText2:
        "Contact us for availability, longer stays and tailored recommendations between Terracina, Circeo and the Pontine Islands.",
      whatsapp: "WhatsApp",
      email: "Email us",
      finalTitle: "A slower way to experience the coast.",
      finalText:
        "Wake up above the olive trees. Spend long evenings on the terrace. Let the sea become part of the silence.",
      reserve: "Reserve your apartment",
      backHome: "Back to home",
      gallery: "Gallery",
      amenities: "Amenities",
      apartments: "Apartments",
      sleeps: "Up to 4 guests",
      bedroom1: "Double bedroom on ground floor",
      bedroom2: "Second double bedroom on mezzanine",
      bathroom: "Modern bathroom",
      terrace: "Panoramic sea-view terrace",
      kitchenette: "Living room with kitchenette",
      separateKitchen: "Separate kitchen",
      apartmentIntro:
        "Bright spaces, clean lines and a landscape that naturally becomes part of the interiors.",
      directBenefitTitle: "Why book direct",
      directBenefits: [
        "Best available rate",
        "Direct contact with the villa",
        "Personalised assistance",
        "Local tips for beaches, sunsets and restaurants",
      ],
    },
  };

  const current = t[language];

  const apartments = {
    riziero: {
      number: "Apartment 4",
      name: "Riziero",
      hero: img("riziero-living-1.jpg"),
      description: current.apartment4Text,
      highlights: [
        current.sleeps,
        current.separateKitchen,
        current.bedroom1,
        current.bedroom2,
        current.bathroom,
        current.terrace,
      ],
      images: [
        img("riziero-living-1.jpg"),
        img("riziero-living-2.jpg"),
        img("riziero-kitchen-1.jpg"),
        img("riziero-kitchen-2.jpg"),
        img("bathroom-main.jpg"),
        img("bathroom-2.jpg"),
        img("riziero-bedroom-1.jpg"),
        img("riziero-bedroom-2.jpg"),
      ],
    },
    nonnaMaria: {
      number: "Apartment 5",
      name: "Nonna Maria",
      hero: img("nonna-maria-bedroom-3.jpg"),
      description: current.apartment5Text,
      highlights: [
        current.sleeps,
        current.kitchenette,
        current.bedroom1,
        current.bedroom2,
        current.bathroom,
        current.terrace,
      ],
      images: [
        img("nonna-maria-bedroom-1.jpg"),
        img("nonna-maria-bedroom-2.jpg"),
        img("nonna-maria-bedroom-3.jpg"),
        img("nonna-maria-living.jpg"),
        img("nonna-maria-terrace.jpg"),
        img("nonna-maria-bathroom.jpg"),
      ],
    },
    teresa: {
      number: "Apartment 6",
      name: "Teresa",
      hero: img("teresa-bedroom-1.jpg"),
      description: current.apartment6Text,
      highlights: [
        current.sleeps,
        current.kitchenette,
        current.bedroom1,
        current.bedroom2,
        current.bathroom,
        current.terrace,
      ],
      images: [
        img("teresa-bedroom-1.jpg"),
        img("teresa-bedroom-2.jpg"),
        img("teresa-bedroom-3.jpg"),
        img("teresa-terrace.jpg"),
        img("teresa-bathroom.jpg"),
      ],
    },
  };

  function Header() {
    const goHome = () => {
      setPage("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-14 py-6 flex items-center justify-between text-white mix-blend-difference">
        <button onClick={goHome} className="uppercase tracking-[0.35em] text-xs md:text-sm">
          Villa Letizia
        </button>
        <nav className="flex items-center gap-4 md:gap-8 uppercase tracking-[0.2em] text-[10px] md:text-xs">
          <button onClick={goHome}>{current.navExperience}</button>
          <button
            onClick={() => {
              setPage("home");
              setTimeout(() => document.getElementById("apartments")?.scrollIntoView({ behavior: "smooth" }), 50);
            }}
          >
            {current.navApartments}
          </button>
          <button
            onClick={() => {
              setPage("home");
              setTimeout(() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }), 50);
            }}
          >
            {current.navBook}
          </button>
          <span className="flex gap-2 md:gap-3">
            <button onClick={() => setLanguage("it")} className={language === "it" ? "opacity-100" : "opacity-50"}>IT</button>
            <button onClick={() => setLanguage("en")} className={language === "en" ? "opacity-100" : "opacity-50"}>EN</button>
          </span>
        </nav>
      </header>
    );
  }

  function BookingButtons() {
    return (
      <div className="mt-10 flex flex-wrap gap-5">
        <a
          href="https://wa.me/393398087825"
          target="_blank"
          rel="noreferrer"
          className="bg-black text-white px-8 py-4 rounded-full uppercase tracking-[0.2em] text-sm hover:bg-neutral-800 transition-all duration-300"
        >
          {current.whatsapp}
        </a>
        <a
          href="mailto:villaletiziaterracina@gmail.com"
          className="border border-black px-8 py-4 rounded-full uppercase tracking-[0.2em] text-sm hover:bg-black hover:text-white transition-all duration-300"
        >
          {current.email}
        </a>
        <div className="w-full pt-6 text-sm text-neutral-600 font-light leading-relaxed space-y-1">
          <p>+39 339 808 7825</p>
          <p>+39 328 313 8167</p>
          <p>villaletiziaterracina@gmail.com</p>
        </div>
      </div>
    );
  }

  function Home() {
    return (
      <>
        <section
          className="relative h-screen bg-cover bg-center flex items-center"
          style={{ backgroundImage: `url(${img("hero-terrace.jpg")})` }}
        >
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-10 max-w-5xl px-8 md:px-20 text-white">
            <p className="uppercase tracking-[0.35em] text-sm mb-6 opacity-90">Villa Letizia</p>
            <h1 className="text-5xl md:text-7xl font-light leading-tight max-w-4xl">{current.heroTitle}</h1>
            <p className="mt-8 text-lg md:text-xl max-w-2xl leading-relaxed text-white/90 font-light">{current.heroText}</p>
            <button
              onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-10 border border-white px-8 py-4 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-all duration-300"
            >
              {current.book}
            </button>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 md:px-16 py-28 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-5">{current.experience}</p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">{current.experienceTitle}</h2>
            <div className="space-y-6 text-lg leading-relaxed text-neutral-700 font-light">
              <p>{current.experienceText1}</p>
              <p>{current.experienceText2}</p>
              <p>{current.experienceText3}</p>
            </div>
          </div>
          <div>
            <img src={img("teresa-bedroom-2.jpg")} alt="Camera con vista panoramica" className="rounded-[2rem] shadow-2xl object-cover h-[700px] w-full" />
          </div>
        </section>

        <section className="px-8 md:px-16 pb-28">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-[2rem] h-[700px]">
              <img src={img("hero-terrace.jpg")} alt="Terrazza panoramica" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white max-w-md">
                <p className="uppercase tracking-[0.25em] text-xs mb-4">{current.signatureLabel}</p>
                <h3 className="text-4xl font-light leading-tight">{current.signatureTitle}</h3>
              </div>
            </div>
            <div className="grid gap-6">
              <div className="relative overflow-hidden rounded-[2rem] h-[340px]"><img src={img("bathroom-main.jpg")} alt="Bagno minimal" className="w-full h-full object-cover" /></div>
              <div className="relative overflow-hidden rounded-[2rem] h-[340px]"><img src={img("teresa-bedroom-3.jpg")} alt="Soppalco panoramico" className="w-full h-full object-cover" /></div>
            </div>
          </div>
        </section>

        <section id="apartments" className="py-28 px-8 md:px-16 bg-[#f7f4ef]">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mb-20">
              <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-5">{current.discover}</p>
              <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">{current.discoverTitle}</h2>
              <p className="text-lg text-neutral-700 leading-relaxed font-light">{current.discoverText}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              {Object.entries(apartments).map(([key, apt]) => (
                <button key={key} onClick={() => { setPage(key); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="group block text-left">
                  <div className="overflow-hidden rounded-[2rem] h-[500px] mb-6">
                    <img src={apt.hero} alt={apt.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <p className="uppercase tracking-[0.2em] text-xs text-neutral-500 mb-3">{apt.number}</p>
                  <h3 className="text-3xl font-light mb-4">{apt.name}</h3>
                  <p className="text-neutral-600 leading-relaxed font-light mb-5">{apt.description}</p>
                  <span className="uppercase tracking-[0.2em] text-sm border-b border-black pb-1">{current.viewApartment}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
        <DirectBooking />
        <FinalCTA />
      </>
    );
  }

  function ApartmentPage({ apartment }) {
    return (
      <>
        <section className="relative h-[85vh] bg-cover bg-center flex items-end" style={{ backgroundImage: `url(${apartment.hero})` }}>
          <div className="absolute inset-0 bg-black/35" />
          <div className="relative z-10 px-8 md:px-20 pb-20 text-white max-w-5xl">
            <button onClick={() => { setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="uppercase tracking-[0.2em] text-xs mb-8 border-b border-white/70 pb-1">{current.backHome}</button>
            <p className="uppercase tracking-[0.35em] text-sm mb-5 opacity-90">{apartment.number}</p>
            <h1 className="text-5xl md:text-7xl font-light leading-tight">{apartment.name}</h1>
            <p className="mt-8 text-lg md:text-xl max-w-2xl leading-relaxed text-white/90 font-light">{apartment.description}</p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-8 md:px-16 py-24 grid md:grid-cols-2 gap-20">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-5">{current.apartments}</p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">{current.apartmentIntro}</h2>
            <p className="text-lg leading-relaxed text-neutral-700 font-light">{apartment.description}</p>
            <BookingButtons />
          </div>
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-6">{current.amenities}</p>
            <div className="grid gap-4">
              {apartment.highlights.map((item, index) => (
                <div key={index} className="border-b border-neutral-200 pb-4 text-lg font-light text-neutral-700">{item}</div>
              ))}
            </div>
          </div>
        </section>
        <section className="px-8 md:px-16 pb-28">
          <div className="max-w-7xl mx-auto">
            <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-8">{current.gallery}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {apartment.images.map((src, index) => (
                <div key={src} className={`overflow-hidden rounded-[2rem] ${index === 0 ? "md:col-span-2 md:row-span-2" : ""} aspect-square`}>
                  <img src={src} alt={`${apartment.name} gallery ${index + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>
        </section>
        <DirectBooking />
      </>
    );
  }

  function DirectBooking() {
    return (
      <section id="book" className="bg-white py-28 px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-5">{current.directBooking}</p>
            <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8">{current.directBookingTitle}</h2>
            <div className="space-y-6 text-lg text-neutral-700 leading-relaxed font-light">
              <p>{current.directBookingText1}</p>
              <p>{current.directBookingText2}</p>
            </div>
            <div className="mt-10 grid gap-3 text-neutral-700 font-light">
              <p className="uppercase tracking-[0.25em] text-xs text-neutral-500 mb-2">{current.directBenefitTitle}</p>
              {current.directBenefits.map((benefit) => <span key={benefit}>— {benefit}</span>)}
            </div>
            <BookingButtons />
          </div>
          <div className="overflow-hidden rounded-[2rem] h-[700px] shadow-2xl">
            <img src={img("hero-terrace.jpg")} alt="Terrazza Villa Letizia" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    );
  }

  function FinalCTA() {
    return (
      <section className="relative py-36 px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={img("final-terrace.jpg")} alt="Vista mare Villa Letizia" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <p className="uppercase tracking-[0.25em] text-xs mb-5 opacity-90">Villa Letizia</p>
          <h2 className="text-4xl md:text-6xl font-light leading-tight mb-8">{current.finalTitle}</h2>
          <p className="text-lg md:text-xl leading-relaxed text-white/90 font-light max-w-2xl mx-auto">{current.finalText}</p>
          <button onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })} className="mt-12 bg-white text-black px-10 py-4 uppercase tracking-[0.2em] text-sm hover:bg-neutral-200 transition-all duration-300 rounded-full">
            {current.reserve}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#f7f4ef] text-[#1f1f1f] min-h-screen font-sans">
      <Header />
      {page === "home" && <Home />}
      {page === "riziero" && <ApartmentPage apartment={apartments.riziero} />}
      {page === "nonnaMaria" && <ApartmentPage apartment={apartments.nonnaMaria} />}
      {page === "teresa" && <ApartmentPage apartment={apartments.teresa} />}
    </div>
  );
}
