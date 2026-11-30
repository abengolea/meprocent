import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/mip/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/acceso', '/tablero', '/api/', '/empresas', '/usuarios', '/mantenimiento', '/fumigacion', '/alarmas', '/insumos', '/planes', '/reportes', '/settings', '/tecnico', '/mip'],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
