/**
 * Higiene de dados antes de um evento sair para o Sentry (LGPD).
 *
 * O Lecionário não tem conta nem backend de usuário, então não existe
 * identidade para enviar. Mesmo assim, o SDK pode anexar IP, cookies,
 * corpo de requisição e cabeçalhos de autenticação — e um erro de texto
 * pode carregar e-mail ou IP. Este filtro remove tudo isso antes do
 * envio, e `sendDefaultPii: false` nos `Sentry.init` fecha a porta do
 * que o SDK adicionaria sozinho.
 *
 * A regra é a mesma do `Padrão de Qualidade de Conteúdo`: o relatório
 * serve para corrigir estabilidade, não para saber quem é o usuário.
 */

interface ScrubbableEvent {
  user?: unknown;
  request?: {
    cookies?: unknown;
    data?: unknown;
    headers?: Record<string, string>;
  };
  message?: string;
  exception?: { values?: Array<{ value?: string }> };
  breadcrumbs?: Array<{ message?: string }>;
}

const EMAIL = /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g;
const IPV4 = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const IPV6 = /\b(?:[a-f0-9]{1,4}:){2,7}[a-f0-9]{1,4}\b/gi;

function redact(value: string): string {
  return value.replace(EMAIL, '[email]').replace(IPV4, '[ip]').replace(IPV6, '[ip]');
}

export function scrubSentryEvent<T extends ScrubbableEvent>(event: T): T {
  delete event.user;

  if (event.request) {
    delete event.request.cookies;
    delete event.request.data;
    if (event.request.headers) {
      for (const key of Object.keys(event.request.headers)) {
        if (/^(authorization|cookie|set-cookie|x-api-key)$/i.test(key)) {
          delete event.request.headers[key];
        }
      }
    }
  }

  if (event.message) event.message = redact(event.message);

  for (const exception of event.exception?.values ?? []) {
    if (exception.value) exception.value = redact(exception.value);
  }

  for (const breadcrumb of event.breadcrumbs ?? []) {
    if (breadcrumb.message) breadcrumb.message = redact(breadcrumb.message);
  }

  return event;
}
