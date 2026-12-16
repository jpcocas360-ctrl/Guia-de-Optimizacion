import { useMemo, useState } from 'react';
import { ArrowUpRight, Play, Search, X } from 'lucide-react';

export interface GuiaLista {
  id: string;
  title: string;
  description: string;
  categoria: 'optimizar' | 'reinstalar' | 'linux';
  level: string;
  minutes: number;
  order: number;
  image: string;
  imageAlt: string;
  video: boolean;
}

type Filtro = 'todas' | 'empezar' | 'con-video' | 'optimizar' | 'reinstalar' | 'linux';

const filtros: { id: Filtro; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'empezar', label: 'Empieza aquí' },
  { id: 'con-video', label: 'Con vídeo' },
  { id: 'optimizar', label: 'Optimizar' },
  { id: 'reinstalar', label: 'Reinstalar' },
  { id: 'linux', label: 'Linux' },
];

const categoriaLabel: Record<GuiaLista['categoria'], string> = {
  optimizar: 'Optimizar',
  reinstalar: 'Reinstalar',
  linux: 'Linux',
};

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function ListaGuias({ guias }: { guias: GuiaLista[] }) {
  const [consulta, setConsulta] = useState('');
  const [filtro, setFiltro] = useState<Filtro>('todas');

  const visibles = useMemo(() => {
    const q = normalizar(consulta);
    const terminos = q.split(' ').filter((t) => t.length > 1);

    return guias.filter((guia) => {
      if (filtro === 'empezar' && guia.order > 3) return false;
      if (filtro === 'con-video' && !guia.video) return false;
      if ((filtro === 'optimizar' || filtro === 'reinstalar' || filtro === 'linux') && guia.categoria !== filtro) {
        return false;
      }
      if (!terminos.length) return true;
      const texto = normalizar(`${guia.title} ${guia.description} ${guia.level} ${categoriaLabel[guia.categoria]}`);
      return terminos.every((t) => texto.includes(t));
    });
  }, [consulta, filtro, guias]);

  const empezar = guias.filter((g) => g.order <= 3).sort((a, b) => a.order - b.order);
  const mostrarEmpieza = filtro === 'todas' && consulta.trim().length === 0;

  return (
    <div>
      <div class="rounded-lg border border-line bg-surface p-4 shadow-[0_1px_2px_rgba(13,27,42,0.05)] sm:p-5">
        <label for="buscar-guia" class="font-mono text-[0.75rem] uppercase tracking-wide text-muted">
          Buscar en las guías
        </label>
        <div class="mt-2 flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            id="buscar-guia"
            type="search"
            value={consulta}
            onChange={(event) => setConsulta(event.target.value)}
            placeholder="Ej.: no arranca, wifi, particiones, ISO…"
            class="h-11 w-full bg-transparent text-[0.98rem] text-ink outline-none placeholder:text-muted"
          />
          {consulta && (
            <button
              type="button"
              onClick={() => setConsulta('')}
              class="flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-ink"
              aria-label="Borrar búsqueda"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div class="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar guías">
          {filtros.map((f) => {
            const activo = filtro === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={activo}
                onClick={() => setFiltro(f.id)}
                class={`inline-flex min-h-11 items-center rounded-full border px-4 text-[0.88rem] font-semibold transition-[transform,background-color,color,border-color] duration-150 active:translate-y-px ${
                  activo
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-surface text-ink hover:border-brand hover:text-brand-strong'
                }`}
              >
                {f.label}
              </button>
            );
          })}
          <p class="ml-auto font-mono text-[0.8rem] text-muted" aria-live="polite">
            {visibles.length} de {guias.length}
          </p>
        </div>
      </div>

      {mostrarEmpieza && (
        <div class="mt-8 rounded-lg border border-brand/25 bg-brand-soft/60 p-4 sm:p-5">
          <p class="font-mono text-[0.75rem] uppercase tracking-wide text-brand-strong">Si es tu primera vez</p>
          <ol class="mt-3 grid gap-2 sm:grid-cols-3">
            {empezar.map((g) => (
              <li>
                <a
                  href={`/guias/${g.id}/`}
                  class="group flex min-h-11 items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 text-[0.9rem] font-semibold leading-snug transition-colors hover:border-brand hover:text-brand-strong"
                >
                  <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft font-mono text-[0.72rem] text-brand-strong">
                    {g.order}
                  </span>
                  <span class="flex-1">{g.title}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}

      {visibles.length === 0 ? (
        <div class="mt-8 rounded-lg border border-line bg-surface p-6">
          <p class="text-[0.98rem] leading-relaxed text-muted">
            No hay guías que coincidan con «{consulta.trim()}». Prueba con otra palabra o quita los filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setConsulta('');
              setFiltro('todas');
            }}
            class="mt-4 inline-flex min-h-11 items-center rounded-md border border-line bg-surface-2 px-4 text-[0.9rem] font-semibold text-ink transition-colors hover:border-brand hover:text-brand-strong"
          >
            Ver todas las guías
          </button>
        </div>
      ) : (
        <ul class="mt-8 grid gap-4 lg:grid-cols-2">
          {visibles.map((g) => (
            <li class="h-full">
              <a
                href={`/guias/${g.id}/`}
                class="group flex h-full gap-4 rounded-lg border border-line bg-surface p-3 shadow-[0_1px_2px_rgba(13,27,42,0.05)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-[0_10px_28px_-16px_rgba(11,92,214,0.5)] md:flex-col md:gap-0 md:p-0"
              >
                <div class="relative shrink-0 overflow-hidden rounded-md border border-line bg-night md:rounded-none md:border-0 md:border-b">
                  <img
                    src={g.image}
                    alt={g.imageAlt}
                    width="1200"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    class="h-[54px] w-24 object-cover object-top md:aspect-video md:h-auto md:w-full md:transition-transform md:duration-300 md:group-hover:scale-[1.02]"
                  />
                  {g.video && (
                    <span class="absolute bottom-1 right-1 inline-flex items-center gap-1 rounded-full bg-night/85 px-1.5 py-0.5 font-mono text-[0.62rem] text-white">
                      <Play className="size-2.5" aria-hidden="true" /> vídeo
                    </span>
                  )}
                </div>
                <div class="flex min-w-0 flex-1 flex-col md:p-5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-[0.72rem] uppercase tracking-wide text-muted">
                      {categoriaLabel[g.categoria]}
                    </span>
                    <span class="shrink-0 rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[0.68rem] text-muted">
                      {g.level}
                    </span>
                  </div>
                  <h3 class="mt-1.5 text-[1.02rem] font-semibold leading-snug tracking-tight group-hover:text-brand-strong md:mt-3 md:text-[1.22rem]">
                    {g.title}
                  </h3>
                  <p class="mt-1 hidden text-[0.92rem] leading-relaxed text-muted sm:line-clamp-2 md:mt-2 md:block">
                    {g.description}
                  </p>
                  <p class="mt-auto pt-2 font-mono text-[0.72rem] text-muted md:pt-4 md:text-[0.76rem]">
                    {g.minutes} min
                    {g.video ? ' · con vídeo' : ''}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
