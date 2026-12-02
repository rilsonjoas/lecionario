import * as Sentry from '@sentry/nextjs';

import { scrubSentryEvent } from './src/lib/sentry-privacy';

// Inicialização do Sentry para o Edge Runtime (Middleware do Next.js).
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  sendDefaultPii: false,
  beforeSend: scrubSentryEvent,
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  environment: process.env.NODE_ENV,
});
