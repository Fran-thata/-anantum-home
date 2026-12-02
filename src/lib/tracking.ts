// Integración con la web actual de ANANTUM (anantumclinics.com):
// - Los botones de reserva llevan a /agenda conservando las UTM (flujo Booking Calendar → Sheets → Kommo).
// - Se disparan los mismos eventos que la web actual (GA4, Meta Pixel y Google Ads).
//   gtag/fbq los define el script de consentimiento de la web; si no hay consentimiento, no existen y no se envía nada.

const SITE = 'https://anantumclinics.com';
export const AGENDA_URL = `${SITE}/agenda`;
export const BIOTEST_URL = `${SITE}/test-edad-biologica`;
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

type W = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

function currentUtms() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '(direct)',
    utm_medium: params.get('utm_medium') || '(none)',
    utm_campaign: params.get('utm_campaign') || '(not set)',
    utm_content: params.get('utm_content') || '(not set)',
    utm_term: params.get('utm_term') || '(not set)',
  };
}

export function withUtms(base: string) {
  const url = new URL(base);
  const params = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) url.searchParams.set(key, value);
  });
  return url.toString();
}

export function goToAgenda() {
  const w = window as W;
  try {
    w.gtag?.('event', 'boton_agenda', {
      event_category: 'CTA',
      event_label: 'Boton A Agenda',
      page_location: window.location.href,
      ...currentUtms(),
    });
  } catch {}
  try {
    if (typeof w.fbq === 'function') w.fbq('trackCustom', 'ClickBotonAgendar');
  } catch {}
  try {
    w.gtag?.('event', 'conversion', {
      send_to: 'AW-18029436795',
      event_category: 'CTA',
      event_label: 'ClickBotonAgendar',
    });
  } catch {}
  window.open(withUtms(AGENDA_URL), '_blank');
}

export function goToBioTest() {
  window.location.href = withUtms(BIOTEST_URL);
}
