import { useId, useState } from 'react';

type Rol = 'estudiante' | 'admin';

interface Props {
  rolInicial: Rol;
  error: string;
  next: string;
  ci: string;
  email: string;
  sesionEstudiante: string | null;
}

const MENSAJES: Record<string, string> = {
  ci: 'El CI no es válido. Debe empezar con la sigla de tu carrera y continuar con números (ej. SIS956489).',
  email: 'Usa tu correo institucional terminado en @unifranz.edu.bo.',
  credenciales: 'Usuario o contraseña incorrectos.',
};

const inputClass =
  'mt-1.5 min-h-11 w-full rounded-md border border-line bg-bg px-3 text-[1rem] text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25';

export default function LoginPanel({ rolInicial, error, next, ci, email, sesionEstudiante }: Props) {
  const [rol, setRol] = useState<Rol>(rolInicial);
  const baseId = useId();
  const idEstudiante = `${baseId}-estudiante`;
  const idAdmin = `${baseId}-admin`;

  const errorEstudiante = error === 'ci' || error === 'email' ? MENSAJES[error] : '';
  const errorAdmin = error === 'credenciales' ? MENSAJES[error] : '';

  const tabs: { id: Rol; label: string; panelId: string }[] = [
    { id: 'estudiante', label: 'Estudiante', panelId: idEstudiante },
    { id: 'admin', label: 'Administrador', panelId: idAdmin },
  ];

  return (
    <div className="rounded-lg border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(13,27,42,0.05)] sm:p-8">
      <div
        role="tablist"
        aria-label="Tipo de acceso"
        className="grid grid-cols-2 gap-1 rounded-md border border-line bg-surface-2 p-1"
      >
        {tabs.map((tab) => {
          const activo = rol === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${tab.id}-tab`}
              aria-selected={activo}
              aria-controls={tab.panelId}
              tabIndex={activo ? 0 : -1}
              onClick={() => setRol(tab.id)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                  event.preventDefault();
                  const siguiente: Rol = tab.id === 'estudiante' ? 'admin' : 'estudiante';
                  setRol(siguiente);
                  document.getElementById(`${siguiente}-tab`)?.focus();
                }
              }}
              className={`min-h-11 rounded-md px-3 text-[0.93rem] font-semibold transition-colors duration-150 ${
                activo ? 'bg-ink text-white' : 'text-muted hover:bg-surface hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {rol === 'estudiante' ? (
        <div role="tabpanel" id={idEstudiante} aria-labelledby="estudiante-tab" className="mt-6">
          <h2 className="text-[1.25rem] font-semibold tracking-tight">Entrar con tu CI y correo Unifranz</h2>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">
            Tu CI empieza con la sigla de tu carrera. Ejemplo: <span className="font-mono font-semibold text-ink">SIS956489</span>.
          </p>

          {errorEstudiante && (
            <p role="alert" className="mt-4 rounded-md border border-danger/30 bg-danger-soft px-3 py-2.5 text-[0.92rem] text-danger">
              {errorEstudiante}
            </p>
          )}

          <form method="post" action="/api/auth/login-estudiante" className="mt-5 space-y-4" noValidate>
            {next && <input type="hidden" name="next" value={next} />}

            <div>
              <label htmlFor="login-ci" className="block text-[0.92rem] font-semibold">
                Carné de identidad
              </label>
              <input
                id="login-ci"
                name="ci"
                type="text"
                required
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={13}
                placeholder="SIS956489"
                defaultValue={ci}
                aria-invalid={error === 'ci' || undefined}
                aria-describedby="login-ci-ayuda"
                className={`${inputClass} font-mono uppercase`}
              />
              <p id="login-ci-ayuda" className="mt-1.5 text-[0.85rem] text-muted">
                Siglas válidas: SIS, MED, ODO, ENF, ADM, ICO, DER, PSI, ARQ, IO.
              </p>
            </div>

            <div>
              <label htmlFor="login-email" className="block text-[0.92rem] font-semibold">
                Correo institucional
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder="nombre.apellido@unifranz.edu.bo"
                defaultValue={email}
                aria-invalid={error === 'email' || undefined}
                aria-describedby="login-email-ayuda"
                className={inputClass}
              />
              <p id="login-email-ayuda" className="mt-1.5 text-[0.85rem] text-muted">
                Debe terminar en @unifranz.edu.bo.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-4 text-[0.95rem] font-semibold text-white transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-night active:translate-y-0"
            >
              Entrar a las guías
            </button>
          </form>
        </div>
      ) : (
        <div role="tabpanel" id={idAdmin} aria-labelledby="admin-tab" className="mt-6">
          <h2 className="text-[1.25rem] font-semibold tracking-tight">Entrar como administrador</h2>
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">
            Consulta quiénes han entrado a las guías y cómo se reparten por carrera.
          </p>

          {sesionEstudiante && (
            <p className="mt-4 rounded-md border border-line bg-surface-2 px-3 py-2.5 text-[0.9rem] text-muted">
              Hay una sesión de estudiante abierta (CI {sesionEstudiante}). Al entrar como administrador se reemplazará.
            </p>
          )}

          {errorAdmin && (
            <p role="alert" className="mt-4 rounded-md border border-danger/30 bg-danger-soft px-3 py-2.5 text-[0.92rem] text-danger">
              {errorAdmin}
            </p>
          )}

          <form method="post" action="/api/auth/login-admin" className="mt-5 space-y-4">
            <div>
              <label htmlFor="login-usuario" className="block text-[0.92rem] font-semibold">
                Usuario
              </label>
              <input
                id="login-usuario"
                name="usuario"
                type="text"
                required
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-[0.92rem] font-semibold">
                Contraseña
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-4 text-[0.95rem] font-semibold text-white transition-[transform,background-color] duration-150 hover:-translate-y-px hover:bg-night active:translate-y-0"
            >
              Entrar al panel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
