import { describe, expect, it, vi, afterEach } from 'vitest';
import { fetchDailyArtwork, limparCacheDeArtworks } from '../artwork-fetcher';

const mockArtwork = {
  id: 'abc123',
  title: 'O bom samaritano',
  subtitle: null,
  artistOrDirector: 'Museu / Aimé Morot',
  year: '1880',
  imageUrl: '/images/aime-morot-o-bom-samaritano.webp',
  description: '',
  sourceUrl: null,
  references: [{ book: 'Lucas', chapter: 10, verses: '34' }],
};

afterEach(() => {
  vi.restoreAllMocks();
  limparCacheDeArtworks();
});

describe('fetchDailyArtwork', () => {
  it('busca a pintura do dia no endpoint /artworks/daily do Bíblia na Arte', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockArtwork });
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetchDailyArtwork('2025-07-13');

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/artworks/daily?date=2025-07-13'),
      expect.anything(),
    );
    // "Museu / Aimé Morot" -> só o que vem depois da "/" (mesma
    // normalização de sempre, ver `normalizeArtist`).
    expect(result?.artistOrDirector).toBe('Aimé Morot');
    expect(result?.title).toBe('O bom samaritano');
  });

  it('devolve null quando a API responde erro', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    expect(await fetchDailyArtwork('2026-01-01')).toBeNull();
  });

  it('devolve null quando o fetch lança (rede fora, offline)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    expect(await fetchDailyArtwork('2026-01-01')).toBeNull();
  });

  it('usa a data de hoje quando nenhuma é passada', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => mockArtwork });
    vi.stubGlobal('fetch', fetchMock);

    await fetchDailyArtwork();

    const todayISO = new Date().toISOString().split('T')[0];
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining(`/artworks/daily?date=${todayISO}`),
      expect.anything(),
    );
  });
});

describe('fetchDailyArtwork: último valor bom da mesma data (R2)', () => {
  it('reaproveita a obra quando a API oscila no mesmo dia', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => mockArtwork })
      .mockRejectedValueOnce(new Error('oscilou'));
    vi.stubGlobal('fetch', fetchMock);

    const primeira = await fetchDailyArtwork('2026-10-12');
    const segunda = await fetchDailyArtwork('2026-10-12');

    expect(primeira?.id).toBe('abc123');
    expect(segunda?.id).toBe('abc123');
    expect(segunda?.artistOrDirector).toBe('Aimé Morot');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('não cruza datas: falha em outro dia continua null', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => mockArtwork })
      .mockRejectedValueOnce(new Error('oscilou'));
    vi.stubGlobal('fetch', fetchMock);

    await fetchDailyArtwork('2026-10-12');

    expect(await fetchDailyArtwork('2026-10-13')).toBeNull();
  });

  it('404 continua sendo acervo vazio, não reusa o cache', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => mockArtwork })
      .mockResolvedValueOnce({ ok: false, status: 404, json: async () => ({}) });
    vi.stubGlobal('fetch', fetchMock);

    await fetchDailyArtwork('2026-10-12');

    expect(await fetchDailyArtwork('2026-10-12')).toBeNull();
  });
});

describe('fetchDailyArtwork com a API lenta (política do cluster: toda chamada tem limite)', () => {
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
    const resultado = fetchDailyArtwork('2026-01-01');
    await vi.advanceTimersByTimeAsync(5001);
    expect(await resultado).toBeNull();
  });
});
