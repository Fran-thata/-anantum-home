import React, { useEffect, useState } from 'react';
import {
  X,
  Check,
  User,
  Phone,
  Mail,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  BIOMARKER_CASES,
  INTEREST_OPTIONS,
  MULTIDISCIPLINARY_TEAM,
  TEAM_MEMBERS,
  TeamMember,
} from '../data/clinicData';

export interface DetailContent {
  kicker: string;
  title: string;
  description: string;
  extra?: string;
  bullets: string[];
  interestPreset: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultInterest?: string;
  defaultModality?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  defaultInterest = 'Valoración inicial',
  defaultModality = 'Presencial en Alicante',
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [modality, setModality] = useState(defaultModality);
  const [message, setMessage] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  useEffect(() => {
    setModality(defaultModality);
  }, [defaultModality]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Por favor completa tu nombre, teléfono y email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Por favor introduce un correo electrónico válido.');
      return;
    }
    if (!acceptedPrivacy) {
      setError('Debes aceptar la política de privacidad para enviar la solicitud.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setAcceptedPrivacy(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 bg-[#2D2D2D] text-white">
          <div>
            <p className="text-xs font-medium text-[#E8D4A8]">ANANTUM Clinics</p>
            <h3 id="booking-modal-title" className="text-xl font-semibold tracking-tight mt-0.5">
              Reservar valoración inicial
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F7F0EB] border border-[#D4C4B0] flex items-center justify-center text-[#8C7444] mb-4">
                <Check className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-semibold text-[#2D2D2D]">Solicitud recibida</h4>
              <p className="text-sm text-[#6B5C4E] mt-2 max-w-sm mx-auto leading-relaxed">
                Gracias, <span className="font-medium text-[#2D2D2D]">{name}</span>. Nuestro equipo
                médico y Care Manager se pondrán en contacto contigo para coordinar tu{' '}
                <span className="font-medium text-[#2D2D2D]">{interest}</span> ({modality}).
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 px-6 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Volver a ANANTUM Clinics
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="px-4 py-3 rounded-lg bg-[#F5E3D0] border border-[#F5E3D0] text-xs font-medium text-[#8B3E1E]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                  Nombre
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8D8D8D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                    Teléfono
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8D8D8D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+34 600 000 000"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8D8D8D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@correo.com"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-interest" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                    ¿Qué te interesa?
                  </label>
                  <select
                    id="modal-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-modality" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                    Modalidad
                  </label>
                  <select
                    id="modal-modality"
                    value={modality}
                    onChange={(e) => setModality(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20"
                  >
                    <option value="Presencial en Alicante">Presencial en Alicante</option>
                    <option value="Centros colaboradores en España">Centros colaboradores en España</option>
                    <option value="Online en toda España">Online en toda España</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="modal-message" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                  Mensaje
                </label>
                <textarea
                  id="modal-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos brevemente tus objetivos o dudas..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] placeholder:text-[#8D8D8D] focus:outline-none focus:border-[#C9AB72] focus:ring-2 focus:ring-[#C9AB72]/20 resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#6B5C4E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedPrivacy}
                  onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  className="mt-0.5 rounded border-[#D4C4B0] accent-[#C9AB72]"
                />
                <span>He leído y acepto la política de privacidad</span>
              </label>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-[#6B5C4E] hover:text-[#2D2D2D] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  Enviar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface BioAgeTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookAssessment: () => void;
}

const BIO_QUESTIONS = [
  {
    id: 'sleep',
    question: '¿Cómo describirías la calidad de tu sueño habitual?',
    options: [
      { label: 'Duermo 7–8 horas y me despierto descansado', delta: -1.5 },
      { label: 'A veces me cuesta conciliar o me despierto cansado', delta: 1 },
      { label: 'Sufro insomnio frecuente o descanso insuficiente', delta: 2.5 },
    ],
  },
  {
    id: 'energy',
    question: '¿Cómo es tu nivel de energía y claridad mental durante el día?',
    options: [
      { label: 'Constante y con buena concentración', delta: -1.5 },
      { label: 'Bajones marcados a media tarde o niebla mental puntual', delta: 1 },
      { label: 'Cansancio persistente o dificultad para concentrarme', delta: 2.5 },
    ],
  },
  {
    id: 'stress',
    question: '¿Cuál es tu nivel de estrés en los últimos meses?',
    options: [
      { label: 'Bajo o bien gestionado con pausas y hábitos', delta: -1 },
      { label: 'Moderado, con picos de sobrecarga semanal', delta: 1 },
      { label: 'Alto o crónico de forma continuada', delta: 2.5 },
    ],
  },
  {
    id: 'movement',
    question: '¿Con qué frecuencia entrenas fuerza o actividad física moderada?',
    options: [
      { label: '3 o más días por semana incluyendo fuerza', delta: -2 },
      { label: '1–2 días por semana o solo caminar', delta: 0.5 },
      { label: 'Prácticamente sedentario', delta: 2 },
    ],
  },
];

export function BioAgeTestModal({ isOpen, onClose, onBookAssessment }: BioAgeTestModalProps) {
  const [age, setAge] = useState('45');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const numericAge = Math.max(18, Math.min(95, Number(age) || 45));
  const allAnswered = BIO_QUESTIONS.every((q) => typeof answers[q.id] === 'number');
  const totalDelta = Object.values(answers).reduce((acc, v) => acc + v, 0);
  const estimatedBioAge = Math.max(18, Math.round((numericAge + totalDelta) * 10) / 10);

  const resetTest = () => {
    setAnswers({});
    setShowResult(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="biotest-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 bg-[#2D2D2D] text-white">
          <div>
            <p className="text-xs font-medium text-[#E8D4A8]">Cuestionario orientativo gratuito</p>
            <h3 id="biotest-modal-title" className="text-xl font-semibold tracking-tight mt-0.5">
              Test de edad biológica
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar test"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {showResult ? (
            <div className="py-4 text-center">
              <p className="text-xs font-medium text-[#8C7444]">Estimación inicial orientativa</p>
              <div className="mt-4 inline-flex items-baseline gap-6 px-8 py-5 rounded-2xl bg-[#F7F0EB] border border-[#D4C4B0]">
                <div>
                  <p className="text-xs text-[#6B5C4E]">Edad cronológica</p>
                  <p className="font-display text-2xl font-semibold text-[#2D2D2D] tabular-nums mt-1">
                    {numericAge} años
                  </p>
                </div>
                <div className="h-10 w-px bg-[#D4C4B0]" />
                <div>
                  <p className="text-xs text-[#8C7444]">Ritmo biológico estimado</p>
                  <p className="font-display text-3xl font-bold text-[#8C7444] tabular-nums mt-1">
                    {estimatedBioAge} años
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#6B5C4E] leading-relaxed mt-5 max-w-md mx-auto">
                {totalDelta <= 0
                  ? 'Tus hábitos actuales muestran una base favorable. Un estudio de biomarcadores y test epigenético (método PhenoAge) te permitirá confirmar tu estado celular real y prevenir el envejecimiento a largo plazo.'
                  : 'Algunos factores de descanso, estrés o energía podrían estar acelerando tu envejecimiento biológico. En la valoración inicial estudiamos tus analíticas para identificar qué está pasando y cómo revertirlo.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetTest}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D4C4B0] text-sm font-medium text-[#6B5C4E] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Repetir test
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookAssessment();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Reservar valoración inicial
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label htmlFor="bio-age" className="block text-xs font-medium text-[#3A3A36] mb-1.5">
                  Tu edad actual (años)
                </label>
                <input
                  id="bio-age"
                  type="number"
                  min={18}
                  max={95}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-32 px-3.5 py-2 text-sm rounded-lg bg-white border border-[#EEE5D7] text-[#2D2D2D] tabular-nums focus:outline-none focus:border-[#C9AB72]"
                />
              </div>

              {BIO_QUESTIONS.map((q, qIdx) => (
                <div key={q.id} className="pt-4 border-t border-[#EEE5D7]">
                  <p className="text-sm font-semibold text-[#2D2D2D]">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.delta;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.delta }))}
                          className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F7F0EB] border-[#C9AB72] text-[#2D2D2D] font-medium'
                              : 'bg-white border-[#EEE5D7] text-[#6B5C4E] hover:border-[#E8D4A8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-[#6B5C4E] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={() => setShowResult(true)}
                  className={`px-6 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    allAnswered
                      ? 'bg-[#C9AB72] hover:bg-[#8C7444] text-white cursor-pointer'
                      : 'bg-[#D4C4B0] text-[#8D8D8D] cursor-not-allowed'
                  }`}
                >
                  Ver mi resultado
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface DetailModalProps {
  detail: DetailContent | null;
  onClose: () => void;
  onBookWithInterest: (interest: string) => void;
}

export function DetailModal({ detail, onClose, onBookWithInterest }: DetailModalProps) {
  useEffect(() => {
    if (!detail) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#8D8D8D] hover:text-[#2D2D2D] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-medium text-[#8C7444]">{detail.kicker}</p>
        <h3 id="detail-modal-title" className="font-display text-2xl font-semibold text-[#2D2D2D] mt-1 tracking-tight">
          {detail.title}
        </h3>
        <p className="text-sm text-[#6B5C4E] leading-relaxed mt-3">{detail.description}</p>
        {detail.extra && (
          <p className="text-sm text-[#6B5C4E] leading-relaxed mt-2.5">{detail.extra}</p>
        )}

        <div className="mt-5 pt-5 border-t border-[#EEE5D7] space-y-2.5">
          {detail.bullets.map((b) => (
            <div key={b} className="flex items-start gap-2.5 text-sm text-[#2D2D2D]">
              <Check className="w-4 h-4 text-[#C9AB72] shrink-0 mt-0.5" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-md text-sm font-medium text-[#6B5C4E] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookWithInterest(detail.interestPreset);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Reservar valoración inicial
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface DoctorModalProps {
  member: TeamMember | null;
  showFullTeam: boolean;
  onClose: () => void;
  onBookAssessment: () => void;
}

export function DoctorModal({
  member,
  showFullTeam,
  onClose,
  onBookAssessment,
}: DoctorModalProps) {
  useEffect(() => {
    if (!member && !showFullTeam) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [member, showFullTeam, onClose]);

  if (!member && !showFullTeam) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl p-6 sm:p-7 max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#8D8D8D] hover:text-[#2D2D2D] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {member ? (
          <>
            <div className="flex items-center gap-4">
              {member.image && (
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover object-top border border-[#D4C4B0]"
                />
              )}
              <div>
                <p className="text-xs font-medium text-[#8C7444]">{member.role}</p>
                <h3 className="font-display text-xl font-semibold text-[#2D2D2D] tracking-tight">
                  {member.name}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#6B5C4E] leading-relaxed mt-5">{member.bio}</p>

            <div className="mt-5 pt-5 border-t border-[#EEE5D7] space-y-2.5">
              {member.specialties.map((sp) => (
                <div key={sp} className="flex items-start gap-2.5 text-sm text-[#2D2D2D]">
                  <Check className="w-4 h-4 text-[#C9AB72] shrink-0 mt-0.5" />
                  <span>{sp}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-[#8C7444]">Equipo multidisciplinar</p>
            <h3 className="font-display text-2xl font-semibold text-[#2D2D2D] mt-1 tracking-tight">
              Todo el equipo de ANANTUM Clinics
            </h3>
            <p className="text-sm text-[#6B5C4E] leading-relaxed mt-2">
              Dirección médica coordinada junto a especialistas en nutrición, psicología, preparación
              física y acompañamiento continuo por tu Care Manager.
            </p>

            <div className="mt-5 space-y-3">
              {TEAM_MEMBERS.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white border border-[#EEE5D7]"
                >
                  {m.image && (
                    <img
                      src={m.image}
                      alt={m.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover object-top shrink-0"
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#2D2D2D]">
                      {m.name} · <span className="font-normal text-[#8C7444]">{m.role}</span>
                    </p>
                    <p className="text-xs text-[#6B5C4E] mt-0.5">{m.summary}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-[#EEE5D7] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MULTIDISCIPLINARY_TEAM.map((area) => (
                <div key={area.area} className="p-3.5 rounded-xl bg-[#F7F0EB] border border-[#EEE5D7]">
                  <p className="text-xs font-semibold text-[#2D2D2D]">{area.area}</p>
                  <p className="text-xs text-[#6B5C4E] mt-1 leading-relaxed">{area.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-md text-sm font-medium text-[#6B5C4E] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookAssessment();
            }}
            className="px-5 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Reservar valoración inicial
          </button>
        </div>
      </div>
    </div>
  );
}

interface BiomarkerCasesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookAssessment: () => void;
}

export function BiomarkerCasesModal({
  isOpen,
  onClose,
  onBookAssessment,
}: BiomarkerCasesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl p-6 sm:p-7 max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar casos"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#8D8D8D] hover:text-[#2D2D2D] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-medium text-[#8C7444]">Resultados medibles</p>
        <h3 className="font-display text-2xl font-semibold text-[#2D2D2D] mt-1 tracking-tight">
          Casos de éxito con biomarcadores antes y después
        </h3>
        <p className="text-sm text-[#6B5C4E] mt-2 leading-relaxed">
          Ejemplos ilustrativos de evolución clínica medida en analíticas. Cada organismo responde
          de forma distinta según el punto de partida y la constancia.
        </p>

        <div className="mt-6 space-y-5">
          {BIOMARKER_CASES.map((c) => (
            <div key={c.id} className="rounded-xl bg-white border border-[#EEE5D7] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EEE5D7]">
                <div>
                  <p className="text-sm font-semibold text-[#2D2D2D]">{c.patientLabel}</p>
                  <p className="text-xs text-[#8C7444] mt-0.5">{c.program}</p>
                </div>
                <span className="text-xs font-medium text-[#6B5C4E]">{c.duration}</span>
              </div>

              <div className="mt-3 divide-y divide-[#F7F0EB]">
                {c.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-[#3A3A36]">{m.label}</span>
                    <div className="flex items-center gap-3 tabular-nums shrink-0">
                      <span className="text-[#8D8D8D] line-through">{m.before}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C9AB72]" />
                      <span className="font-semibold text-[#2D2D2D]">{m.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-md text-sm font-medium text-[#6B5C4E] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookAssessment();
            }}
            className="px-5 py-2.5 rounded-md bg-[#C9AB72] hover:bg-[#8C7444] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            Reservar valoración inicial
          </button>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  docType: 'legal' | 'privacy' | 'cookies' | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const titles: Record<'legal' | 'privacy' | 'cookies', string> = {
    legal: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#FAFAF8] border border-[#EEE5D7] shadow-2xl p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-[#8D8D8D] hover:text-[#2D2D2D] hover:bg-[#F7F0EB] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <p className="text-xs font-medium text-[#8C7444]">Información legal</p>
        <h3 className="font-display text-xl font-semibold text-[#2D2D2D] mt-1">
          {titles[docType]}
        </h3>
        <div className="mt-4 space-y-3 text-sm text-[#6B5C4E] leading-relaxed">
          {docType === 'legal' && (
            <>
              <p>
                ANANTUM Clinics — C/ Maestro José Garberí Serrano, 15, B, 03540 Alicante (Playa de
                San Juan). Teléfono: +34 613 80 79 63.
              </p>
              <p>
                La información médica publicada en este sitio tiene finalidad informativa y no
                sustituye la valoración clínica individualizada realizada por nuestro equipo médico.
              </p>
            </>
          )}
          {docType === 'privacy' && (
            <>
              <p>
                Tratamos los datos personales facilitados en nuestros formularios exclusivamente para
                atender tu consulta, coordinar la valoración inicial y mantener la comunicación
                clínica solicitada.
              </p>
              <p>
                Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición
                escribiendo a info@anantumclinics.com.
              </p>
            </>
          )}
          {docType === 'cookies' && (
            <>
              <p>
                Utilizamos cookies técnicas estrictamente necesarias para garantizar el correcto
                funcionamiento, la seguridad y la navegación fluida en nuestra web.
              </p>
              <p>
                Puedes configurar o desactivar las cookies en cualquier momento desde las opciones
                de tu navegador.
              </p>
            </>
          )}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-md bg-[#2D2D2D] hover:bg-[#2D2D2D] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
