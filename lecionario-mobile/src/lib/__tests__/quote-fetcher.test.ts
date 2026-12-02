import { describe, expect, it, vi, afterEach } from 'vitest';
import { diaParaApi, fetchDailyQuote, limparCacheDeCitacoes } from '../quote-fetcher';

const mockQuote = {
  id: '8a4c2a4e-3db7-4b96-a3a7-257f8afcfe83',
  date: '2026-09-23',
  author: 'C. S. Lewis',
  text: 'A porta para o inferno está trancada por dentro.',
  source: 'O Problema do Sofrimento',
  dominioPublico: false,
  scriptoriumUrl: null,
  theme: null,
  affiliateUrl: 'https://www.amazon.com.br/s?k=O%20Problema%20do%20Sofrimento&tag=rilson-20',
};

afterEach(() => {
  vi.restoreAllMocks();
  limparCacheDeCitacoes();
});

describe('fetchDailyQuote', () => {
  it('busca a citação do dia no endpoint /quotes/daily do Scriptorium (fonte única)', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockQuote });
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetchDailyQuote();

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api-scriptorium.narniano.com/api/v1/quotes/daily',
      expect.anything(),
    );
    expect(result?.quote).toBe('A porta para o inferno está trancada por dentro.');
    expect(result?.author).toBe('C. S. Lewis');
    expect(result?.affiliateUrl).toContain('tag=rilson-20');
  });

  it('devolve null quando a API responde erro', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    expect(await fetchDailyQuote()).toBeNull();
  });

  it('devolve null quando o fetch lança (rede fora, offline)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    expect(await fetchDailyQuote()).toBeNull();
  });
});

describe('fetchDailyQuote: segue a data escolhida', () => {
  it('sem data pede "hoje" (a API resolve em America/Sao_Paulo)', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockQuote });
    vi.stubGlobal('fetch', fetchMock);
    await fetchDailyQuote();
    expect(fetchMock.mock.calls[0]![0]).toBe(
      'https://api-scriptorium.narniano.com/api/v1/quotes/daily',
    );
  });

  it('com data em texto manda ?date= (o bug: antes a frase de hoje ficava ao trocar de dia)', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockQuote });
    vi.stubGlobal('fetch', fetchMock);
    await fetchDailyQuote('2026-10-12');
    expect(fetchMock.mock.calls[0]![0]).toBe(
      'https://api-scriptorium.narniano.com/api/v1/quotes/daily?date=2026-10-12',
    );
  });

  it('com Date usa o dia local do usuário e ignora a hora', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockQuote });
    vi.stubGlobal('fetch', fetchMock);
    await fetchDailyQuote(new Date(2026, 9, 5, 23, 59));
    expect(fetchMock.mock.calls[0]![0]).toContain('?date=2026-10-05');
  });

  it('dias diferentes geram pedidos diferentes', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockQuote });
    vi.stubGlobal('fetch', fetchMock);
    await fetchDailyQuote('2026-10-12');
    await fetchDailyQuote('2026-10-13');
    expect(fetchMock.mock.calls[0]![0]).not.toBe(fetchMock.mock.calls[1]![0]);
  });
});

describe('fetchDailyQuote: último valor bom da mesma data (R2)', () => {
  it('reaproveita a citação quando a API oscila no mesmo dia', async () => {
    const dia = '2026-10-12';
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ ...mockQuote, date: dia }),
      })
      .mockRejectedValueOnce(new Error('oscilou'));
    vi.stubGlobal('fetch', fetchMock);

    const primeira = await fetchDailyQuote(dia);
    const segunda = await fetchDailyQuote(dia);

    expect(primeira?.quote).toBe(mockQuote.text);
    expect(segunda?.quote).toBe(mockQuote.text);
    expect(segunda?.date).toBe(dia);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('não cruza datas: falha em outro dia continua null', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ ...mockQuote }) })
      .mockRejectedValueOnce(new Error('oscilou'));
    vi.stubGlobal('fetch', fetchMock);

    await fetchDailyQuote('2026-10-12');

    expect(await fetchDailyQuote('2026-10-13')).toBeNull();
  });

  it('404 continua sendo "sem citação para o dia", não reusa o cache', async () => {
    const dia = '2026-10-12';
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ ...mockQuote, date: dia }),
      })
      .mockResolvedValueOnce({ ok: false, status: 404, json: async () => ({}) });
    vi.stubGlobal('fetch', fetchMock);

    await fetchDailyQuote(dia);

    expect(await fetchDailyQuote(dia)).toBeNull();
  });
});

describe('diaParaApi', () => {
  it('formata e normaliza', () => {
    expect(diaParaApi()).toBeNull();
    expect(diaParaApi('2026-10-12T15:00:00Z')).toBe('2026-10-12');
    expect(diaParaApi(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('fetchDailyQuote com a API lenta (política do cluster: toda chamada tem limite)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('API que não responde vira null depois do limite de tempo, e o card some', async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn(
        (_url: string, init?: RequestInit) =>
          new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () =>
              reject(new DOMException('abortado', 'AbortError')),
            );
          }),
      ),
    );
    const resultado = fetchDailyQuote();
    await vi.advanceTimersByTimeAsync(5001);
    expect(await resultado).toBeNull();
  });
});
