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
  HeartPulse,
  Brain,
  SquareActivity,
  MoonStar,
  TrendingUp,
  Dna,
  ArrowUpRight,
  Building,
  Users,
  Laptop,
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
  GOOGLE_REVIEWS_SUMMARY,
  TEAM_MEMBERS,
  TeamMember,
} from './data/clinicData';
import {
  BrandLogoMark,
  ModuleLineIcon,
  TreatmentLineIcon,
} from './components/DentalIcons';
import { SafeImage } from './components/SafeImage';
import { ReviewsCarousel } from './components/ReviewsCarousel';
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

  // FAQ state: todas cerradas al cargar; se abren una a una o todas con el botón
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);
  const [activeModuleId, setActiveModuleId] = useState<string>('focus');
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);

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
    <div id="inicio" className="min-h-screen bg-[#FAFAF8] text-[#2D2D2D] overflow-x-clip">
      {/* =====================================================================
          MENÚ — Strict 3-zone top bar contract
      ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#FFF9F3]/95 backdrop-blur-md border-b border-[#D4C4B0] py-3 shadow-sm'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand */}
          <a
            href="#inicio"
            className={`flex items-center gap-2.5 ${scrolled ? 'text-[#2D2D2D]' : 'text-white'} whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8] rounded-md`}
          >
            <BrandLogoMark className={`w-7 h-7 ${scrolled ? 'text-[#C9AB72]' : 'text-[#E8D4A8]'}`} />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
              ANANTUM Clinics
            </span>
          </a>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Menú principal"
            className={`hidden lg:flex items-center gap-6 text-sm font-medium ${scrolled ? 'text-[#2D2D2D]' : 'text-white/90'}`}
          >
            <a
              href="#sobre-anantum"
              className={`${scrolled ? 'hover:text-[#8C7444]' : 'hover:text-[#E8D4A8]'} transition-colors whitespace-nowrap shrink-0`}
            >
              Sobre ANANTUM
            </a>
            <a
              href="#programas"
              className={`${scrolled ? 'hover:text-[#8C7444]' : 'hover:text-[#E8D4A8]'} transition-colors whitespace-nowrap shrink-0`}
            >
              Programas
            </a>
            <a
              href="#tratamientos"
              className={`${scrolled ? 'hover:text-[#8C7444]' : 'hover:text-[#E8D4A8]'} transition-colors whitespace-nowrap shrink-0`}
            >
              Tratamientos
            </a>
            <a
              href="#casos-exito"
              className={`${scrolled ? 'hover:text-[#8C7444]' : 'hover:text-[#E8D4A8]'} transition-colors whitespace-nowrap shrink-0`}
            >
              Casos de éxito
            </a>
            <a
              href="#preguntas"
              className={`${scrolled ? 'hover:text-[#8C7444]' : 'hover:text-[#E8D4A8]'} transition-colors whitespace-nowrap shrink-0`}
            >
              Blog
            </a>
          </nav>

          {/* Zone 3: Primary CTA Button + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openBooking('Valoración inicial')}
              className="px-4 sm:px-5 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8]"
            >
              Reservar valoración inicial
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden w-10 h-10 rounded-md flex items-center justify-center ${scrolled ? 'text-[#2D2D2D] hover:bg-[#EEE5D7]' : 'text-white hover:bg-white/10'} transition-colors cursor-pointer`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFF9F3] border-t border-[#D4C4B0] px-6 py-5 space-y-3">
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
                className="block py-2 text-sm font-medium text-[#2D2D2D] hover:text-[#8C7444] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* =====================================================================
            HERO SECTION — Vídeo de fondo de la clínica + capa oscura para leer el texto
        ===================================================================== */}
        <section className="relative min-h-[calc(100svh+5rem)] lg:min-h-[calc(100svh+7rem)] flex items-center pt-24 pb-24 lg:pb-36 overflow-hidden bg-[#2D2D2D]">
          <div className="absolute inset-0">
            <video
              className="w-full h-full object-cover object-center"
              src="https://res.cloudinary.com/ddpujsrsg/video/upload/v1796072304/gemini_generated_video_a8553573_f0k9h9.mp4"
              poster={ANANTUM_IMAGES.heroClinic}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(26,26,26,0.62) 0%, rgba(45,45,45,0.45) 42%, rgba(45,45,45,0.12) 70%, rgba(45,45,45,0) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 max-w-2xl [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">
              <h1 className="font-serif text-[clamp(2.2rem,3.55vw,3.2rem)] font-semibold text-white leading-[1.12] tracking-tight text-balance">
                Clínica de longevidad y medicina antienvejecimiento
              </h1>

              <p className="text-base sm:text-[17.5px] text-[#F7F0EB] leading-[1.62] mt-4">
                Te ayudamos a sumar años de vida con salud: más energía, autonomía y claridad mental
                a cualquier edad. Estudiamos tu biología y diseñamos un plan médico de longevidad a
                tu medida, con seguimiento continuo.
              </p>

              <p className="text-base sm:text-[17.5px] text-[#F7F0EB] leading-[1.62] mt-3">
                La longevidad no es solo vivir más años: es aumentar tu esperanza de vida saludable,
                el tiempo que vives con autonomía, vitalidad y buenas facultades físicas y mentales.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openBooking('Valoración inicial')}
                  className="px-6 py-3 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-[15.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8]"
                >
                  Reservar valoración inicial
                </button>
                <button
                  type="button"
                  onClick={() => setBioTestOpen(true)}
                  className="px-6 py-3 rounded-md border border-white/45 text-white hover:bg-white/10 text-[15.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Test de edad biológica gratis
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[22px] overflow-hidden border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] bg-[#1A1A1A] aspect-[16/9.1]">
                {heroVideoPlaying ? (
                  <iframe
                    src="https://fast.wistia.net/embed/iframe/fg7pir5101?videoFoam=false&autoPlay=true&playerColor=C9AB72"
                    title="Cristina Sánchez, fundadora de ANANTUM Clinics, presenta la clínica"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setHeroVideoPlaying(true)}
                    aria-label="Reproducir vídeo de Cristina Sánchez, fundadora de ANANTUM Clinics"
                    className="group absolute inset-0 w-full h-full text-left cursor-pointer"
                  >
                    <SafeImage
                      src="https://anantumclinics.com/assets/media/home-cristina-preview.png"
                      alt="Cristina Sánchez, fundadora de ANANTUM Clinics"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,26,26,0.05)_0%,rgba(26,26,26,0.18)_45%,rgba(26,26,26,0.55)_100%)]"
                    />
                    <span className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center font-serif text-[clamp(1.15rem,2vw,1.6rem)] text-white leading-snug [text-shadow:0_2px_14px_rgba(0,0,0,0.45)]">
                      Tu biología puede volver a estar a tu favor.
                    </span>
                    <span className="absolute left-5 sm:left-7 bottom-5 sm:bottom-6 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
                      <span className="block font-serif text-[clamp(1.15rem,1.9vw,1.55rem)] font-semibold text-white leading-tight">
                        Cristina Sánchez
                      </span>
                      <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#E8D4A8] mt-1">
                        Founder ANANTUM
                      </span>
                    </span>
                    <span className="absolute right-5 sm:right-6 bottom-5 sm:bottom-6 w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-2xl bg-[#C9AB72]/90 group-hover:bg-[#C9AB72] flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-105">
                      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 fill-white ml-1" aria-hidden="true">
                        <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
            </div>
           </div>
          </div>
        </section>

        {/* =====================================================================
            HERO BOTTOM BAR — The 3 Key Value Pillars (Exact Dentia 3-col strip)
        ===================================================================== */}
        <section className="relative z-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 -mt-16 lg:-mt-24">
              {HERO_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    if (pillar.action === 'scroll-about') scrollToSection('sobre-anantum');
                    if (pillar.action === 'open-cases') setCasesOpen(true);
                    if (pillar.action === 'open-biotest') setBioTestOpen(true);
                  }}
                  className="flex items-start gap-3.5 p-5 lg:p-5 text-left group cursor-pointer bg-[#FFF9F3] border border-[#EEE5D7] rounded-2xl shadow-[0_18px_40px_-20px_rgba(45,45,45,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-18px_rgba(45,45,45,0.4)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9AB72]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F7F0EB] border border-[#C9AB72]/40 flex items-center justify-center text-[#8C7444] shrink-0 group-hover:bg-[#C9AB72] group-hover:text-white transition-colors">
                    {idx === 0 && <Award className="w-5 h-5" />}
                    {idx === 1 && <Activity className="w-5 h-5" />}
                    {idx === 2 && <Sparkles className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-[#2D2D2D] leading-snug group-hover:text-[#8C7444] transition-colors">
                      {pillar.label}
                    </p>
                    <p className="text-[13px] text-[#6B5C4E] mt-1 leading-relaxed">{pillar.sublabel}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SOBRE ANANTUM — Exact Dentia Staggered Two-Photo Editorial Split
        ===================================================================== */}
        <section id="sobre-anantum" className="py-20 lg:py-28 bg-[#FAFAF8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: Staggered Portrait of Cristina Sánchez + Clinic Consultation Suite */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-md border border-[#EEE5D7] bg-[#F7F0EB]">
                  <SafeImage
                    src="https://res.cloudinary.com/ddpujsrsg/image/upload/v1796068501/Gemini_Generated_Image_b2hfpdb2hfpdb2hf_h9w9q4.jpg"
                    alt="ANANTUM Clinics, clínica de longevidad en Alicante"
                    className="w-full aspect-[4/5] object-cover object-center"
                  />
                </div>
              </div>

              {/* Right: Complete Verbatim Copy */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#8C7444]">Sobre ANANTUM</p>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.55rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                  Expertos en longevidad con 25 años en el sector salud
                </h2>

                <div className="mt-5 space-y-4 text-[15px] text-[#6B5C4E] leading-[1.72]">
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
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-[15px] font-medium shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8]"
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
            PROGRAMAS DE LONGEVIDAD — Sand Beige Canvas #F7F0EB
        ===================================================================== */}
        <section id="programas" className="py-20 lg:py-28 bg-[#F7F0EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C7444]">Programas</p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                Programas de longevidad
              </h2>
              <p className="text-[15px] text-[#6B5C4E] leading-relaxed mt-3">
                Un enfoque médico personalizado para vivir más y mejor.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 mt-12">
              {LONGEVITY_PROGRAMS.map((program, index) => {
                const openDetail = () =>
                  setActiveDetail({
                    kicker: program.duration,
                    title: program.title,
                    description: program.description,
                    bullets: program.includes,
                    interestPreset: 'Programas y módulos',
                  });
                return (
                  <article key={program.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={openDetail}
                      className="block overflow-hidden rounded-lg bg-[#EEE5D7] cursor-pointer"
                      aria-label={`Ver ${program.title}`}
                    >
                      <SafeImage
                        src={program.image}
                        alt={`Programa ${program.title} en ANANTUM Clinics, Alicante`}
                        className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>

                    <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#8C7444] mt-5">
                      {String(index + 1).padStart(2, '0')} / {program.duration}
                    </p>
                    <h3 className="font-display text-[1.6rem] font-semibold text-[#2D2D2D] tracking-tight mt-2">
                      {program.title}
                    </h3>
                    <p className="text-[15px] text-[#3A3A36] leading-[1.65] mt-2.5">
                      {program.shortDescription}
                    </p>

                    <div className="mt-auto">
                      <div className="mt-6 pt-5 border-t border-[#D4C4B0] flex items-center gap-3">
                        {program.statValue ? (
                          <span className="font-serif text-2xl font-semibold text-[#8C7444] leading-none">
                            {program.statValue}
                          </span>
                        ) : (
                          <HeartPulse className="w-7 h-7 text-[#8C7444]" strokeWidth={1.5} />
                        )}
                        <span className="text-sm text-[#2D2D2D]">{program.statLabel}</span>
                      </div>
                      <button
                        type="button"
                        onClick={openDetail}
                        className="mt-5 self-start inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-[15px] font-medium shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8]"
                      >
                        Descubrir programa
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            MÓDULOS DE LONGEVIDAD — Warm Ivory Canvas #FAFAF8
        ===================================================================== */}
        <section id="modulos" className="py-20 lg:py-28 bg-[#FAFAF8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8C7444]">Personalización clínica</p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                Módulos de longevidad
              </h2>
              <p className="text-[15px] text-[#6B5C4E] leading-relaxed mt-3.5">
                Profundizaciones que personalizan tu programa según lo que más te limita.
              </p>
            </div>

            {(() => {
              const icons = {
                focus: Brain,
                reset: SquareActivity,
                serenity: MoonStar,
                shape: TrendingUp,
                prevent: Dna,
              } as const;
              const idx = Math.max(
                0,
                LONGEVITY_MODULES.findIndex((m) => m.id === activeModuleId),
              );
              const mod = LONGEVITY_MODULES[idx];
              const shortName = mod.programTag.replace(/^Programa\s+/i, '');
              const openDetail = () =>
                setActiveDetail({
                  kicker: mod.programTag,
                  title: mod.title,
                  description: mod.description,
                  extra: mod.details,
                  bullets: mod.focusPoints,
                  interestPreset: 'Programas y módulos',
                });
              return (
                <div className="mt-10">
                  <div
                    role="tablist"
                    aria-label="Módulos de longevidad"
                    className="grid grid-cols-5 border-b border-[#D4C4B0]"
                  >
                    {LONGEVITY_MODULES.map((m) => {
                      const Icon = icons[m.iconType];
                      const active = m.id === mod.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveModuleId(m.id)}
                          className={`relative flex flex-col items-center gap-2 pt-2 pb-3.5 cursor-pointer transition-colors ${
                            active ? 'text-[#8C7444]' : 'text-[#8D8D8D] hover:text-[#2D2D2D]'
                          }`}
                        >
                          <Icon className="w-6 h-6" strokeWidth={1.5} />
                          <span className={`text-[11px] sm:text-[13px] tracking-[0.06em] uppercase ${active ? 'font-semibold' : 'font-medium'}`}>
                            {m.programTag.replace(/^Programa\s+/i, '')}
                          </span>
                          <span
                            className={`absolute left-0 right-0 -bottom-px h-[2px] transition-colors ${
                              active ? 'bg-[#C9AB72]' : 'bg-transparent'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={mod.id}
                    role="tabpanel"
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mt-7 animate-[fadeIn_0.35s_ease]"
                  >
                    <div className="overflow-hidden rounded-lg bg-[#EEE5D7]">
                      <SafeImage
                        src={mod.image || ANANTUM_IMAGES.heroClinic}
                        alt={`${mod.title} — ${mod.programTag} en ANANTUM Clinics, Alicante`}
                        className="w-full aspect-[9/8] object-cover"
                      />
                    </div>
                    <div className="md:py-4 flex flex-col justify-center">
                      <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#8C7444]">
                        {String(idx + 1).padStart(2, '0')} — {mod.programTag}
                      </p>
                      <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold text-[#2D2D2D] tracking-tight leading-tight mt-3">
                        {mod.title}
                      </h3>
                      <p className="text-[16px] text-[#6B5C4E] leading-[1.65] mt-3">
                        {mod.description}
                      </p>
                      {mod.panelText && (
                        <p className="text-[15px] text-[#3A3A36] leading-[1.7] mt-4">
                          {mod.panelText}
                        </p>
                      )}
                      <ul className="mt-5 space-y-2.5">
                        {mod.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-[#3A3A36]">
                            <Check className="w-4 h-4 text-[#C9AB72] shrink-0 mt-[3px]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 pt-6 border-t border-[#D4C4B0]">
                        <button
                          type="button"
                          onClick={openDetail}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-[15px] font-medium shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4A8]"
                        >
                          Descubrir {shortName}
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* =====================================================================
            TRATAMIENTOS Y PRUEBAS DE LONGEVIDAD — Exact Dentia 4-Card Services Grid
        ===================================================================== */}
        <section id="tratamientos" className="py-20 lg:py-28 bg-[#F7F0EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-sm font-medium text-[#8C7444]">Diagnóstico y terapias</p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                Tratamientos y pruebas de longevidad
              </h2>
              <p className="text-[15px] text-[#6B5C4E] leading-relaxed mt-3.5">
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
                  className="group bg-white rounded-2xl p-7 border border-[#EEE5D7] flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#C9AB72] hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="text-[#C9AB72] mb-6 transition-transform duration-200 group-hover:scale-105 origin-left">
                      <TreatmentLineIcon type={item.iconType} className="w-12 h-12" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#2D2D2D] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6B5C4E] leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#F7F0EB] flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#8C7444] group-hover:text-[#2D2D2D] transition-colors">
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
                      className="w-9 h-9 rounded-full border border-[#D4C4B0] flex items-center justify-center text-[#8D8D8D] group-hover:bg-[#C9AB72] group-hover:border-[#C9AB72] group-hover:text-white transition-colors duration-150 shrink-0 cursor-pointer"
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
            CTA INTERMEDIA — Deep Warm Bronze Banner #2D2D2D
        ===================================================================== */}
        <section className="relative py-16 lg:py-20 bg-[#2D2D2D] overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="https://res.cloudinary.com/ddpujsrsg/video/upload/v1796122367/gemini_generated_video_dddd034d_yn7y0t.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(26,26,26,0.72) 0%, rgba(45,45,45,0.55) 55%, rgba(45,45,45,0.4) 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 [text-shadow:0_1px_10px_rgba(0,0,0,0.3)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h2 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-semibold text-white leading-[1.2] tracking-tight text-balance">
                  Empieza hoy a sumar años de vida con salud
                </h2>
                <p className="text-[15px] text-[#EEE5D7] leading-[1.7] mt-4 max-w-2xl">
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
                  className="w-full sm:w-auto lg:w-64 px-6 py-3.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  Reservar valoración inicial
                </button>
                <a
                  href="tel:+34613807963"
                  aria-label="Llamar a ANANTUM Clinics al +34 613 80 79 63"
                  className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md border border-white/60 bg-white/5 hover:bg-white hover:text-[#2D2D2D] text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap tabular-nums backdrop-blur-[2px]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Llamar al +34 613 80 79 63</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            EQUIPO MÉDICO EXPERTO EN LONGEVIDAD — Dentia Floating Nameplate Portraits
        ===================================================================== */}
        <section id="equipo" className="py-20 lg:py-28 bg-[#FAFAF8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-4">
                <span className="h-px w-10 sm:w-16 bg-[#C9AB72]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#8C7444]">
                  Nuestro equipo
                </p>
                <span className="h-px w-10 sm:w-16 bg-[#C9AB72]" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#2D2D2D] leading-[1.12] tracking-tight mt-3 text-balance">
                Especialistas en longevidad
              </h2>
              <p className="text-[16px] text-[#3A3A36] leading-relaxed mt-3">
                Un equipo médico multidisciplinar, con experiencia en salud integrativa y medicina
                preventiva.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 mt-12">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  onClick={() => setSelectedDoctor(member)}
                  className="group relative flex flex-col cursor-pointer rounded-2xl"
                >
                  <div className="relative aspect-[5/4.2] rounded-t-2xl overflow-hidden bg-[#EEE5D7]">
                    {member.image && (
                      <SafeImage
                        src={member.image}
                        alt={`${member.name}, ${member.role} en ANANTUM Clinics Alicante`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="relative flex-1 rounded-b-2xl bg-[#FFF9F3] border border-t-0 border-[#EEE5D7] shadow-[0_8px_24px_-12px_rgba(45,45,45,0.18)] p-5 lg:p-6 flex items-start gap-4 transition-shadow duration-200 group-hover:shadow-[0_14px_32px_-14px_rgba(45,45,45,0.28)]">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-[1.3rem] lg:text-[1.4rem] font-semibold text-[#2D2D2D] leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#8C7444] mt-1.5 leading-snug">
                        {member.role}
                      </p>
                      <p className="text-[14px] text-[#3A3A36] leading-relaxed mt-2.5">
                        {member.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedDoctor(member);
                      }}
                      aria-label={`Ver perfil de ${member.name}`}
                      className="shrink-0 mt-6 w-10 h-10 rounded-full bg-[#F5E3D0] text-[#2D2D2D] flex items-center justify-center transition-colors group-hover:bg-[#C9AB72] group-hover:text-white cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowFullTeam(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8C7444] hover:text-[#2D2D2D] transition-colors cursor-pointer"
              >
                <span>Ver todo el equipo →</span>
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================================
            OPINIONES DE PACIENTES — Sand Beige Canvas #F7F0EB
        ===================================================================== */}
        <section id="casos-exito" className="py-20 lg:py-28 bg-[#F7F0EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-medium text-[#8C7444]">Casos de éxito</p>
              <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                Opiniones de pacientes
              </h2>
              <a
                href={GOOGLE_REVIEWS_SUMMARY.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-[15px] text-[#2D2D2D] hover:text-[#8C7444] transition-colors"
              >
                <span className="font-semibold">{GOOGLE_REVIEWS_SUMMARY.rating}</span>
                <span className="flex items-center gap-0.5 text-[#C9AB72]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </span>
                <span className="text-[#6B5C4E] underline underline-offset-4 decoration-[#D4C4B0]">
                  {GOOGLE_REVIEWS_SUMMARY.total} reseñas en Google
                </span>
              </a>
            </div>

            <div className="mt-12">
              <ReviewsCarousel reviews={PATIENT_REVIEWS} />
            </div>

          </div>
        </section>

        {/* =====================================================================
            CÓMO TE ATENDEMOS — Warm Ivory #FAFAF8 + Asymmetric Clinic Photography
        ===================================================================== */}
        <section id="como-te-atendemos" className="py-20 lg:py-28 bg-[#FAFAF8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4">
                  <span className="h-px w-12 bg-[#C9AB72]" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C7444]">
                    Atención flexible
                  </p>
                </div>
                <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#2D2D2D] leading-[1.12] tracking-tight mt-3">
                  Cómo te atendemos
                </h2>
                <p className="text-[16px] text-[#3A3A36] leading-[1.65] mt-4 max-w-xl">
                  El mismo equipo médico y el mismo seguimiento, estés en Alicante o en cualquier
                  punto de España.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                  {ATTENDANCE_MODALITIES.map((mod, idx) => {
                    const Icon = idx === 0 ? Building : idx === 1 ? Users : Laptop;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => {
                          if (mod.action === 'scroll-contact') {
                            scrollToSection('pide-informacion');
                          } else if (mod.action === 'book-center') {
                            openBooking('Valoración inicial', 'Centros colaboradores en España');
                          } else {
                            openBooking('Valoración inicial', 'Online en toda España');
                          }
                        }}
                        className="group text-left p-5 rounded-2xl bg-[#FFF9F3] border border-[#EEE5D7] flex flex-col hover:border-[#C9AB72] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(45,45,45,0.25)] transition-all duration-200 cursor-pointer"
                      >
                        <span className="w-11 h-11 rounded-full bg-[#F5E3D0] text-[#8C7444] flex items-center justify-center">
                          <Icon className="w-5 h-5" strokeWidth={1.6} />
                        </span>
                        <h3 className="font-display text-[17px] font-semibold text-[#2D2D2D] leading-snug mt-4">
                          {mod.title}
                        </h3>
                        <p className="text-[13.5px] text-[#6B5C4E] leading-relaxed mt-1.5 flex-1">
                          {mod.description}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8C7444] group-hover:text-[#2D2D2D] mt-4 transition-colors">
                          {mod.linkLabel}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden shadow-md bg-[#F7F0EB]">
                  <SafeImage
                    src={ANANTUM_IMAGES.therapyNad}
                    alt="Sala de tratamientos de ANANTUM Clinics en Playa de San Juan, Alicante"
                    className="w-full aspect-[4/3.4] object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            PREGUNTAS FRECUENTES — Sand Beige Canvas #F7F0EB (All 5 Verbatim)
        ===================================================================== */}
        <section id="preguntas" className="py-20 lg:py-28 bg-[#F7F0EB]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <p className="text-sm font-medium text-[#8C7444]">Todo lo que necesitas saber</p>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                  Preguntas frecuentes
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaqIds((prev) =>
                      prev.length === FAQ_ITEMS.length ? [] : FAQ_ITEMS.map((f) => f.id),
                    )
                  }
                  className="mt-5 text-xs font-semibold text-[#8C7444] hover:text-[#2D2D2D] underline underline-offset-4 cursor-pointer"
                >
                  {openFaqIds.length === FAQ_ITEMS.length
                    ? 'Contraer respuestas'
                    : 'Mostrar todas las respuestas'}
                </button>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#D4C4B0] border-t border-b border-[#D4C4B0]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqIds.includes(faq.id);
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:text-[#8C7444]"
                      >
                        <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-[#2D2D2D] group-hover:text-[#8C7444] transition-colors">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-[#8C7444] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-6 pr-4 space-y-3 text-sm sm:text-[15px] text-[#3A3A36] leading-[1.72]">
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
            PIDE INFORMACIÓN — Contact Details + Full Validated Form (#FAFAF8)
        ===================================================================== */}
        <section id="pide-informacion" className="py-20 lg:py-28 bg-[#FAFAF8]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left: Clinic Address, Contact & Exact Hours */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#8C7444]">Contacto directo</p>
                <h2 className="font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-semibold text-[#2D2D2D] leading-[1.18] tracking-tight mt-2 text-balance">
                  Pide información
                </h2>
                <p className="text-[15px] text-[#6B5C4E] leading-[1.7] mt-3.5">
                  Déjanos tus datos y el equipo médico te contacta para resolver tus dudas o
                  reservar tu valoración inicial.
                </p>

                <div className="mt-8 space-y-5 pt-7 border-t border-[#EEE5D7]">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F7F0EB] text-[#8C7444] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <a
                        href="tel:+34613807963"
                        className="font-semibold text-[#2D2D2D] hover:text-[#8C7444] transition-colors tabular-nums"
                      >
                        +34 613 80 79 63
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F7F0EB] text-[#8C7444] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <a
                        href="mailto:info@anantumclinics.com"
                        className="font-semibold text-[#2D2D2D] hover:text-[#8C7444] transition-colors"
                      >
                        info@anantumclinics.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#F7F0EB] text-[#8C7444] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="text-sm text-[#6B5C4E] space-y-1 leading-relaxed">
                      <p>Lunes, martes, miércoles y viernes: 10:00 a 14:00 y 16:00 a 20:00</p>
                      <p>Jueves: 10:00 a 14:00</p>
                      <p>Sábado y domingo: cerrado</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="rounded-2xl overflow-hidden border border-[#EEE5D7] shadow-sm bg-[#F7F0EB]">
                    <iframe
                      title="Mapa de ANANTUM Clinics en Playa de San Juan, Alicante"
                      src="https://www.google.com/maps?q=ANANTUM+Clinics,+Calle+Maestro+Jos%C3%A9+Garber%C3%AD+Serrano+15,+03540+Alicante&hl=es&z=16&output=embed"
                      className="w-full h-[260px] block border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                  <a
                    href="https://www.google.com/maps?cid=5610888417213050749"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-[#8C7444] hover:text-[#2D2D2D] transition-colors"
                  >
                    Cómo llegar
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right: Complete Contact Form */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#EEE5D7] shadow-sm">
                  {contactSubmitted ? (
                    <div className="py-10 text-center">
                      <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F0EB] border border-[#D4C4B0] flex items-center justify-center text-[#8C7444] mb-4">
                        <Check className="w-7 h-7" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#2D2D2D]">
                        Mensaje enviado correctamente
                      </h3>
                      <p className="text-sm text-[#6B5C4E] mt-2 max-w-md mx-auto leading-relaxed">
                        Gracias, <span className="font-medium text-[#2D2D2D]">{contactName}</span>.
                        Hemos recibido tu consulta sobre{' '}
                        <span className="font-medium text-[#2D2D2D]">{contactInterest}</span> y el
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
                        className="mt-6 px-5 py-2.5 rounded-md border border-[#D4C4B0] text-sm font-medium text-[#3A3A36] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                      {contactError && (
                        <div className="px-4 py-3 rounded-lg bg-[#F5E3D0] border border-[#F5E3D0] text-xs font-medium text-[#8B3E1E]">
                          {contactError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-name"
                            className="block text-xs font-medium text-[#3A3A36] mb-1.5"
                          >
                            Nombre
                          </label>
                          <input
                            id="c-name"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Tu nombre"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:bg-white focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="c-phone"
                            className="block text-xs font-medium text-[#3A3A36] mb-1.5"
                          >
                            Teléfono
                          </label>
                          <input
                            id="c-phone"
                            type="tel"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder="+34 600 000 000"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:bg-white focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="c-email"
                            className="block text-xs font-medium text-[#3A3A36] mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="tu@email.com"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:bg-white focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="c-interest"
                            className="block text-xs font-medium text-[#3A3A36] mb-1.5"
                          >
                            ¿Qué te interesa?
                          </label>
                          <select
                            id="c-interest"
                            value={contactInterest}
                            onChange={(e) => setContactInterest(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#EEE5D7] text-[#2D2D2D] focus:outline-none focus:bg-white focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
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
                          className="block text-xs font-medium text-[#3A3A36] mb-1.5"
                        >
                          Mensaje
                        </label>
                        <textarea
                          id="c-message"
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Cuéntanos en qué podemos ayudarte..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#FAFAF8] border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:bg-white focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20 resize-none"
                        />
                      </div>

                      <div className="flex items-start gap-2.5 pt-1">
                        <input
                          id="c-privacy"
                          type="checkbox"
                          checked={contactPrivacy}
                          onChange={(e) => setContactPrivacy(e.target.checked)}
                          className="mt-1 rounded border-[#D4C4B0] accent-[#C9AB72] cursor-pointer"
                        />
                        <label htmlFor="c-privacy" className="text-xs text-[#6B5C4E] leading-relaxed cursor-pointer">
                          He leído y acepto la{' '}
                          <button
                            type="button"
                            onClick={() => setLegalDoc('privacy')}
                            className="underline text-[#8C7444] hover:text-[#2D2D2D] cursor-pointer"
                          >
                            política de privacidad
                          </button>
                        </label>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="px-8 py-3 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors duration-150 cursor-pointer shadow-sm whitespace-nowrap"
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

      </main>

      {/* =====================================================================
          PIE DE PÁGINA — Deep Warm Bronze #2D2D2D
      ===================================================================== */}
      <footer className="bg-[#2D2D2D] text-[#D4C4B0] pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: ANANTUM Clinics Contact */}
            <div className="md:col-span-5">
              <a
                href="#inicio"
                className="inline-flex items-center gap-2.5 text-white whitespace-nowrap"
              >
                <BrandLogoMark className="w-7 h-7 text-[#E8D4A8]" />
                <span className="font-display text-xl font-semibold tracking-tight">
                  ANANTUM Clinics
                </span>
              </a>

              <div className="mt-5 space-y-2 text-sm text-[#D4C4B0]">
                <p>C/ Maestro José Garberí Serrano, 15, B, 03540 Alicante</p>
                <p>
                  <a
                    href="tel:+34613807963"
                    className="hover:text-[#E8D4A8] transition-colors tabular-nums"
                  >
                    +34 613 80 79 63
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@anantumclinics.com"
                    className="hover:text-[#E8D4A8] transition-colors"
                  >
                    info@anantumclinics.com
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Horario */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Horario</h3>
              <div className="space-y-2 text-sm text-[#D4C4B0] leading-relaxed">
                <p>Lunes, martes, miércoles y viernes: 10:00 a 14:00 y 16:00 a 20:00</p>
                <p>Jueves: 10:00 a 14:00</p>
                <p>Sábado y domingo: cerrado</p>
              </div>
            </div>

            {/* Column 3: Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold text-white mb-4">Navegación</h3>
              <ul className="space-y-2 text-sm text-[#D4C4B0]">
                <li>
                  <a href="#sobre-anantum" className="hover:text-[#E8D4A8] transition-colors">
                    Sobre ANANTUM
                  </a>
                </li>
                <li>
                  <a href="#programas" className="hover:text-[#E8D4A8] transition-colors">
                    Programas
                  </a>
                </li>
                <li>
                  <a href="#tratamientos" className="hover:text-[#E8D4A8] transition-colors">
                    Tratamientos
                  </a>
                </li>
                <li>
                  <a href="#casos-exito" className="hover:text-[#E8D4A8] transition-colors">
                    Casos de éxito
                  </a>
                </li>
                <li>
                  <a href="#preguntas" className="hover:text-[#E8D4A8] transition-colors">
                    Preguntas frecuentes
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8D8D8D]">
            <p>© 2026 ANANTUM Clinics</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span className="text-[#D4C4B0]">Información legal:</span>
              <button
                type="button"
                onClick={() => setLegalDoc('legal')}
                className="hover:text-[#E8D4A8] transition-colors cursor-pointer"
              >
                Aviso legal
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-[#E8D4A8] transition-colors cursor-pointer"
              >
                Política de privacidad
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalDoc('cookies')}
                className="hover:text-[#E8D4A8] transition-colors cursor-pointer"
              >
                Política de cookies
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Volver arriba"
                className="ml-2 w-9 h-9 rounded-full bg-[#C9AB72] hover:bg-[#8C7444] text-white flex items-center justify-center transition-colors cursor-pointer shadow-sm"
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
