import React, { useEffect, useState } from 'react';
import {
  Phone,
  Clock,
  Mail,
  Check,
  Plus,
  ChevronDown,
  MapPin,
  ArrowUp,
  ArrowRight,
  Menu,
  X,
  Star,
  Award,
  Activity,
  Sparkles,
  Building2,
  MapPinned,
  Video,
} from 'lucide-react';
import {
  ANANTUM_IMAGES,
  ATTENDANCE_MODALITIES,
  FAQ_ITEMS,
  HERO_PILLARS,
  INTEREST_OPTIONS,
  LONGEVITY_MODULES,
  LONGEVITY_PROGRAMS,
  LONGEVITY_TREATMENTS,
  PATIENT_REVIEWS,
  TEAM_MEMBERS,
  TeamMember,
} from './data/clinicData';
import {
  BrandLogoMark,
  ModuleLineIcon,
  TreatmentLineIcon,
} from './components/DentalIcons';
import { SafeImage } from './components/SafeImage';
import {
  BioAgeTestModal,
  BiomarkerCasesModal,
  BookingModal,
  DetailContent,
  DetailModal,
  DoctorModal,
  LegalModal,
} from './components/ClinicModals';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // FAQ state: keep all open or toggle individual items cleanly
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(FAQ_ITEMS.map((f) => f.id));

  // Inline contact form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactInterest, setContactInterest] = useState(INTEREST_OPTIONS[0]);
  const [contactMessage, setContactMessage] = useState('');
  const [contactPrivacy, setContactPrivacy] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Modals state
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInterest, setBookingInterest] = useState('Valoración inicial');
  const [bookingModality, setBookingModality] = useState('Presencial en Alicante');
  const [bioTestOpen, setBioTestOpen] = useState(false);
  const [activeDetail, setActiveDetail] = useState<DetailContent | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<TeamMember | null>(null);
  const [showFullTeam, setShowFullTeam] = useState(false);
  const [casesOpen, setCasesOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'legal' | 'privacy' | 'cookies' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openBooking = (interest = 'Valoración inicial', modality = 'Presencial en Alicante') => {
    setBookingInterest(interest);
    setBookingModality(modality);
    setBookingOpen(true);
    setMobileMenuOpen(false);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim() || !contactEmail.trim()) {
      setContactError('Por favor completa los campos de Nombre, Teléfono y Email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setContactError('Por favor introduce un correo electrónico válido.');
      return;
    }
    if (!contactPrivacy) {
      setContactError('Debes leer y aceptar la política de privacidad para enviar el formulario.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="inicio" className="min-h-screen bg-[#FBF8F3] text-[#2B2217] overflow-x-clip">
      {/* =====================================================================
          MENÚ — Strict 3-zone top bar contract
      ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#2F2518]/95 backdrop-blur-md border-b border-[#D9B668]/20 py-3.5 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C073] rounded-md"
          >
            <BrandLogoMark className="w-7 h-7 text-[#E2C073]" />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              ANANTUM Clinics
            </span>
          </a>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Menú principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/90"
          >
            <a
              href="#sobre-anantum"
              className="hover:text-[#E2C073] transition-colors whitespace-nowrap shrink-0"
            >
              Sobre ANANTUM
            </a>
            <a
              href="#programas"
              className="hover:text-[#E2C073] transition-colors whitespace-nowrap shrink-0"
            >
              Programas
            </a>
            <a
              href="#tratamientos"
              className="hover:text-[#E2C073] transition-colors whitespace-nowrap shrink-0"
            >
              Tratamientos
            </a>
            <a
              href="#casos-exito"
              className="hover:text-[#E2C073] transition-colors whitespace-nowrap shrink-0"
            >
              Casos de éxito
            </a>
            <a
              href="#preguntas"
              className="hover:text-[#E2C073] transition-colors whitespace-nowrap shrink-0"
            >
              Blog
            </a>
          </nav>

          {/* Zone 3: Primary CTA Button + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking('Valoración inicial')}
              className="px-4 sm:px-5 py-2.5 rounded-md bg-[#C29843] hover:bg-[#A88134] text-white text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C073]"
            >
              Reservar valoración inicial
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-md flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#2F2518] border-t border-[#D9B668]/20 px-6 py-5 space-y-3">
            {[
              { href: '#sobre-anantum', label: 'Sobre ANANTUM' },
              { href: '#programas', label: 'Programas' },
              { href: '#tratamientos', label: 'Tratamientos' },
              { href: '#casos-exito', label: 'Casos de éxito' },
              { href: '#preguntas', label: 'Blog' },
              { href: '#pide-informacion', label: 'Pide información' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-white/90 hover:text-[#E2C073] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* =====================================================================
            HERO SECTION — Full-bleed warm clinic photography + golden-bronze scrim
        ===================================================================== */}
        <section className="relative min-h-[640px] lg:min-h-[700px] flex items-center pt-28 pb-20 overflow-hidden bg-[#2F2518]">
          <div className="absolute inset-0">
            <SafeImage
              src={ANANTUM_IMAGES.heroClinic}
              alt="ANANTUM Clinics — Clínica de longevidad y medicina antienvejecimiento en Alicante"
              className="w-full h-full object-cover object-center"
              fallbackLabel="ANANTUM Clinics"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(44,34,20,0.93) 0%, rgba(56,43,25,0.84) 48%, rgba(56,43,25,0.42) 82%, rgba(56,43,25,0.22) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
            <div className="max-w-2xl">
              <h1 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-semibold text-white leading-[1.12] tracking-tight text-balance">
                Clínica de longevidad y medicina antienvejecimiento
              </h1>

              <p className="text-base sm:text-[17px] text-[#F3ECE0] leading-[1.7] mt-5">
                Te ayudamos a sumar años de vida con salud: más energía, autonomía y claridad mental
                a cualquier edad. Estudiamos tu biología y diseñamos un plan médico de longevidad a
                tu medida, con seguimiento continuo.
              </p>

              <p className="text-sm sm:text-[15px] text-[#DDD2BF] leading-[1.7] mt-4">
                La longevidad no es solo vivir más años: es aumentar tu esperanza de vida saludable,
                el tiempo que vives con autonomía, vitalidad y buenas facultades físicas y mentales.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking('Valoración inicial')}
                  className="px-6 py-3 rounded-md bg-[#C29843] hover:bg-[#A88134] text-white text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C073]"
                >
                  Reservar valoración inicial
                </button>
                <button
                  type="button"
                  onClick={() => setBioTestOpen(true)}
                  className="px-6 py-3 rounded-md border border-white/45 text-white hover:bg-white/10 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Test de edad biológica gratis
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            HERO BOTTOM BAR — The 3 Key Value Pillars (Exact Dentia 3-col strip)
        ===================================================================== */}
        <section className="bg-[#2F2518] border-t border-[#D9B668]/20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {HERO_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    if (pillar.action === 'scroll-about') scrollToSection('sobre-anantum');
                    if (pillar.action === 'open-cases') setCasesOpen(true);
                    if (pillar.action === 'open-biotest') setBioTestOpen(true);
                  }}
                  className={`flex items-center gap-4 py-7 text-left group cursor-pointer transition-colors ${
                    idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                  }`}
                >
                  <div className="w-11 h-11 rounded-full bg-white/5 border border-[#E2C073]/30 flex items-center justify-center text-[#E2C073] shrink-0 group-hover:bg-[#C29843] group-hover:text-white transition-colors">
                    {idx === 0 && <Award className="w-5 h-5" />}
                    {idx === 1 && <Activity className="w-5 h-5" />}
                    {idx === 2 && <Sparkles className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white group-hover:text-[#E2C073] transition-colors">
                      {pillar.label}
                    </p>
                    <p className="text-xs text-[#D6CBB8] mt-0.5 leading-snug">{pillar.sublabel}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SOBRE ANANTUM — Exact Dentia Staggered Two-Photo Editorial Split
        ===================================================================== */}
        <section id="sobre-anantum" className="py-20 lg:py-28 bg-[#FBF8F3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: Staggered Portrait of Cristina Sánchez + Clinic Consultation Suite */}
              <div className="lg:col-span-5">
                <div className="grid grid-cols-12 gap-4 items-start">
                  <div className="col-span-7 rounded-2xl overflow-hidden shadow-md border border-[#E6DAC4] bg-[#F2EADF]">
                    <SafeImage
                      src={ANANTUM_IMAGES.cristina}
                      alt="Cristina Sánchez en ANANTUM Clinics"
                      className="w-full aspect-[3/4] object-cover object-top"
                    />
                  </div>
                  <div className="col-span-5 rounded-2xl overflow-hidden shadow-md border border-[#E6DAC4] bg-[#F2EADF] mt-12 sm:mt-16">
                    <SafeImage
                      src={ANANTUM_IMAGES.consultationSuite}
                      alt="Sala de consulta médica de longevidad en ANANTUM Clinics"
                      className="w-full aspect-[3/4.3] object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Complete Verbatim Copy */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#8F6B28]">Sobre ANANTUM</p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                  Expertos en longevidad con 25 años en el sector salud
                </h2>

                <div className="mt-5 space-y-4 text-[15px] text-[#5C5246] leading-[1.72]">
                  <p>
                    ANANTUM Clinics es una clínica de medicina integrativa y longevidad. Nuestro
                    objetivo es que vivas más años conservando tu energía, tu autonomía y tu
                    claridad mental. A diferencia del antiaging estético, la medicina de longevidad
                    no trata la apariencia: es preventiva, personalizada y medible.
                  </p>
                  <p>
                    Trabajamos sobre los procesos que hacen que el cuerpo envejezca antes de tiempo,
                    como la inflamación crónica, el estrés oxidativo, las células senescentes o la
                    pérdida de función de las mitocondrias. Muchos dependen de cómo comes, te
                    mueves, duermes y gestionas el estrés, y por eso se pueden frenar.
                  </p>
                  <p>
                    Para saber cuáles están acelerados en tu caso medimos biomarcadores metabólicos,
                    hormonales, inflamatorios y nutricionales, y con ellos personalizamos tu plan y
                    comprobamos que funciona.
                  </p>
                  <p>
                    Te atiende un equipo médico multidisciplinar dirigido por el Dr. Víctor M.
                    Soler, con especialistas en nutrición, psicología y preparación física, y un
                    Care Manager que te acompaña en todo el proceso.
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => scrollToSection('como-te-atendemos')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#8F6B28] hover:text-[#2B2217] transition-colors cursor-pointer group"
                  >
                    <span>Conocer la clínica</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            PROGRAMAS DE LONGEVIDAD — Sand Beige Canvas #F2EADF
        ===================================================================== */}
        <section id="programas" className="py-20 lg:py-28 bg-[#F2EADF]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8F6B28]">Programas</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                Programas de longevidad
              </h2>
              <p className="text-[15px] text-[#5C5246] leading-relaxed mt-3.5">
                Planes completos de 3, 6 y 12 meses con médico, analíticas y Care Manager.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-12">
              {LONGEVITY_PROGRAMS.map((program) => (
                <article
                  key={program.id}
                  className="bg-white rounded-2xl p-8 sm:p-9 border border-[#E6DAC4] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#C89F4B] hover:shadow-md"
                >
                  <div>
                    <p className="text-xs font-medium text-[#8F6B28]">{program.duration}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#2B2217] tracking-tight mt-2">
                      {program.title}
                    </h3>
                    <p className="text-[15px] text-[#5C5246] leading-[1.7] mt-4">
                      {program.description}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#F0E7D8] space-y-2.5">
                      {program.includes.map((point) => (
                        <div key={point} className="flex items-start gap-2.5 text-sm text-[#3F3528]">
                          <Check className="w-4 h-4 text-[#C29843] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDetail({
                          kicker: program.duration,
                          title: program.title,
                          description: program.description,
                          bullets: program.includes,
                          interestPreset: 'Programas y módulos',
                        })
                      }
                      className="px-6 py-3 rounded-md bg-[#C29843] hover:bg-[#A88134] text-white text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm"
                    >
                      {program.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            MÓDULOS DE LONGEVIDAD — Warm Ivory Canvas #FBF8F3
        ===================================================================== */}
        <section id="modulos" className="py-20 lg:py-28 bg-[#FBF8F3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8F6B28]">Personalización clínica</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                Módulos de longevidad
              </h2>
              <p className="text-[15px] text-[#5C5246] leading-relaxed mt-3.5">
                Profundizaciones que personalizan tu programa según lo que más te limita.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-12">
              {LONGEVITY_MODULES.map((mod) => (
                <article
                  key={mod.id}
                  onClick={() =>
                    setActiveDetail({
                      kicker: mod.programTag,
                      title: mod.title,
                      description: mod.description,
                      extra: mod.details,
                      bullets: mod.focusPoints,
                      interestPreset: 'Programas y módulos',
                    })
                  }
                  className="group bg-white rounded-2xl p-6 border border-[#E6DAC4] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#C89F4B] hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="text-[#C29843] mb-5">
                      <ModuleLineIcon type={mod.iconType} className="w-10 h-10" />
                    </div>
                    <p className="text-xs font-semibold text-[#8F6B28] tracking-wide">
                      {mod.programTag}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#2B2217] leading-snug mt-1.5">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-[#665B4E] leading-relaxed mt-2.5">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F3ECE0]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDetail({
                          kicker: mod.programTag,
                          title: mod.title,
                          description: mod.description,
                          extra: mod.details,
                          bullets: mod.focusPoints,
                          interestPreset: 'Programas y módulos',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F6B28] group-hover:text-[#2B2217] transition-colors cursor-pointer"
                    >
                      <span>{mod.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            TRATAMIENTOS Y PRUEBAS DE LONGEVIDAD — Exact Dentia 4-Card Services Grid
        ===================================================================== */}
        <section id="tratamientos" className="py-20 lg:py-28 bg-[#F2EADF]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-sm font-medium text-[#8F6B28]">Diagnóstico y terapias</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                Tratamientos y pruebas de longevidad
              </h2>
              <p className="text-[15px] text-[#5C5246] leading-relaxed mt-3.5">
                Pruebas para conocer tu edad biológica real y terapias antienvejecimiento que frenan
                los procesos que aceleran el envejecimiento, siempre pautadas y supervisadas por
                nuestro equipo médico.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {LONGEVITY_TREATMENTS.map((item) => (
                <article
                  key={item.id}
                  onClick={() => {
                    if (item.opensBioTest) {
                      setBioTestOpen(true);
                    } else {
                      setActiveDetail({
                        kicker: 'Tratamientos y pruebas de longevidad',
                        title: item.title,
                        description: item.description,
                        extra: item.details,
                        bullets: item.highlights,
                        interestPreset: 'Tratamientos',
                      });
                    }
                  }}
                  className="group bg-white rounded-2xl p-7 border border-[#E6DAC4] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#C89F4B] hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="text-[#C29843] mb-6 transition-transform duration-200 group-hover:scale-105 origin-left">
                      <TreatmentLineIcon type={item.iconType} className="w-12 h-12" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#2B2217] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#665B4E] leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#F3ECE0] flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#8F6B28] group-hover:text-[#2B2217] transition-colors">
                      {item.linkLabel}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.opensBioTest) {
                          setBioTestOpen(true);
                        } else {
                          setActiveDetail({
                            kicker: 'Tratamientos y pruebas de longevidad',
                            title: item.title,
                            description: item.description,
                            extra: item.details,
                            bullets: item.highlights,
                            interestPreset: 'Tratamientos',
                          });
                        }
                      }}
                      aria-label={item.linkLabel}
                      className="w-9 h-9 rounded-full border border-[#DFD5C3] flex items-center justify-center text-[#7A6F61] group-hover:bg-[#C29843] group-hover:border-[#C29843] group-hover:text-white transition-colors duration-150 shrink-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            CTA INTERMEDIA — Deep Warm Bronze Banner #2F2518
        ===================================================================== */}
        <section className="py-16 lg:py-20 bg-[#2F2518]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-semibold text-white leading-[1.2] tracking-tight text-balance">
                  Empieza hoy a sumar años de vida con salud
                </h2>
                <p className="text-[15px] text-[#E4D9C6] leading-[1.7] mt-4 max-w-2xl">
                  En la valoración inicial un médico estudia tus síntomas, tus analíticas y tus
                  objetivos, te dice qué está acelerando tu envejecimiento y te propone un plan
                  claro para recuperar energía y salud. Sales sabiendo qué hacer, aunque decidas no
                  empezar.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
                <button
                  type="button"
                  onClick={() => openBooking('Valoración inicial')}
                  className="px-6 py-3.5 rounded-md bg-[#C29843] hover:bg-[#A88134] text-white text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  Reservar valoración inicial
                </button>
                <a
                  href="tel:+34613807963"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-[#E2C073] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>Teléfono +34 613 80 79 63</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            EQUIPO MÉDICO EXPERTO EN LONGEVIDAD — Dentia Floating Nameplate Portraits
        ===================================================================== */}
        <section id="equipo" className="py-20 lg:py-28 bg-[#FBF8F3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8F6B28]">Nuestro equipo</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                Equipo médico experto en longevidad
              </h2>
              <p className="text-[15px] text-[#5C5246] leading-relaxed mt-3.5">
                Médicos especialistas en medicina antienvejecimiento, integrativa y preventiva que
                coordinan tu plan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  onClick={() => setSelectedDoctor(member)}
                  className="group relative rounded-2xl overflow-hidden bg-[#F2EADF] border border-[#E6DAC4] shadow-sm transition-transform duration-200 hover:-translate-y-1 cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/4.6] overflow-hidden bg-[#ECE3D3]">
                    {member.image && (
                      <SafeImage
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                    {/* Signature Floating White Nameplate Card */}
                    <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 backdrop-blur-sm p-4 shadow-sm border border-[#EFE7D8]">
                      <h3 className="font-display text-base font-semibold text-[#2B2217] leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[#8F6B28] mt-0.5">{member.role}</p>
                      <p className="text-xs text-[#5C5246] leading-relaxed mt-2">
                        {member.summary}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B2217] group-hover:text-[#8F6B28] mt-3 transition-colors">
                        <span>Ver perfil →</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowFullTeam(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8F6B28] hover:text-[#2B2217] transition-colors cursor-pointer"
              >
                <span>Ver todo el equipo →</span>
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================================
            OPINIONES DE PACIENTES — Sand Beige Canvas #F2EADF
        ===================================================================== */}
        <section id="casos-exito" className="py-20 lg:py-28 bg-[#F2EADF]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8F6B28]">Casos de éxito</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                Opiniones de pacientes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {PATIENT_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="bg-white rounded-2xl p-8 border border-[#E6DAC4] relative text-center flex flex-col items-center justify-between shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 left-6 font-display text-4xl leading-none font-bold text-[#C9A458] select-none"
                  >
                    “
                  </span>

                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#E2C894] bg-[#F2EADF] mt-1 shrink-0">
                      <SafeImage
                        src={review.avatar}
                        alt={`Foto de ${review.author}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div
                      className="flex items-center gap-0.5 text-[#D8AC4E] mt-3.5"
                      aria-label="5 de 5 estrellas en Google"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <p className="text-sm text-[#4A4035] leading-relaxed mt-4">
                      «{review.quote}»
                    </p>
                  </div>

                  <p className="text-xs font-medium text-[#7A6F61] mt-6 pt-4 border-t border-[#F3ECE0] w-full">
                    {review.author}, {review.city}, reseña en Google
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setCasesOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white border border-[#DECFA9] hover:border-[#C29843] text-sm font-medium text-[#2B2217] hover:text-[#8F6B28] transition-colors cursor-pointer shadow-xs"
              >
                <span>Ver casos de éxito con biomarcadores antes y después</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================================
            CÓMO TE ATENDEMOS — Warm Ivory #FBF8F3 + Asymmetric Clinic Photography
        ===================================================================== */}
        <section id="como-te-atendemos" className="py-20 lg:py-28 bg-[#FBF8F3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Copy + 3 Attendance Modalities */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#8F6B28]">Atención flexible</p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                  Cómo te atendemos: en clínica, en centros colaboradores u online
                </h2>
                <p className="text-[15px] text-[#5C5246] leading-[1.7] mt-4">
                  El mismo equipo médico y el mismo seguimiento, estés en Alicante o en cualquier
                  punto de España.
                </p>

                <div className="mt-8 space-y-5">
                  {ATTENDANCE_MODALITIES.map((mod, idx) => (
                    <div
                      key={mod.id}
                      className="p-6 rounded-2xl bg-white border border-[#E6DAC4] flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#C89F4B] transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#F2EADF] text-[#9E7832] flex items-center justify-center shrink-0 mt-0.5">
                          {idx === 0 && <Building2 className="w-5 h-5" />}
                          {idx === 1 && <MapPinned className="w-5 h-5" />}
                          {idx === 2 && <Video className="w-5 h-5" />}
                        </div>
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#2B2217]">
                            {mod.title}
                          </h3>
                          <p className="text-sm text-[#5C5246] leading-relaxed mt-1">
                            {mod.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              if (mod.action === 'scroll-contact') {
                                scrollToSection('pide-informacion');
                              } else if (mod.action === 'book-center') {
                                openBooking(
                                  'Valoración inicial',
                                  'Centros colaboradores en España',
                                );
                              } else {
                                openBooking('Valoración inicial', 'Online en toda España');
                              }
                            }}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F6B28] hover:text-[#2B2217] mt-2.5 transition-colors cursor-pointer"
                          >
                            <span>{mod.linkLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Signature Staggered Luxury Clinic Photography */}
              <div className="lg:col-span-5">
                <div className="space-y-5">
                  <div className="rounded-2xl overflow-hidden shadow-md border border-[#E6DAC4] bg-[#F2EADF]">
                    <SafeImage
                      src={ANANTUM_IMAGES.therapyNad}
                      alt="Sala privada de terapias intravenosas NAD+ en ANANTUM Clinics Alicante"
                      className="w-full aspect-[4/3] object-cover object-center"
                    />
                  </div>
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-7 rounded-2xl overflow-hidden shadow-md border border-[#E6DAC4] bg-[#F2EADF]">
                      <SafeImage
                        src={ANANTUM_IMAGES.consultationSuite}
                        alt="Consulta médica integrativa en Playa de San Juan, Alicante"
                        className="w-full aspect-[4/3] object-cover object-center"
                      />
                    </div>
                    <div className="col-span-5 rounded-2xl bg-[#2F2518] text-white p-5 border border-[#D9B668]/25">
                      <p className="text-xs font-medium text-[#E2C073]">Playa de San Juan</p>
                      <p className="font-display text-lg font-semibold mt-1">Alicante</p>
                      <p className="text-xs text-[#DDD2BF] mt-1.5 leading-relaxed">
                        Atención presencial, centros en España y videoconsulta online.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            PREGUNTAS FRECUENTES — Sand Beige Canvas #F2EADF (All 5 Verbatim)
        ===================================================================== */}
        <section id="preguntas" className="py-20 lg:py-28 bg-[#F2EADF]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <p className="text-sm font-medium text-[#8F6B28]">Todo lo que necesitas saber</p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                  Preguntas frecuentes
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaqIds((prev) =>
                      prev.length === FAQ_ITEMS.length ? [FAQ_ITEMS[0].id] : FAQ_ITEMS.map((f) => f.id),
                    )
                  }
                  className="mt-5 text-xs font-semibold text-[#8F6B28] hover:text-[#2B2217] underline underline-offset-4 cursor-pointer"
                >
                  {openFaqIds.length === FAQ_ITEMS.length
                    ? 'Contraer respuestas'
                    : 'Mostrar todas las respuestas'}
                </button>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#DFD2BC] border-t border-b border-[#DFD2BC]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:text-[#8F6B28]"
                      >
                        <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-[#2B2217] group-hover:text-[#8F6B28] transition-colors">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-[#9E7832] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-6 pr-4 space-y-3 text-sm sm:text-[15px] text-[#4E4438] leading-[1.72]">
                          {faq.paragraphs.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            PIDE INFORMACIÓN — Contact Details + Full Validated Form (#FBF8F3)
        ===================================================================== */}
        <section id="pide-informacion" className="py-20 lg:py-28 bg-[#FBF8F3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left: Clinic Address, Contact & Exact Hours */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#8F6B28]">Contacto directo</p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2B2217] leading-[1.18] tracking-tight mt-2 text-balance">
                  Pide información
                </h2>
                <p className="text-[15px] text-[#5C5246] leading-[1.7] mt-3.5">
                  Déjanos tus datos y el equipo médico te contacta para resolver tus dudas o
                  reservar tu valoración inicial.
                </p>

                <div className="mt-8 space-y-5 pt-7 border-t border-[#E6DAC4]">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F2EADF] text-[#9E7832] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-sm text-[#4A4035] leading-relaxed">
                      <p className="font-semibold text-[#2B2217]">
                        C/ Maestro José Garberí Serrano, 15, B
                      </p>
                      <p>03540 Alicante (Playa de San Juan)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F2EADF] text-[#9E7832] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <a
                        href="tel:+34613807963"
                        className="font-semibold text-[#2B2217] hover:text-[#8F6B28] transition-colors tabular-nums"
                      >
                        +34 613 80 79 63
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F2EADF] text-[#9E7832] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <a
                        href="mailto:info@anantumclinics.com"
                        className="font-semibold text-[#2B2217] hover:text-[#8F6B28] transition-colors"
                      >
                        info@anantumclinics.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F2EADF] text-[#9E7832] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="text-sm text-[#5C5246] space-y-1 leading-relaxed">
                      <p>Lunes, martes, miércoles y viernes: 10:00 a 14:00 y 16:00 a 20:00</p>
                      <p>Jueves: 10:00 a 14:00</p>
                      <p>Sábado y domingo: cerrado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Complete Contact Form */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E6DAC4] shadow-sm">
                  {contactSubmitted ? (
                    <div className="py-10 text-center">
                      <div className="w-14 h-14 mx-auto rounded-full bg-[#F2EADF] border border-[#DFD2BA] flex items-center justify-center text-[#9E7832] mb-4">
                        <Check className="w-7 h-7" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#2B2217]">
                        Mensaje enviado correctamente
                      </h3>
                      <p className="text-sm text-[#5C5246] mt-2 max-w-md mx-auto leading-relaxed">
                        Gracias, <span className="font-medium text-[#2B2217]">{contactName}</span>.
                        Hemos recibido tu consulta sobre{' '}
                        <span className="font-medium text-[#2B2217]">{contactInterest}</span> y el
                        equipo médico de ANANTUM Clinics te contactará muy pronto.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSubmitted(false);
                          setContactName('');
                          setContactPhone('');
                          setContactEmail('');
                          setContactMessage('');
                          setContactPrivacy(false);
                        }}
                        className="mt-6 px-5 py-2.5 rounded-md border border-[#DFD2BC] text-sm font-medium text-[#4A4035] hover:bg-[#F2EADF] transition-colors cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                      {contactError && (
                        <div className="px-4 py-3 rounded-lg bg-[#F7ECE6] border border-[#DDBCA8] text-xs font-medium text-[#8B3E1E]">
                          {contactError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-name"
                            className="block text-xs font-medium text-[#4A4035] mb-1.5"
                          >
                            Nombre
                          </label>
                          <input
                            id="c-name"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Tu nombre"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FBF8F3] border border-[#E2D8C7] text-[#2B2217] placeholder:text-[#A49888] focus:outline-none focus:bg-white focus:border-[#C29843] focus:ring-2 focus:ring-[#C29843]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="c-phone"
                            className="block text-xs font-medium text-[#4A4035] mb-1.5"
                          >
                            Teléfono
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder="+34 600 000 000"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FBF8F3] border border-[#E2D8C7] text-[#2B2217] placeholder:text-[#A49888] focus:outline-none focus:bg-white focus:border-[#C29843] focus:ring-2 focus:ring-[#C29843]/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-email"
                            className="block text-xs font-medium text-[#4A4035] mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="tu@email.com"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FBF8F3] border border-[#E2D8C7] text-[#2B2217] placeholder:text-[#A49888] focus:outline-none focus:bg-white focus:border-[#C29843] focus:ring-2 focus:ring-[#C29843]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="c-interest"
                            className="block text-xs font-medium text-[#4A4035] mb-1.5"
                          >
                            ¿Qué te interesa?
                          </label>
                          <select
                            id="c-interest"
                            value={contactInterest}
                            onChange={(e) => setContactInterest(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FBF8F3] border border-[#E2D8C7] text-[#2B2217] focus:outline-none focus:bg-white focus:border-[#C29843] focus:ring-2 focus:ring-[#C29843]/20"
                          >
                            {INTEREST_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="c-message"
                          className="block text-xs font-medium text-[#4A4035] mb-1.5"
                        >
                          Mensaje
                        </label>
                        <textarea
                          id="c-message"
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Cuéntanos en qué podemos ayudarte..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FBF8F3] border border-[#E2D8C7] text-[#2B2217] placeholder:text-[#A49888] focus:outline-none focus:bg-white focus:border-[#C29843] focus:ring-2 focus:ring-[#C29843]/20 resize-none"
                        />
                      </div>

                      <div className="flex items-start gap-2.5 pt-1">
                        <input
                          id="c-privacy"
                          type="checkbox"
                          checked={contactPrivacy}
                          onChange={(e) => setContactPrivacy(e.target.checked)}
                          className="mt-1 rounded border-[#D4C6AE] accent-[#C29843] cursor-pointer"
                        />
                        <label htmlFor="c-privacy" className="text-xs text-[#5C5246] leading-relaxed cursor-pointer">
                          He leído y acepto la{' '}
                          <button
                            type="button"
                            onClick={() => setLegalDoc('privacy')}
                            className="underline text-[#8F6B28] hover:text-[#2B2217] cursor-pointer"
                          >
                            política de privacidad
                          </button>
                        </label>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="px-8 py-3 rounded-md bg-[#C29843] hover:bg-[#A88134] text-white text-sm font-medium transition-colors duration-150 cursor-pointer shadow-sm whitespace-nowrap"
                        >
                          Enviar
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            PRE-FOOTER GOLDEN CTA BAND (Signature Dentia Satin Gold Band)
        ===================================================================== */}
        <section className="bg-gradient-to-r from-[#C89F4B] via-[#B88E3C] to-[#A47C2F] py-12 lg:py-14">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-white tracking-tight text-center sm:text-left">
              Empieza hoy a sumar años de vida con salud
            </h2>
            <button
              type="button"
              onClick={() => openBooking('Valoración inicial')}
              className="px-6 py-3 rounded-md border border-white/70 text-white hover:bg-white hover:text-[#2B2217] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reservar valoración inicial
            </button>
          </div>
        </section>
      </main>

      {/* =====================================================================
          PIE DE PÁGINA — Deep Warm Bronze #231B11
      ===================================================================== */}
      <footer className="bg-[#231B11] text-[#D2C5AE] pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: ANANTUM Clinics Contact */}
            <div className="md:col-span-5">
              <a
                href="#inicio"
                className="inline-flex items-center gap-2.5 text-white whitespace-nowrap"
              >
                <BrandLogoMark className="w-7 h-7 text-[#E2C073]" />
                <span className="font-display text-xl font-semibold tracking-tight">
                  ANANTUM Clinics
                </span>
              </a>

              <div className="mt-5 space-y-2 text-sm text-[#C4B7A0]">
                <p>C/ Maestro José Garberí Serrano, 15, B, 03540 Alicante</p>
                <p>
                  <a
                    href="tel:+34613807963"
                    className="hover:text-[#E2C073] transition-colors tabular-nums"
                  >
                    +34 613 80 79 63
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@anantumclinics.com"
                    className="hover:text-[#E2C073] transition-colors"
                  >
                    info@anantumclinics.com
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Horario */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Horario</h3>
              <div className="space-y-2 text-sm text-[#C4B7A0] leading-relaxed">
                <p>Lunes, martes, miércoles y viernes: 10:00 a 14:00 y 16:00 a 20:00</p>
                <p>Jueves: 10:00 a 14:00</p>
                <p>Sábado y domingo: cerrado</p>
              </div>
            </div>

            {/* Column 3: Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Navegación</h3>
              <ul className="space-y-2 text-sm text-[#C4B7A0]">
                <li>
                  <a href="#sobre-anantum" className="hover:text-[#E2C073] transition-colors">
                    Sobre ANANTUM
                  </a>
                </li>
                <li>
                  <a href="#programas" className="hover:text-[#E2C073] transition-colors">
                    Programas
                  </a>
                </li>
                <li>
                  <a href="#tratamientos" className="hover:text-[#E2C073] transition-colors">
                    Tratamientos
                  </a>
                </li>
                <li>
                  <a href="#casos-exito" className="hover:text-[#E2C073] transition-colors">
                    Casos de éxito
                  </a>
                </li>
                <li>
                  <a href="#preguntas" className="hover:text-[#E2C073] transition-colors">
                    Preguntas frecuentes
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89A84]">
            <p>© 2026 ANANTUM Clinics</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span className="text-[#C4B7A0]">Información legal:</span>
              <button
                type="button"
                onClick={() => setLegalDoc('legal')}
                className="hover:text-[#E2C073] transition-colors cursor-pointer"
              >
                Aviso legal
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-[#E2C073] transition-colors cursor-pointer"
              >
                Política de privacidad
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalDoc('cookies')}
                className="hover:text-[#E2C073] transition-colors cursor-pointer"
              >
                Política de cookies
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Volver arriba"
                className="ml-2 w-9 h-9 rounded-full bg-[#C29843] hover:bg-[#A88134] text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          INTERACTIVE MODALS
      ===================================================================== */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultInterest={bookingInterest}
        defaultModality={bookingModality}
      />

      <BioAgeTestModal
        isOpen={bioTestOpen}
        onClose={() => setBioTestOpen(false)}
        onBookAssessment={() => openBooking('Valoración inicial')}
      />

      <DetailModal
        detail={activeDetail}
        onClose={() => setActiveDetail(null)}
        onBookWithInterest={(interest) => openBooking(interest)}
      />

      <DoctorModal
        member={selectedDoctor}
        showFullTeam={showFullTeam}
        onClose={() => {
          setSelectedDoctor(null);
          setShowFullTeam(false);
        }}
        onBookAssessment={() => openBooking('Valoración inicial')}
      />

      <BiomarkerCasesModal
        isOpen={casesOpen}
        onClose={() => setCasesOpen(false)}
        onBookAssessment={() => openBooking('Valoración inicial')}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
