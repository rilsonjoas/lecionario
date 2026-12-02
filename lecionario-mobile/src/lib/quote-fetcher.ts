// Espelha lecionario-web/src/lib/quote-fetcher.ts (mesma API) — este
// projeto não usa pacote compartilhado entre mobile e web, então a
// duplicação é intencional (ver artwork-fetcher.ts como precedente).
//
// Migração da rota local /data/lewis-quotes.json para a fonte ÚNICA do
// cluster (ADR 001): a API do Scriptorium (`GET /quotes/daily`) é quem
// resolve a citação do dia — deterministicamente por data, em
// America/Sao_Paulo. Para "hoje" o consumidor não passa ?date (o endpoint é o
// relógio); ao navegar por dias passa a data escolhida. Não monta link de
// afiliado: vem pronto na resposta (`affiliateUrl`, só para obras não-públicas).
import { fetchComLimite } from './fetch-com-limite';

const API_BASE = 'https://api-scriptorium.narniano.com/api/v1';

// R2: guarda o último valor bom POR DATA, só para uma oscilação curta da API
// não esconder um card que a pessoa já tinha visto. Não é conteúdo substituto:
// a chave é o dia pedido, então uma falha em 2026-10-13 nunca devolve a
// citação de 2026-10-12. Sem valor para aquela data, o card some inteiro
// (política do cluster, coberta por `api-fora.test.tsx`).
const CACHE_MAX = 16;
const cacheDeCitacoes = new Map<string, DailyQuote>();

function guardarCitacao(chave: string, quote: DailyQuote): void {
  if (!cacheDeCitacoes.has(chave) && cacheDeCitacoes.size >= CACHE_MAX) {
    const maisAntiga = cacheDeCitacoes.keys().next().value;
    if (maisAntiga) cacheDeCitacoes.delete(maisAntiga);
  }
  cacheDeCitacoes.set(chave, quote);
}

/** Só para testes: o cache é de módulo e vaza entre casos. */
export function limparCacheDeCitacoes(): void {
  cacheDeCitacoes.clear();
}

export interface DailyQuote {
  id: string;
  /** Dia de referência em America/Sao_Paulo (YYYY-MM-DD). */
  date: string;
  author: string;
  quote: string;
  // Os campos opcionais abaixo são `?: string | null` porque o contrato da API (contract/scriptorium.d.ts)
  // os declara opcionais: podem faltar ou vir null. O teste de tipos contract.types.ts confere isso.
  source?: string | null;
  dominioPublico: boolean;
  scriptoriumUrl?: string | null;
  theme?: string | null;
  /** CTA Amazon — presente só para citações não-públicas (hoje, Lewis). */
  affiliateUrl?: string | null;
}

/** O que a API devolve: igual a `DailyQuote`, mas com `text` no lugar de `quote`. */
export type DailyQuoteApi = Omit<DailyQuote, 'quote'> & { text: string };

/** Converte a data escolhida em 'yyyy-MM-dd' (dia local do usuário). Sem data,
 *  devolve null: a API resolve "hoje" em America/Sao_Paulo. */
export function diaParaApi(date?: Date | string): string | null {
  if (!date) return null;
  if (typeof date === 'string') return date.split('T')[0] ?? null;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** "Citação do dia" — busca direto no Scriptorium, mesma fonte para
 *  Lecionário, Scriptorium e Gerador C.S. Lewis. 404/erro de rede vira
 *  `null` — o card "some com graça" (mesmo contrato do artwork-fetcher). */
export async function fetchDailyQuote(
  date?: Date | string,
  signal?: AbortSignal,
): Promise<DailyQuote | null> {
  // Com data (navegação por dias), a citação segue o dia escolhido, como a
  // pintura. Sem data é "hoje", resolvido pela API. Antes o app nunca passava a
  // data e a mesma frase de hoje ficava na tela ao trocar de dia.
  const dia = diaParaApi(date);
  const chave = dia ?? diaParaApi(new Date())!;

  try {
    const res = await fetchComLimite(`${API_BASE}/quotes/daily${dia ? `?date=${dia}` : ''}`, {
      signal,
    });
    if (!res.ok) {
      // 404 é resposta válida (não há citação para o dia); só oscilação
      // (5xx/rede) reaproveita o último valor bom.
      if (res.status === 404) return null;
      return cacheDeCitacoes.get(chave) ?? null;
    }

    const data = (await res.json()) as DailyQuoteApi;
    const quote = { ...data, quote: data.text };
    guardarCitacao(chave, quote);
    // A API resolve "hoje" no fuso de São Paulo; se o fuso local estiver em
    // outro dia, guarda também sob a data que ela devolveu.
    if (quote.date && quote.date !== chave) guardarCitacao(quote.date, quote);
    return quote;
  } catch {
    return cacheDeCitacoes.get(chave) ?? null;
  }
}
