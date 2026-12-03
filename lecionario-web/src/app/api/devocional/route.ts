import { NextResponse } from 'next/server';
import { getSampleDevotional } from '@/data/sample-devotional';
import { parseDateKey, dateKeyInTimeZone } from '@/lib/versiculo-do-dia';

/**
 * GET /api/devocional?date=YYYY-MM-DD
 *
 * Retorna o devocional completo de um único dia (leituras RCL, coleta, oração
 * e meditação). Manter os JSONs de RCL e devocionais (2025–2030, ~13 MB) no
 * servidor evita que o bundle cliente da home (`page-*.js`) fique gigante e
 * falhe com ChunkLoadError em conexões lentas.
 */
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export function GET(request: Request): NextResponse {
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get('date');

  let date: Date;
  if (dateParam !== null) {
    const parsed = parseDateKey(dateParam);
    if (!parsed) {
      return NextResponse.json(
        {
          error: 'Parâmetro "date" inválido. Use o formato YYYY-MM-DD.',
          date: dateParam,
        },
        { status: 400 },
      );
    }
    date = parsed;
  } else {
    date = parseDateKey(dateKeyInTimeZone(new Date())) as Date;
  }

  return NextResponse.json(getSampleDevotional(date), {
    headers: {
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
