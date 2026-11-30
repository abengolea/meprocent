export type MipEventName =
  | 'mip_landing_view'
  | 'mip_project_cta_click'
  | 'mip_form_start'
  | 'mip_project_submitted'
  | 'mip_profile_submitted'
  | 'mip_whatsapp_click'
  | 'mip_article_cta_click';

const PII_KEYS = /nombre|email|telefono|phone|cuit|dni|cliente|descripcion|documento|banco/i;

function sanitizeParams(params?: Record<string, unknown>) {
  if (!params) return {};
  const out: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (PII_KEYS.test(key)) continue;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      out[key] = value;
    }
  }
  return out;
}

export function trackMipEvent(name: MipEventName, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const safe = sanitizeParams(params);
  const w = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: name, ...safe });
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, safe);
  }
}
