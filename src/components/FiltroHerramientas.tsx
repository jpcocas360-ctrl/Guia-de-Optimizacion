import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Tool } from '@/data/herramientas';
import { riesgoMeta } from '@/data/herramientas';
import { Badge } from '@/components/ui/badge';

type Filter = 'todos' | 'win11' | 'win10';

const filters: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'win11', label: 'Windows 11' },
  { id: 'win10', label: 'Windows 10' },
];

const riskVariant = { safe: 'safe', warn: 'warn', danger: 'danger' } as const;

export default function FiltroHerramientas({ tools }: { tools: Tool[] }) {
  const [filter, setFilter] = useState<Filter>('todos');
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    if (filter === 'todos') return tools;
    if (filter === 'win11') return tools.filter((t) => t.os.some((o) => o.toLowerCase().includes('11')));
    return tools.filter((t) => t.os.some((o) => /windows 10/i.test(o)));
  }, [filter, tools]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar herramientas por versión de Windows">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[0.9rem] font-semibold transition-[transform,background-color,color,border-color] duration-150 active:translate-y-px ${
                active
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-surface text-ink hover:border-brand hover:text-brand-strong'
              }`}
            >
              {f.label}
            </button>
          );
        })}
        <p className="ml-auto font-mono text-[0.8rem] text-muted" aria-live="polite">
          {filtered.length} de {tools.length}
        </p>
      </div>

      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {filtered.map((tool) => (
            <motion.li
              key={tool.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="h-full"
            >
              <a
                href={`/herramientas/${tool.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(13,27,42,0.05)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-[0_10px_28px_-16px_rgba(11,92,214,0.5)] sm:p-6"
              >
                <div
                  className={`-mx-5 -mt-5 mb-5 overflow-hidden border-b border-line sm:-mx-6 sm:-mt-6 ${
                    tool.imageFit === 'contain' ? 'bg-gradient-to-br from-brand-soft via-surface-2 to-surface' : 'bg-night'
                  }`}
                >
                  <img
                    src={tool.image.src}
                    alt={tool.image.alt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className={`aspect-[16/10] w-full ${
                      tool.imageFit === 'contain'
                        ? 'object-contain px-4 pt-4'
                        : 'object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]'
                    }`}
                  />
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.78rem] text-muted">{tool.maker}</p>
                    <h3 className="mt-0.5 text-[1.35rem] font-semibold tracking-tight group-hover:text-brand-strong">
                      {tool.name}
                    </h3>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted transition-[transform,background-color,color] duration-200 group-hover:rotate-45 group-hover:bg-brand-soft group-hover:text-brand-strong">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{tool.summary}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <Badge variant="brand">{tool.osLabel}</Badge>
                  <Badge variant="neutral">{tool.ease}</Badge>
                  <Badge variant={riskVariant[riesgoMeta[tool.risk].variant]}>{riesgoMeta[tool.risk].label}</Badge>
                </div>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
