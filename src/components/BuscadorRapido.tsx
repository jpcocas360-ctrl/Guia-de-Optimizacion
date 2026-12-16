import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Disc3,
  HelpCircle,
  Play,
  Search,
  UserRound,
  Wrench,
  X,
  CornerDownLeft,
} from 'lucide-react';
import { buscar, type EntradaIndice, type TipoEntrada } from '@/lib/indice';

const iconos: Record<TipoEntrada, typeof BookOpen> = {
  Guía: BookOpen,
  Herramienta: Wrench,
  Distribución: Disc3,
  Perfil: UserRound,
  Pregunta: HelpCircle,
  Sección: Compass,
};

const sugerencias = ['no arranca', 'reinstalar', 'wifi', 'iso', 'linux'];

export default function BuscadorRapido() {
  const [abierto, setAbierto] = useState(false);
  const [consulta, setConsulta] = useState('');
  const [indice, setIndice] = useState<EntradaIndice[] | null>(null);
  const [error, setError] = useState(false);
  const [activo, setActivo] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const previoRef = useRef<HTMLElement | null>(null);
  const abiertoRef = useRef(false);

  abiertoRef.current = abierto;

  const resultados = useMemo(() => {
    if (!indice) return [];
    const q = consulta.trim();
    if (!q) return indice.slice(0, 5);
    return buscar(indice, q, 8);
  }, [consulta, indice]);

  const abrir = useCallback((q = '') => {
    setConsulta(q);
    setActivo(0);
    setAbierto(true);
  }, []);

  const cerrar = useCallback(() => {
    setAbierto(false);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const escribiendo =
        !!target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (abiertoRef.current) setAbierto(false);
        else abrir();
        return;
      }

      if (event.key === '/' && !escribiendo && !abiertoRef.current) {
        event.preventDefault();
        abrir();
      }
    }

    function onAbrir(event: Event) {
      const detalle = (event as CustomEvent<{ q?: string }>).detail;
      const trigger = event.target as HTMLElement | null;
      trigger?.closest('details')?.removeAttribute('open');
      abrir(detalle?.q ?? '');
    }

    function onClic(event: MouseEvent) {
      const trigger = (event.target as HTMLElement | null)?.closest('[data-abrir-buscador]');
      if (!trigger) return;
      event.preventDefault();
      abrir();
    }

    window.addEventListener('keydown', onKey);
    window.addEventListener('ow:buscar', onAbrir as EventListener);
    document.addEventListener('click', onClic);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('ow:buscar', onAbrir as EventListener);
      document.removeEventListener('click', onClic);
    };
  }, [abrir]);

  useEffect(() => {
    if (!abierto || indice || error) return;
    let cancelado = false;
    fetch('/indice.json')
      .then((respuesta) => (respuesta.ok ? respuesta.json() : Promise.reject(new Error('indice'))))
      .then((datos: EntradaIndice[]) => {
        if (!cancelado) setIndice(datos);
      })
      .catch(() => {
        if (!cancelado) setError(true);
      });
    return () => {
      cancelado = true;
    };
  }, [abierto, indice, error]);

  useEffect(() => {
    if (!abierto) return;
    previoRef.current = document.activeElement as HTMLElement | null;
    const temporizador = window.setTimeout(() => inputRef.current?.focus(), 40);
    document.body.classList.add('overflow-hidden');
    return () => {
      window.clearTimeout(temporizador);
      document.body.classList.remove('overflow-hidden');
      previoRef.current?.focus();
    };
  }, [abierto]);

  useEffect(() => {
    setActivo(0);
  }, [consulta]);

  if (!abierto) return null;

  const total = resultados.length;
  const mostrarSugerencias = consulta.trim().length === 0;

  function manejarTeclas(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      cerrar();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActivo((i) => (total === 0 ? 0 : (i + 1) % total));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActivo((i) => (total === 0 ? 0 : (i - 1 + total) % total));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const destino = resultados[activo];
      if (destino) window.location.assign(destino.url);
    }
  }

  return (
    <div
      class="fixed inset-0 z-[90] flex items-start justify-center bg-night/65 px-4 pb-4 pt-[8vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) cerrar();
      }}
      onKeyDown={manejarTeclas}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar en Optimiza Windows"
        class="w-full max-w-2xl overflow-hidden rounded-lg border border-line bg-surface shadow-[0_30px_80px_-20px_rgba(4,15,26,0.65)]"
      >
        <div class="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={consulta}
            onChange={(event) => setConsulta(event.target.value)}
            placeholder="¿Qué te pasa? Prueba «no arranca», «wifi», «reinstalar»…"
            role="combobox"
            aria-expanded="true"
            aria-controls="ow-resultados"
            aria-autocomplete="list"
            aria-activedescendant={total > 0 ? `ow-op-${activo}` : undefined}
            autoComplete="off"
            spellCheck={false}
            class="h-11 w-full bg-transparent text-[1.05rem] text-ink outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={cerrar}
            class="flex size-9 shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-brand hover:text-ink"
            aria-label="Cerrar búsqueda"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div class="max-h-[60vh] overflow-y-auto p-2">
          {error && (
            <p class="px-3 py-6 text-[0.95rem] leading-relaxed text-muted">
              No se pudo cargar el buscador. Usa el <a href="/guias/" class="font-semibold text-brand-strong underline underline-offset-2">índice de guías</a> mientras tanto.
            </p>
          )}

          {!error && !indice && (
            <p class="px-3 py-6 font-mono text-[0.85rem] text-muted" role="status">
              Cargando…
            </p>
          )}

          {!error && indice && (
            <>
              <p class="px-3 pb-1 pt-2 font-mono text-[0.75rem] uppercase tracking-wide text-muted">
                {mostrarSugerencias ? 'Empieza por aquí' : total === 0 ? 'Sin resultados' : `${total} resultado${total === 1 ? '' : 's'}`}
              </p>

              {total === 0 && (
                <div class="px-3 pb-3 pt-1">
                  <p class="text-[0.95rem] leading-relaxed text-muted">
                    No encuentro nada para «{consulta.trim()}». Prueba con otra palabra o revisa el índice completo.
                  </p>
                  <ul class="mt-3 flex flex-wrap gap-2">
                    {sugerencias.map((s) => (
                      <li>
                        <button
                          type="button"
                          onClick={() => setConsulta(s)}
                          class="inline-flex min-h-9 items-center rounded-full border border-line bg-surface-2 px-3 text-[0.85rem] font-medium text-ink transition-colors hover:border-brand hover:text-brand-strong"
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <ul id="ow-resultados" role="listbox" aria-label="Resultados de búsqueda">
                {resultados.map((entrada, i) => {
                  const Icono = iconos[entrada.tipo];
                  const seleccionado = i === activo;
                  return (
                    <li key={`${entrada.tipo}-${entrada.url}-${entrada.titulo}`} role="presentation">
                      <a
                        id={`ow-op-${i}`}
                        role="option"
                        aria-selected={seleccionado}
                        href={entrada.url}
                        onMouseEnter={() => setActivo(i)}
                        class={`flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors ${
                          seleccionado ? 'bg-brand-soft' : 'hover:bg-surface-2'
                        }`}
                      >
                        <span
                          class={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${
                            seleccionado ? 'bg-surface text-brand-strong' : 'bg-surface-2 text-muted'
                          }`}
                        >
                          <Icono className="size-4" aria-hidden="true" />
                        </span>
                        <span class="min-w-0 flex-1">
                          <span class="flex items-center gap-2">
                            <span class="truncate text-[0.97rem] font-semibold text-ink">{entrada.titulo}</span>
                            {entrada.video && (
                              <span class="inline-flex shrink-0 items-center gap-1 rounded-full bg-night px-2 py-0.5 font-mono text-[0.65rem] text-white">
                                <Play className="size-2.5" aria-hidden="true" /> vídeo
                              </span>
                            )}
                          </span>
                          <span class="mt-0.5 block truncate text-[0.85rem] text-muted">{entrada.descripcion}</span>
                          <span class="mt-1 block font-mono text-[0.7rem] text-muted">
                            {entrada.tipo} · {entrada.meta}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-2 px-4 py-2.5 font-mono text-[0.72rem] text-muted">
          <span class="inline-flex items-center gap-3">
            <span>↑↓ mover</span>
            <span class="inline-flex items-center gap-1">
              <CornerDownLeft className="size-3" aria-hidden="true" /> abrir
            </span>
            <span>Esc cerrar</span>
          </span>
          <span>Ctrl K · /</span>
        </div>
      </div>
    </div>
  );
}
