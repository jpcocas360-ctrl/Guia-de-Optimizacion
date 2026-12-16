export const CARRERAS = {
  SIS: 'Ingeniería de Sistemas e Innovación Digital',
  MED: 'Medicina',
  ODO: 'Odontología',
  ENF: 'Enfermería',
  ADM: 'Administración de Empresas',
  ICO: 'Ingeniería Comercial',
  DER: 'Derecho',
  PSI: 'Psicología',
  ARQ: 'Arquitectura',
  IO: 'Ingeniería Industrial',
} as const;

export type SiglaCarrera = keyof typeof CARRERAS;

export const SIGLAS = Object.keys(CARRERAS) as SiglaCarrera[];

const RE_CI = new RegExp(`^(${SIGLAS.join('|')})(\\d{5,9})$`);
const RE_EMAIL = /^[^\s@]+@unifranz\.edu\.bo$/;

export function normalizarCi(valor: string) {
  return valor.replace(/\s+/g, '').toUpperCase();
}

export function normalizarEmail(valor: string) {
  return valor.trim().toLowerCase();
}

export function validarEstudiante(ci: string, email: string) {
  const ciNormalizado = normalizarCi(ci);
  const emailNormalizado = normalizarEmail(email);
  const coincidencia = RE_CI.exec(ciNormalizado);

  if (!coincidencia) {
    return { ok: false as const, error: 'ci' as const };
  }

  if (!RE_EMAIL.test(emailNormalizado)) {
    return { ok: false as const, error: 'email' as const };
  }

  const sigla = coincidencia[1] as SiglaCarrera;

  return {
    ok: true as const,
    ci: ciNormalizado,
    email: emailNormalizado,
    sigla,
    carrera: CARRERAS[sigla],
  };
}
