import { useEffect, useState } from 'react';
import * as Checkbox from '@radix-ui/react-checkbox';
import { motion, useReducedMotion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  detail: string;
  href: string;
  action: string;
}

const steps: Step[] = [
  {
    id: 'restauracion',
    title: 'Crea un punto de restauración',
    detail: 'Tu botón de deshacer. Tarda dos minutos y te salva de cualquier susto.',
    href: '/guias/punto-de-restauracion/',
    action: 'Ver cómo',
  },
  {
    id: 'herramienta',
    title: 'Elige una sola herramienta',
    detail: 'WinScript si tienes Windows 11. Winhance si tienes Windows 10 o quieres una sola app para todo.',
    href: '#herramientas',
    action: 'Comparar herramientas',
  },
  {
    id: 'aplicar',
    title: 'Aplica solo lo que entiendes',
    detail: 'Empieza por privacidad, aplicaciones de inicio y bloatware. No marques todo.',
    href: '/guias/perfiles-de-ajuste/',
    action: 'Ver ajustes por objetivo',
  },
  {
    id: 'comprobar',
    title: 'Usa tu PC un día normal',
    detail: 'Si wifi, sonido, impresora o juegos fallan, desactiva ese ajuste o vuelve al punto de restauración.',
    href: '/guias/deshacer-cambios/',
    action: 'Cómo deshacer',
  },
];

const STORAGE_KEY = 'ow-plan-v1';

export default function ChecklistOptimizacion() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setDone(parsed.filter((x) => typeof x === 'string'));
      }
    } catch {
      // almacenamiento no disponible: seguimos sin persistencia
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // sin persistencia
    }
  }, [done, ready]);

  function toggle(id: string) {
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const completed = done.length;
  const pct = Math.round((completed / steps.length) * 100);
  const next = steps.find((s) => !done.includes(s.id));
  const allDone = completed === steps.length;

  return (
    <section
      aria-label="Tu plan de optimización"
      class="relative overflow-hidden rounded-2xl border border-night-line bg-night-2/90 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] backdrop-blur-sm"
    >
      <div class="flex items-center justify-between gap-3 border-b border-night-line px-5 py-3">
        <div class="flex items-center gap-2.5">
          <span class="flex gap-1.5" aria-hidden="true">
            <span class="size-2.5 rounded-full bg-[#ff6058]"></span>
            <span class="size-2.5 rounded-full bg-[#ffbd2e]"></span>
            <span class="size-2.5 rounded-full bg-[#28c840]"></span>
          </span>
          <p id="plan-title" class="font-mono text-[0.8rem] text-on-night-muted">plan-de-optimizacion</p>
        </div>
        <button
          type="button"
          onClick={() => setDone([])}
          disabled={completed === 0}
          class="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 font-mono text-[0.78rem] text-on-night-muted transition-colors hover:bg-white/5 hover:text-on-night disabled:opacity-40"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div class="px-5 pb-3 pt-4 sm:px-6">
        <div class="flex items-baseline justify-between gap-3">
          <p class="text-[0.95rem] font-semibold text-on-night">Tu plan de optimización</p>
          <p class="font-mono text-[0.8rem] text-on-night-muted" aria-live="polite">
            {completed} de {steps.length} pasos
          </p>
        </div>
        <div
          class="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label="Progreso del plan"
        >
          <div
            class="h-full rounded-full bg-[#7fe0b0] transition-[width] duration-300 ease-out"
            style={{ width: `${ready ? pct : 0}%` }}
          />
        </div>
      </div>

      <ul class="space-y-1 px-3 pb-3 sm:px-4">
        {steps.map((step, i) => {
          const checked = done.includes(step.id);
          const isNext = next?.id === step.id;
          return (
            <li key={step.id}>
              <div
                class={`flex gap-3 rounded-xl border px-3 py-3 transition-colors duration-200 sm:px-4 ${
                  isNext ? 'border-[#8fc2ff]/40 bg-white/[0.06]' : 'border-transparent'
                }`}
              >
                <Checkbox.Root
                  id={`paso-${step.id}`}
                  checked={checked}
                  onCheckedChange={() => toggle(step.id)}
                  className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[7px] border-2 border-night-line bg-night text-night transition-colors hover:border-on-night-muted data-[state=checked]:border-[#7fe0b0] data-[state=checked]:bg-[#7fe0b0]"
                >
                  <Checkbox.Indicator>
                    <Check className="size-4" strokeWidth={3.4} aria-hidden="true" />
                  </Checkbox.Indicator>
                </Checkbox.Root>
                <div class="min-w-0 flex-1">
                  <label htmlFor={`paso-${step.id}`} class="block cursor-pointer select-none">
                    <span class="flex flex-wrap items-center gap-2">
                      <span class={`text-[0.97rem] font-semibold ${checked ? 'text-on-night-muted line-through decoration-on-night-muted/60' : 'text-on-night'}`}>
                        {step.title}
                      </span>
                      {isNext && (
                        <motion.span
                          initial={reduce ? false : { opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: 0.05 }}
                          className="rounded-full bg-[#8fc2ff]/15 px-2 py-0.5 font-mono text-[0.7rem] font-medium text-[#8fc2ff]"
                        >
                          siguiente
                        </motion.span>
                      )}
                    </span>
                    <span class="mt-0.5 block text-[0.87rem] leading-relaxed text-on-night-muted">{step.detail}</span>
                  </label>
                  {isNext && (
                    <a
                      href={step.href}
                      class="mt-1.5 inline-flex min-h-9 items-center text-[0.87rem] font-semibold text-[#8fc2ff] underline decoration-[#8fc2ff]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                    >
                      {step.action}
                    </a>
                  )}
                </div>
                <span class="mt-0.5 hidden font-mono text-[0.75rem] text-on-night-muted sm:block" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div class="border-t border-night-line px-5 py-3.5 sm:px-6">
        {allDone ? (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            class="text-[0.9rem] leading-relaxed text-[#7fe0b0]"
          >
            Plan completado. Si algo falla más adelante, sabes dónde volver.
          </motion.p>
        ) : (
          <p class="text-[0.85rem] leading-relaxed text-on-night-muted">
            Marca cada paso al terminarlo. Tu progreso se guarda solo en este navegador.
          </p>
        )}
      </div>
    </section>
  );
}
