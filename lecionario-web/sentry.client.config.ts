import * as Sentry from '@sentry/nextjs';

import { scrubSentryEvent } from './src/lib/sentry-privacy';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  sendDefaultPii: false,
  beforeSend: scrubSentryEvent,
  // Captura 100% das transações em desenvolvimento; ajustar em produção conforme volume.
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  debug: process.env.NODE_ENV === 'development',
  environment: process.env.NODE_ENV,
});
