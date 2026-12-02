import { describe, it, expect } from 'vitest';
import { scrubSentryEvent } from '../sentry-privacy';

// Mesmo contrato do lecionario-web (implementação duplicada de propósito)
function evento() {
  return {
    user: { id: 'u1', email: 'ana@example.com', ip_address: '203.0.113.7' },
    request: {
      cookies: 'session=abc',
      data: { password: 'segredo' },
      headers: {
        Authorization: 'Bearer segredo',
        'X-Api-Key': 'chave',
        Cookie: 'a=b',
        'User-Agent': 'teste',
      },
    },
    message: 'falha com ana@example.com em 203.0.113.7',
    exception: { values: [{ value: 'origem 2001:db8:0:0:0:0:0:1' }] },
    breadcrumbs: [{ message: 'login de ana@example.com' }],
  };
}

describe('scrubSentryEvent', () => {
  it('remove identidade do usuário', () => {
    const event = scrubSentryEvent(evento());
    expect(event.user).toBeUndefined();
  });

  it('remove cookies, corpo e cabeçalhos de autenticação', () => {
    const event = scrubSentryEvent(evento());
    expect(event.request.cookies).toBeUndefined();
    expect(event.request.data).toBeUndefined();
    expect(event.request.headers.Authorization).toBeUndefined();
    expect(event.request.headers['X-Api-Key']).toBeUndefined();
    expect(event.request.headers.Cookie).toBeUndefined();
    expect(event.request.headers['User-Agent']).toBe('teste');
  });

  it('apaga e-mail e IP em mensagens, exceções e breadcrumbs', () => {
    const event = scrubSentryEvent(evento());
    expect(event.message).toBe('falha com [email] em [ip]');
    expect(event.exception.values[0].value).toBe('origem [ip]');
    expect(event.breadcrumbs[0].message).toBe('login de [email]');
  });

  it('não quebra quando o evento não tem os campos sensíveis', () => {
    const event = scrubSentryEvent({ message: 'erro simples' });
    expect(event.message).toBe('erro simples');
  });
});
