import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Props {
  code: string;
  label?: string;
  note?: string;
  tone?: 'light' | 'night';
}

export default function CopiarComando({ code, label, note, tone = 'light' }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const night = tone === 'night';

  return (
    <div>
      {label && <p className={`mb-2 text-[0.9rem] font-semibold ${night ? 'text-on-night' : 'text-ink'}`}>{label}</p>}
      <div
        className={`flex items-center gap-2 rounded-lg border p-1.5 pl-4 ${
          night ? 'border-night-line bg-[#08131e]' : 'border-line bg-surface-2'
        }`}
      >
        <code
          tabIndex={0}
          aria-label={`Comando: ${code}`}
          className={`min-w-0 flex-1 overflow-x-auto whitespace-pre py-2 font-mono text-[0.86rem] ${night ? 'text-on-night' : 'text-ink'}`}
        >
          {code}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? 'Comando copiado' : `Copiar comando: ${code}`}
          className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3.5 text-[0.85rem] font-semibold transition-[transform,background-color,color] duration-150 active:translate-y-px ${
            night
              ? 'bg-white text-night hover:bg-brand-soft'
              : 'bg-ink text-white hover:bg-brand-strong'
          }`}
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          <span>{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? 'Comando copiado al portapapeles' : ''}
      </span>
      {note && <p className={`mt-2 text-[0.87rem] leading-relaxed ${night ? 'text-on-night-muted' : 'text-muted'}`}>{note}</p>}
    </div>
  );
}
