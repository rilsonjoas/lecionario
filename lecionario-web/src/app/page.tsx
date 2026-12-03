'use client';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { format, addDays, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarCheck, ChevronLeft, ChevronRight, Heart, Share2, Check } from 'lucide-react';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AdUnit } from '@/components/layout/AdUnit';
import { ReadingCard } from '@/components/devotional/ReadingCard';
import { PrayerSection } from '@/components/devotional/PrayerSection';
import { MeditationSection } from '@/components/devotional/MeditationSection';
import { CollectSection } from '@/components/devotional/CollectSection';
import { LewisQuoteSection } from '@/components/devotional/LewisQuoteSection';
import { useSeguirHoje } from '@/hooks/use-seguir-hoje';
import { ArtSection } from '@/components/devotional/ArtSection';
import { GlossaryTerm } from '@/components/devotional/GlossaryTerm';
import { DatePicker } from '@/components/layout/DatePicker';
import { ModeToggle } from '@/components/layout/ModeToggle';
import { applySeasonTheme, applySeasonBranding } from '@/lib/theme';
import type { DailyDevotional } from '@/types';

interface DateSyncProps {
  onDateChange: (date: Date) => void;
}

function DateSync({ onDateChange }: DateSyncProps) {
  const searchParams = useSearchParams();
  const dateParam = searchParams.get('date');

  useEffect(() => {
    if (dateParam) {
      try {
        const parsedDate = parseISO(dateParam);
        onDateChange(parsedDate);
      } catch (e) {
        console.error('Invalid date param', e);
      }
    }
  }, [dateParam, onDateChange]);

  return null;
}

function HomeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get date from URL or default to today
  const dateParam = searchParams.get('date');
  const [currentDate, setCurrentDate] = useState<Date>(
    dateParam ? parseISO(dateParam) : new Date(),
  );

  const [devotional, setDevotional] = useState<DailyDevotional | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isToday = format(currentDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
  useEffect(() => {
    const controller = new AbortController();
    const dateStr = format(currentDate, 'yyyy-MM-dd');
    setError(null);

    async function loadDevotional() {
      try {
        const res = await fetch(`/api/devocional?date=${dateStr}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Erro ao carregar devocional (${res.status})`);
        }
        const data = (await res.json()) as DailyDevotional;
        if (!controller.signal.aborted) {
          setDevotional(data);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Erro ao carregar devocional';
        console.error('Erro ao carregar devocional:', err);
        setError(message);
      }
    }

    loadDevotional();
    return () => controller.abort();
  }, [currentDate]);

  useEffect(() => {
    if (devotional) {
      applySeasonTheme(devotional.liturgicalInfo.season);
      applySeasonBranding(devotional.liturgicalInfo.season);
    }
  }, [devotional]);

  // Pre-fetch adjacent dates to speed up navigation and enable offline date shifting
  useEffect(() => {
    const prevDateStr = format(addDays(currentDate, -1), 'yyyy-MM-dd');
    const nextDateStr = format(addDays(currentDate, 1), 'yyyy-MM-dd');
    router.prefetch(`/?date=${prevDateStr}`);
    router.prefetch(`/?date=${nextDateStr}`);
  }, [currentDate, router]);

  // Trocar de dia (Anterior/Próximo/Calendário/DateSync) volta ao topo da
  // página — o router.push usa { scroll: false } pra não conflitar com a
  // barra sticky, então o reset precisa ser manual (report 2026-08-22)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentDate]);

  // Aba/PWA deixados abertos atravessam a meia-noite: se a página estava no "hoje"
  // anterior, pula para o novo hoje ao voltar à aba (ou à meia-noite). Quem navegou
  // para outra data não é puxado de volta (ver lib/seguir-hoje.ts). `replace` para
  // não encher o histórico, e '/' sem ?date= porque é o "hoje".
  useSeguirHoje(currentDate, () => {
    setCurrentDate(new Date());
    router.replace('/', { scroll: false });
  });

  // Sync state with URL when date changes
  const handleDateChange = (newDate: Date) => {
    const dateStr = format(newDate, 'yyyy-MM-dd');
    setCurrentDate(newDate);
    router.push(`/?date=${dateStr}`, { scroll: false });
  };

  const [shared, setShared] = useState(false);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const dateKey = format(currentDate, 'yyyy-MM-dd');
  const favorited = isFavorite(dateKey);

  // Navegação por teclado global (Acessibilidade e usabilidade desktop)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignora atalhos se o foco estiver em campos de texto interativos
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable ||
          target.closest('[role="dialog"]'))
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleDateChange(addDays(currentDate, -1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleDateChange(addDays(currentDate, 1));
      } else if (e.key === 'h' || e.key === 'H' || e.key === 't' || e.key === 'T') {
        if (!isToday) {
          e.preventDefault();
          handleDateChange(new Date());
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFavorite(dateKey);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentDate, isToday, dateKey, toggleFavorite, handleDateChange]);
  const handleShareDay = async () => {
    if (!devotional) return;
    const d = devotional;
    const lines = [
      `${d.liturgicalInfo.dayName}`,
      `${format(currentDate, "EEEE, d 'de' MMMM", { locale: ptBR })} — Ano ${d.liturgicalInfo.cycle}`,
      '',
      ...d.readings.map((r) => `${r.reference} (${r.citation})`),
      '',
      d.collect ? `Coleta: ${d.collect}` : '',
      `Meditação: ${d.meditation.prompt}`,
      '',
      '— Lecionário Comum Revisado',
    ];
    const text = lines.filter(Boolean).join('\n');
    if (navigator.share) {
      await navigator.share({ title: d.liturgicalInfo.dayName, text });
    } else {
      await navigator.clipboard.writeText(text);
    }
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="text-accent-texto text-6xl">⛪</div>
          <h1 className="text-3xl font-display text-secondary">Não foi possível carregar</h1>
          <p className="text-foreground/70 font-body leading-relaxed text-sm">{error}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Tentar Novamente
          </Button>
        </div>
      </div>
    );
  }

  if (!devotional) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-secondary font-display text-xl">Carregando devocional...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <DateSync onDateChange={setCurrentDate} />
      <div className="min-h-screen bg-background transition-all duration-700">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring"
        >
          Pular para o conteúdo
        </a>
        <Header
          liturgicalDay={devotional.liturgicalInfo}
          season={devotional.liturgicalInfo.season}
        />

        {/* Navigation Controls */}
        <div className="sticky top-0 z-50 bg-[color-mix(in_srgb,var(--background)_80%,transparent)] backdrop-blur-md border-b border-accent/10 py-3 md:py-4 shadow-sm">
          <div className="container mx-auto px-3 md:px-4 flex items-center justify-between max-w-4xl">
            {/* Achado 2026-08-15: `hidden sm:inline` remove o texto da
                árvore de acessibilidade também, não só visualmente — no
                mobile (onde a maioria acessa) esses 3 botões viravam
                ícone puro sem nome nenhum pra leitor de tela.
                `aria-label` explícito corrige, independente de breakpoint. */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDateChange(addDays(currentDate, -1))}
              className="text-secondary hover:text-primary transition-colors gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-4"
              aria-label="Dia anterior"
            >
              <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden sm:inline">Dia Anterior</span>
            </Button>

            {/* Coluna central limpa: identidade e data — "Hoje" mora no
                HEADER verde, abaixo das badges Ano/Estação (posição final
                definida pelo autor 2026-08-22) */}
            <div className="flex flex-col items-center gap-0.5">
              <DatePicker date={currentDate} onDateChange={handleDateChange} />
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDateChange(addDays(currentDate, 1))}
                className="text-secondary hover:text-primary transition-colors gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-4"
                aria-label="Próximo dia"
              >
                <span className="hidden sm:inline">Próximo Dia</span>
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              </Button>

              {/* Tema claro/escuro na barra FIXA (refino do autor
                  2026-08-22): mesma altura dos controles de navegação */}
              <>
                <span className="h-4 w-px bg-accent/30" aria-hidden="true" />
                <ModeToggle />
              </>
            </div>
          </div>
        </div>

        <main id="conteudo" className="container mx-auto px-3 md:px-4 py-8 md:py-12 max-w-6xl">
          <div className="space-y-10 md:space-y-14">
            {/* Welcome Section */}
            <section className="text-center space-y-4 md:space-y-6 animate-fade-in px-3 md:px-4">
              <div className="flex justify-center mb-3 md:mb-4">
                <span className="text-accent-texto text-xl md:text-2xl">✦ ✧ ✦</span>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-display text-secondary tracking-tight">
                A Liturgia como Tradição
              </h2>
              <p className="text-foreground/70 max-w-prose mx-auto text-base md:text-xl leading-relaxed md:leading-relaxed italic font-body">
                Conecte-se com a herança cristã através das leituras diárias. Um convite à devoção e
                ao silêncio através da Palavra.
              </p>
              <div className="divider-ornate">
                <span className="divider-line"></span>
                <span className="text-accent-texto">❖</span>
                <span className="divider-line"></span>
              </div>

              <div className="flex items-center justify-center gap-2">
                {/* Favoritos no web (backlog 2026-08-21) — paridade com o
                    mobile: coração do dia, persistido em localStorage */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(dateKey)}
                  className="text-muted-foreground hover:text-accent-texto transition-colors gap-2 text-xs"
                  aria-pressed={favorited}
                >
                  <Heart
                    className={favorited ? 'w-3.5 h-3.5 fill-red-600 text-red-600' : 'w-3.5 h-3.5'}
                  />
                  {favorited ? 'Favoritado' : 'Favoritar este dia'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleShareDay}
                  className="text-muted-foreground hover:text-accent-texto transition-colors gap-2 text-xs"
                >
                  {shared ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                  {shared ? 'Copiado!' : 'Compartilhar este dia'}
                </Button>
              </div>
            </section>

            {/* Dias favoritados — chips clicáveis, mais recente primeiro.
                Só aparece quando existe pelo menos um favorito */}
            {favorites.length > 0 && (
              <section className="text-center space-y-3 px-4 animate-fade-in">
                <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-muted-foreground">
                  Dias Favoritados
                </p>
                <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                  {[...favorites]
                    .sort((a, b) => b.localeCompare(a))
                    .map((favDate) => (
                      <button
                        key={favDate}
                        onClick={() => handleDateChange(parseISO(favDate))}
                        className={`text-xs border rounded-full px-3 py-1 transition-colors ${
                          favDate === dateKey
                            ? 'border-accent bg-accent/15 text-secondary'
                            : 'border-accent/30 hover:bg-accent/10'
                        }`}
                        aria-label={`Ir para ${format(parseISO(favDate), "d 'de' MMMM", {
                          locale: ptBR,
                        })}`}
                      >
                        {format(parseISO(favDate), 'd MMM', { locale: ptBR })}
                      </button>
                    ))}
                </div>
              </section>
            )}

            {/* O ofício do dia — Coleta abre o bloco, seguida das
                leituras na ordem litúrgica (5.3, 2026-08-30): a Coleta é
                a oração que abre a liturgia, não parte da Lectio Divina;
                juntas formam a unidade "o ofício do dia". O Salmo ganhou
                destaque próprio de resposta da congregação. */}
            <section className="space-y-8 md:space-y-12 md:max-w-4xl mx-auto w-full">
              {devotional.collect && (
                <div className="animate-fade-in">
                  <ErrorBoundary name="Coleta">
                    <CollectSection collect={devotional.collect} />
                  </ErrorBoundary>
                </div>
              )}

              <div className="text-center space-y-3 md:space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <h3 className="text-2xl md:text-3xl font-display text-secondary italic">
                    Lectio Divina
                  </h3>
                  <GlossaryTerm term="lectio" />
                </div>
                <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-[11px] md:text-xs uppercase tracking-[0.15em] md:tracking-[0.2em] font-bold text-muted-foreground">
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5">
                    Ano Litúrgico {devotional.liturgicalInfo.cycle}
                  </span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5">
                    {devotional.readings.length} Estações da Palavra
                  </span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5">
                    Textos em Almeida Revista e Corrigida
                  </span>
                </p>
              </div>

              <div className="grid gap-8 md:gap-12">
                <ErrorBoundary name="Leituras">
                  {devotional.readings.map((reading, index) => (
                    <ReadingCard
                      key={`${reading.type}-${reading.reference}`}
                      reading={reading}
                      index={index}
                    />
                  ))}
                </ErrorBoundary>
              </div>
            </section>

            {/* Prayer Section */}
            <section className="animate-fade-in md:max-w-4xl mx-auto w-full">
              <ErrorBoundary name="Oração">
                <PrayerSection prayer={devotional.prayer} />
              </ErrorBoundary>
            </section>

            {/* Meditation Section */}
            <section className="animate-fade-in md:max-w-4xl mx-auto w-full">
              <ErrorBoundary name="Meditação">
                <MeditationSection meditation={devotional.meditation} />
              </ErrorBoundary>
            </section>

            {/* Citação do dia — API do Scriptorium (fonte única, ADR 001) */}
            <LewisQuoteSection date={currentDate} />

            {/* Pintura do dia — Bíblia na Arte (paridade com o mobile, 2026-08-23) */}
            <ErrorBoundary name="Pintura do Dia">
              <ArtSection date={currentDate} />
            </ErrorBoundary>

            {/* Anúncio discreto e responsivo antes do rodapé */}
            <AdUnit className="my-8 md:max-w-4xl mx-auto w-full flex justify-center overflow-hidden" />
          </div>
        </main>

        <Footer season={devotional.liturgicalInfo.season} />
      </div>
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background animate-pulse" />}>
      <HomeContent />
    </Suspense>
  );
}
