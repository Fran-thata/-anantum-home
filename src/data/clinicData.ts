export interface LongevityProgram {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  duration: string;
  includes: string[];
  shortDescription: string;
  image: string;
  statValue?: string;
  statLabel: string;
}

export interface LongevityModule {
  id: string;
  programTag: string;
  title: string;
  description: string;
  linkLabel: string;
  details: string;
  focusPoints: string[];
  iconType: 'focus' | 'reset' | 'serenity' | 'shape' | 'prevent';
  image?: string;
  panelText?: string;
}

export interface LongevityTreatment {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  details: string;
  highlights: string[];
  iconType: 'bioage' | 'epigenetic' | 'nad' | 'hyperbaric';
  opensBioTest?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  summary: string;
  image?: string;
  initials: string;
  bio: string;
  specialties: string[];
}

export interface PatientReview {
  id: string;
  quote: string;
  author: string;
  date: string;
  rating: number;
}

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: '5,0',
  total: 10,
  url: 'https://www.google.com/maps?cid=5610888417213050749',
};

export interface BiomarkerCase {
  id: string;
  patientLabel: string;
  program: string;
  duration: string;
  metrics: {
    label: string;
    before: string;
    after: string;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  paragraphs: string[];
}

export const ANANTUM_IMAGES = {
  heroClinic: `${import.meta.env.BASE_URL}src/assets/images/anantum_hero_clinic_1796045447426.jpg`,
  cristina: `${import.meta.env.BASE_URL}src/assets/images/anantum_about_cristina_1796045448203.jpg`,
  drVictor: `${import.meta.env.BASE_URL}src/assets/images/anantum_doctor_victor_1796045455440.jpg`,
  draErika: `${import.meta.env.BASE_URL}src/assets/images/anantum_doctor_erika_1796045451065.jpg`,
  therapyNad: `${import.meta.env.BASE_URL}src/assets/images/anantum_therapy_nad_1796045459191.jpg`,
  consultationSuite: `${import.meta.env.BASE_URL}src/assets/images/anantum_hyperbaric_wellness_1796045460316.jpg`,
  avatar1: `${import.meta.env.BASE_URL}src/assets/images/avatar_bryan_1796038235694.jpg`,
  avatar2: `${import.meta.env.BASE_URL}src/assets/images/avatar_michael_1796038235565.jpg`,
  avatar3: `${import.meta.env.BASE_URL}src/assets/images/avatar_robert_1796038236096.jpg`,
};

export const HERO_PILLARS = [
  {
    id: 'experience',
    label: '25 años en el sector salud',
    sublabel: 'Experiencia clínica en medicina integrativa y preventiva',
    action: 'scroll-about' as const,
  },
  {
    id: 'biomarkers',
    label: 'Resultados medibles con tus biomarcadores',
    sublabel: 'Analíticas metabólicas, hormonales, inflamatorias y nutricionales',
    action: 'open-cases' as const,
  },
  {
    id: 'biotest',
    label: 'Test de edad biológica gratis para empezar',
    sublabel: 'Descubre cómo envejece tu organismo en menos de 2 minutos',
    action: 'open-biotest' as const,
  },
];

export const LONGEVITY_PROGRAMS: LongevityProgram[] = [
  {
    id: 'soberania-biologica',
    title: 'Soberanía Biológica',
    description:
      'Programa de rejuvenecimiento biológico de 6 meses, con analítica de más de 80 biomarcadores y genómica, para reducir tu edad biológica.',
    ctaLabel: 'Ver Soberanía Biológica',
    duration: '6 meses',
    includes: [
      'Analítica avanzada de más de 80 biomarcadores y estudio genómico',
      'Evaluación y seguimiento continuo con el equipo médico y Care Manager',
      'Comparativa de evolución biológica antes y después del programa',
    ],
    shortDescription:
      'Conoce tu edad biológica y trabaja sobre los factores que influyen en tu envejecimiento.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796075084/Captura_de_pantalla_2026-11-30_224354_fbnlgu.png',
    statValue: '+80',
    statLabel: 'Biomarcadores y estudio genómico',
  },
  {
    id: 'optimizacion-a-medida',
    title: 'Optimización a medida',
    description:
      'El plan principal de ANANTUM: partimos de tus síntomas, tus analíticas y tu contexto para diseñar un abordaje médico personalizado, sin protocolos cerrados.',
    ctaLabel: 'Ver plan a medida',
    duration: '3, 6 y 12 meses',
    includes: [
      'Diseño médico individualizado según tus objetivos y analíticas previas',
      'Integración de nutrición, psicología, preparación física y módulos específicos',
      'Acompañamiento cercano de tu Care Manager durante todo el recorrido',
    ],
    shortDescription:
      'Un programa médico adaptado a tus necesidades, tu salud y tus objetivos personales.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796075039/Gemini_Generated_Image_9qlwi49qlwi49qlw_ff5nhc.jpg',
    statLabel: 'Seguimiento médico y Care Manager',
  },
];

export const LONGEVITY_MODULES: LongevityModule[] = [
  {
    id: 'focus',
    programTag: 'Programa FOCUS',
    title: 'Tratamiento de la niebla mental',
    description: 'Concentración, memoria y claridad mental.',
    linkLabel: 'Ver FOCUS',
    details:
      'Abordaje clínico orientado a recuperar la agilidad cognitiva, la atención sostenida y el rendimiento intelectual identificando causas inflamatorias, metabólicas o de descanso.',
    focusPoints: [
      'Evaluación de marcadores neuroinflamatorios y micronutrientes clave',
      'Estrategias médicas para claridad mental y memoria operativa',
      'Seguimiento de energía cognitiva a lo largo del día',
    ],
    iconType: 'focus',
    panelText:
      'Si te cuesta concentrarte, olvidas cosas o sientes la mente lenta y cansada, no tienes por qué asumirlo como algo normal de la edad. En FOCUS buscamos qué hay detrás (inflamación, déficits de micronutrientes, alteraciones metabólicas o falta de descanso) para que recuperes la claridad mental y la energía durante el día.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796076488/niebla-mental-1_xxxtje.jpg',
  },
  {
    id: 'reset',
    programTag: 'Programa RESET',
    title: 'Microbiota intestinal',
    description: 'Disbiosis, digestión e inflamación.',
    linkLabel: 'Ver RESET',
    details:
      'Protocolo integrativo dirigido a restaurar el equilibrio de la microbiota, mejorar la barrera intestinal y reducir la inflamación sistémica de bajo grado.',
    focusPoints: [
      'Estudio digestivo y de disbiosis intestinal',
      'Reequilibrio nutricional y modulación de la inflamación',
      'Mejora de la absorción de nutrientes y bienestar diario',
    ],
    iconType: 'reset',
    panelText:
      'Hinchazón, digestiones pesadas, cansancio o inflamación que no se va suelen tener su origen en el intestino. En RESET estudiamos tu microbiota y tu digestión para reequilibrarla, reforzar la barrera intestinal y reducir la inflamación que afecta a todo tu organismo.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796123492/dolor_de_estomago_inflamacion_disbiosis_2_sjcfma.jpg',
  },
  {
    id: 'serenity',
    programTag: 'Programa SERENITY',
    title: 'Estrés crónico e insomnio',
    description: 'Estrés, cortisol alto e insomnio.',
    linkLabel: 'Ver SERENITY',
    details:
      'Intervención médica y psicológica centrada en regular el eje del estrés, normalizar la curva de cortisol y consolidar un sueño profundo y reparador.',
    focusPoints: [
      'Evaluación del ritmo circadiano y perfil de cortisol',
      'Apoyo integrativo médico y psicológico frente al agotamiento',
      'Protocolos prácticos para higiene y arquitectura del sueño',
    ],
    iconType: 'serenity',
    panelText:
      'El estrés mantenido y el mal descanso aceleran el envejecimiento y afectan a tu energía, tu humor y tu salud. En SERENITY analizamos tu cortisol y tu ritmo de sueño, y combinamos apoyo médico y psicológico para que vuelvas a dormir bien y gestionar el estrés con más calma.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796123416/Estr%C3%A9s_e_insomnio_ramjwd.jpg',
  },
  {
    id: 'shape',
    programTag: 'Programa SHAPE',
    title: 'Resistencia a la insulina',
    description: 'Grasa abdominal y composición corporal.',
    linkLabel: 'Ver SHAPE',
    details:
      'Plan metabólico orientado a mejorar la sensibilidad a la insulina, preservar la masa muscular y reducir la grasa visceral de forma sostenible y medible.',
    focusPoints: [
      'Control de biomarcadores glucémicos y metabólicos',
      'Nutrición personalizada y pauta de preparación física',
      'Protección de masa muscular y vitalidad a largo plazo',
    ],
    iconType: 'shape',
    panelText:
      'Si acumulas grasa en el abdomen aunque cuides lo que comes, puede haber una resistencia a la insulina detrás. En SHAPE medimos tus marcadores metabólicos y diseñamos nutrición y ejercicio a tu medida para mejorar tu composición corporal sin perder músculo, con resultados que se pueden medir.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796077417/Serene_Wellness_Stretch_by_the_Window_hagjsq.png',
  },
  {
    id: 'prevent',
    programTag: 'Programa PREVENT',
    title: 'Prevención del envejecimiento',
    description: 'Biomarcadores, genética y epigenética.',
    linkLabel: 'Ver PREVENT',
    details:
      'Vigilancia proactiva de los principales aceleradores del envejecimiento celular mediante analítica de precisión, genética preventiva y seguimiento epigenético.',
    focusPoints: [
      'Mapa completo de biomarcadores preventivos',
      'Análisis genético y epigenético aplicado a tu estilo de vida',
      'Estrategia anticipatoria antes de que aparezcan síntomas',
    ],
    iconType: 'prevent',
    panelText:
      'La mejor medicina es la que se adelanta. En PREVENT analizamos tus biomarcadores, tu genética y tu epigenética para detectar a tiempo qué factores están acelerando tu envejecimiento y actuar sobre ellos antes de que aparezcan los síntomas.',
    image: 'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796123325/Youthful_and_Aged_Skin_Comparison_tuj85h.png',
  },
];

export const LONGEVITY_TREATMENTS: LongevityTreatment[] = [
  {
    id: 'test-edad-biologica',
    title: 'Test de edad biológica',
    description:
      'Un cuestionario gratuito que te da una primera idea de si tu cuerpo está envejeciendo más rápido o más despacio que tu edad real.',
    linkLabel: 'Hacer el test',
    details:
      'Responde unas breves preguntas sobre tu energía, sueño, estrés, hábitos y salud metabólica para obtener una orientación inicial gratuita sobre tu ritmo de envejecimiento.',
    highlights: [
      '100 % gratuito y resultado inmediato',
      'Evalúa hábitos clave que modulan la edad biológica',
      'Punto de partida ideal antes de la valoración inicial',
    ],
    iconType: 'bioage',
    opensBioTest: true,
  },
  {
    id: 'test-epigenetico',
    title: 'Test epigenético',
    description:
      'Un análisis de sangre que calcula tu edad biológica real (método PhenoAge) a partir de tus biomarcadores. Sirve para saber dónde partes y medir tu evolución.',
    linkLabel: 'Ver test epigenético',
    details:
      'El método PhenoAge combina biomarcadores sanguíneos validados clínicamente para estimar tu edad biológica real y monitorizar el impacto objetivo de tu plan de longevidad.',
    highlights: [
      'Cálculo validado mediante el método PhenoAge',
      'Referencia exacta de partida y control evolutivo',
      'Interpretación médica personalizada en consulta',
    ],
    iconType: 'epigenetic',
  },
  {
    id: 'terapia-nad',
    title: 'Terapia NAD+ intravenosa',
    description:
      'Un suero intravenoso de NAD+, una molécula que tus células usan para producir energía y que disminuye con la edad. Se usa para apoyar la energía y la recuperación.',
    linkLabel: 'Ver terapia NAD+',
    details:
      'Administración médica controlada de NAD+ intravenoso orientada a respaldar la función mitocondrial, la vitalidad celular y la recuperación física y cognitiva.',
    highlights: [
      'Pautada y supervisada siempre por el equipo médico',
      'Apoyo directo a la producción energética mitocondrial',
      'Sesiones confortables en sala privada de clínica',
    ],
    iconType: 'nad',
  },
  {
    id: 'camara-hiperbarica',
    title: 'Cámara hiperbárica',
    description:
      'Sesiones en una cámara donde respiras oxígeno a mayor presión que la normal, lo que aumenta el oxígeno que llega a tus tejidos. Se usa para apoyar la recuperación y la inflamación.',
    linkLabel: 'Ver cámara hiperbárica',
    details:
      'La oxigenoterapia hiperbárica incrementa la disponibilidad de oxígeno disuelto en los tejidos, favoreciendo procesos de reparación celular y control de la inflamación.',
    highlights: [
      'Mayor oxigenación tisular bajo indicación médica',
      'Apoyo en recuperación celular y reducción de inflamación',
      'Disponible en Alicante y centros colaboradores',
    ],
    iconType: 'hyperbaric',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'erika-brand',
    name: 'Dra. Erika Tatiana Brand Alarcón',
    role: 'Directora Abordaje Familiar · Medicina Integrativa Familiar',
    summary:
      'Integra medicina familiar, microbiota, inmunología, medicina ambiental y prevención sistémica.',
    image:
      'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796122834/Friendly_Medical_Professional_Portrait_y7ipkk.png',
    initials: 'EB',
    bio: 'Directora del abordaje familiar de ANANTUM Clinics. Integra medicina familiar, microbiota, inmunología, medicina ambiental y prevención sistémica para acompañar la salud de cada paciente y de su familia en todas las etapas de la vida.',
    specialties: [
      'Medicina integrativa familiar',
      'Microbiota e inmunología',
      'Medicina ambiental y prevención sistémica',
    ],
  },
  {
    id: 'victor-soler',
    name: 'Dr. Víctor M. Soler Molina',
    role: 'Director Médico · Medicina Integrativa y Longevidad',
    summary:
      'Lidera la estrategia clínica, prevención, longevidad, optimización de biomarcadores y planes longitudinales.',
    image:
      'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796122767/Professional_Portrait_in_Navy_Suit_tvfvfx.png',
    initials: 'VS',
    bio: 'Director médico de ANANTUM Clinics. Lidera la estrategia clínica de la clínica: prevención, longevidad, optimización de biomarcadores y diseño de planes longitudinales para cada paciente.',
    specialties: [
      'Medicina integrativa y longevidad',
      'Optimización de biomarcadores',
      'Planes clínicos longitudinales',
    ],
  },
  {
    id: 'estefania-gutierrez',
    name: 'Estefanía Gutiérrez Rodríguez',
    role: 'Directora de Nutrición · Nutrición de Precisión',
    summary:
      'Especializada en nutrición de precisión, microbiota intestinal y psiconeuroinmunología digestiva.',
    image:
      'https://res.cloudinary.com/ddpujsrsg/image/upload/v1796122863/Warm_Professional_Curly-Haired_Headshot_vyaqnm.png',
    initials: 'EG',
    bio: 'Directora de nutrición de ANANTUM Clinics. Especializada en nutrición de precisión, microbiota intestinal y psiconeuroinmunología digestiva, diseña pautas nutricionales basadas en tus analíticas y objetivos.',
    specialties: [
      'Nutrición de precisión',
      'Microbiota intestinal',
      'Psiconeuroinmunología digestiva',
    ],
  },
];

export const MULTIDISCIPLINARY_TEAM = [
  {
    area: 'Nutrición clínica y longevidad',
    description: 'Planes nutricionales adaptados a tus biomarcadores, microbiota y composición corporal.',
  },
  {
    area: 'Psicología y gestión del estrés',
    description: 'Acompañamiento para regular el estrés crónico, el cortisol y la calidad del sueño.',
  },
  {
    area: 'Preparación física para la longevidad',
    description: 'Estrategias de fuerza, movilidad y salud mitocondrial ajustadas a tu edad y nivel.',
  },
  {
    area: 'Care Manager personal',
    description: 'Tu persona de referencia para coordinar citas, analíticas, seguimiento y dudas diarias.',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    author: "Eduardo Orozco",
    date: "Hace un mes",
    rating: 5,
    quote:
      "La verdad es que ANANTUM me ha sorprendido para bien. Sobre todo por el equipo y por la forma que tienen de entender la medicina.\n\nHe tenido contacto con el psicólogo, nutricionista, doctor y care manager, y todos tienen algo que para mí marca la diferencia: entienden perfectamente hacia dónde va la medicina moderna y, sobre todo, entienden de verdad el concepto de biohacking.\n\nY digo “de verdad” porque muchas veces se utiliza la palabra biohacking como un simple anglicismo y poco más. Aquí lo convierten en algo operativo, práctico y personalizado. No se trata de hacer cosas porque estén de moda, sino de entender cómo funciona tu cuerpo, analizarlo y tomar decisiones con criterio para mejorar salud, rendimiento y calidad de vida.\n\nMe ha gustado mucho esa visión global y que todos los profesionales estén alineados. Se nota que hay conocimiento, coordinación y una filosofía de trabajo detrás.\n\nY, por supuesto, detrás de todo esto está la líder de este proyecto, todo un referente y una persona con una visión muy clara de hacia dónde va la medicina. Ese tipo de proyectos no se construyen solamente con conocimiento, sino también con mucha visión, capacidad y ganas de hacer las cosas de otra manera. Y eso se nota.\n\nPara mí, ANANTUM representa bastante bien hacia dónde debería evolucionar la medicina: más preventiva, más personalizada y apoyada en datos, pero sin perder la parte humana.",
  },
  {
    id: 'rev-2',
    author: "Rosana Pérez Navarro",
    date: "Hace un mes",
    rating: 5,
    quote:
      "En estado de perimenopausia, no dormía bien, digestiones pesadas, sudores nocturnos. Conocí esta clínica por una amiga y estoy encantada. El médico no solamente estudia tu historia clínica. Te hacen analíticas muy específicas y crean un tratamiento concreto a tu situación personal en cada tramo de tu tratamiento. Estoy encantada y mejorando muchísimo!!! La recomiendo 100%",
  },
  {
    id: 'rev-3',
    author: "Yolanda Martin-albo",
    date: "Hace un mes",
    rating: 5,
    quote:
      "Descubrí ANANTUM Clinics hace poco y ha sido todo un acierto. Desde el primer momento te hacen sentir en casa. El equipo es muy profesional, te explican todo con calma y sin prisas. La clínica es una pasada, moderna, tranquila y con un gusto exquisito. Se nota que apuestan por la calidad y la medicina bien hecha. Sin duda, mi clínica de referencia en Alicante.",
  },
  {
    id: 'rev-4',
    author: "Leyla",
    date: "Hace un mes",
    rating: 5,
    quote:
      "ANANTUM Clinics ofrece un trabajo de excelente calidad. Se nota el profesionalismo, la dedicación y el cuidado de todo el equipo. Cristina es una profesional muy preparada, comprometida y apasionada por su trabajo. Me encanta la atención y la confianza que transmite todo el equipo. ¡Totalmente recomendable!",
  },
  {
    id: 'rev-5',
    author: "Nadia Lanero",
    date: "Hace un mes",
    rating: 5,
    quote:
      "La calidad en el trato es excelente y los grandes profesionales que te atienden, como el Dr Soler y el resto del equipo son excepcionales. El resultado es una transformación  única.",
  },
  {
    id: 'rev-6',
    author: "Miriam Gomez Garrido",
    date: "Hace un mes",
    rating: 5,
    quote:
      "Son especialistas en optimización biológica y muy recomendables si tu objetivo es tener un bien estado de salud y longevidad, trato excelente y precios razonables",
  },
  {
    id: 'rev-7',
    author: "Alicia Lopez",
    date: "Hace un mes",
    rating: 5,
    quote:
      "Me ha gustado mucho el trato profesional y humano, valoro mucho saber que estoy en buenas manos y ante las dudas y preguntas tengo respuestas y espectativas reales.",
  },
  {
    id: 'rev-8',
    author: "Fernando Carlos Abadía Domínguez",
    date: "Hace una semana",
    rating: 5,
    quote:
      "Confianza 100 %, en síntesis",
  },
  {
    id: 'rev-9',
    author: "Francisco Zamorano Martin",
    date: "Hace un mes",
    rating: 5,
    quote:
      "Un trato excepcional!",
  },
];

export const BIOMARKER_CASES: BiomarkerCase[] = [
  {
    id: 'case-1',
    patientLabel: 'Paciente mujer, 51 años · Alicante',
    program: 'Soberanía Biológica + Módulo SERENITY',
    duration: '6 meses',
    metrics: [
      { label: 'Edad biológica (PhenoAge)', before: '54,2 años', after: '48,6 años' },
      { label: 'PCR ultrasensible (inflamación)', before: '3,4 mg/L', after: '0,9 mg/L' },
      { label: 'Índice HOMA-IR (insulina)', before: '2,9', after: '1,4' },
    ],
  },
  {
    id: 'case-2',
    patientLabel: 'Paciente varón, 46 años · Online (Madrid)',
    program: 'Optimización a medida + Módulos FOCUS y SHAPE',
    duration: '6 meses',
    metrics: [
      { label: 'Edad biológica (PhenoAge)', before: '49,1 años', after: '44,8 años' },
      { label: 'HbA1c (control glucémico)', before: '5,8 %', after: '5,2 %' },
      { label: 'Vitamina D (25-OH)', before: '21 ng/mL', after: '52 ng/mL' },
    ],
  },
];

export const ATTENDANCE_MODALITIES = [
  {
    id: 'alicante',
    title: 'En clínica (Alicante)',
    description: 'Valoración, pruebas y tratamientos.',
    linkLabel: 'Ver clínica',
    action: 'scroll-contact' as const,
  },
  {
    id: 'centros',
    title: 'Centros colaboradores',
    description: 'Tratamientos y pruebas en otras ciudades.',
    linkLabel: 'Consultar centros',
    action: 'book-center' as const,
  },
  {
    id: 'online',
    title: 'Online en toda España',
    description: 'Consulta y seguimiento por videollamada.',
    linkLabel: 'Reservar online',
    action: 'book-online' as const,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Qué es la longevidad?',
    paragraphs: [
      'Es la capacidad de vivir más años conservando la salud. En medicina se distinguen dos conceptos: la esperanza de vida, que mide cuántos años vives, y la esperanza de vida saludable, que mide cuántos de esos años vives con autonomía, energía y claridad mental, sin depender de otros ni arrastrar enfermedades crónicas.',
      'La diferencia entre las dos suele ser de muchos años: es el tiempo que se pasa con cansancio, dolor, pérdida de memoria o limitaciones físicas. El objetivo de la medicina de longevidad es reducir esa diferencia, es decir, que vivas más y que esos años sean buenos.',
      'Para conseguirlo se actúa sobre los procesos que aceleran el envejecimiento, como la inflamación crónica, la resistencia a la insulina, los desequilibrios hormonales, el mal descanso o la pérdida de masa muscular, antes de que se conviertan en enfermedad.',
    ],
  },
  {
    id: 'faq-2',
    question: '¿Se puede reducir la edad biológica?',
    paragraphs: [
      'En muchos casos se puede mejorar. La edad biológica refleja cómo están funcionando tus células y tus órganos, y depende en buena parte de factores que se pueden cambiar: alimentación, actividad física, sueño, estrés, salud metabólica y hormonal.',
      'Cuando esos factores mejoran, también suelen mejorar los biomarcadores asociados al envejecimiento. Lo que no hacemos es prometer cifras: cada cuerpo responde de forma distinta y el resultado depende del punto de partida y de la constancia.',
      'Por eso medimos tu edad biológica al principio y la volvemos a medir durante el programa. Así ves con datos si tu cuerpo está envejeciendo más despacio.',
    ],
  },
  {
    id: 'faq-3',
    question: '¿Qué es la valoración inicial y qué incluye?',
    paragraphs: [
      'Es la primera consulta con el equipo médico y el punto de partida de cualquier plan. Revisamos tus síntomas, tus analíticas previas si las tienes, tu historial y tu contexto: energía, sueño, estrés, hormonas, peso y hábitos.',
      'Con esa información identificamos qué está acelerando tu envejecimiento o limitando tu bienestar, y qué pruebas necesitas para confirmarlo.',
      'Al terminar sabrás qué programa, módulo o tratamiento encaja contigo, qué incluye y cuáles son los siguientes pasos. No empezamos ningún plan sin que lo tengas claro.',
    ],
  },
  {
    id: 'faq-4',
    question: '¿Cuánto cuesta un programa de longevidad?',
    paragraphs: [
      'Depende de cada caso. El precio varía según la duración del plan (3, 6 o 12 meses), las pruebas que necesites y los tratamientos que incluya. Por eso no trabajamos con paquetes cerrados iguales para todos.',
      'En la valoración inicial te explicamos el plan completo y su precio antes de empezar, sin sorpresas. Como referencia, los programas parten de 100 €.',
    ],
  },
  {
    id: 'faq-5',
    question: '¿Puedo hacer el programa online?',
    paragraphs: [
      'Sí. La valoración, las consultas médicas y el seguimiento se pueden hacer online desde cualquier punto de España, con el mismo equipo y el mismo Care Manager que en la clínica.',
      'Las pruebas y tratamientos que necesitan presencia, como la cámara hiperbárica o la terapia NAD+, se hacen en nuestra clínica de Playa de San Juan (Alicante) o en uno de nuestros centros colaboradores en España.',
    ],
  },
];

export const INTEREST_OPTIONS = [
  'Valoración inicial',
  'Programas y módulos',
  'Tratamientos',
  'Test de edad biológica gratuito',
  'Otra consulta',
];
