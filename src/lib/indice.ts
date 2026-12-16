export type TipoEntrada = 'Guía' | 'Herramienta' | 'Distribución' | 'Perfil' | 'Pregunta' | 'Sección';

export interface EntradaIndice {
  tipo: TipoEntrada;
  titulo: string;
  descripcion: string;
  url: string;
  meta: string;
  video: boolean;
  texto: string;
}

export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ\s-]/g, ' ')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function terminos(consulta: string): string[] {
  return normalizar(consulta)
    .split(' ')
    .filter((t) => t.length > 1);
}

function escaparRegex(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function puntuar(entrada: EntradaIndice, ts: string[]): number {
  if (!ts.length) return 0;
  const titulo = normalizar(entrada.titulo);
  const meta = normalizar(entrada.meta);
  let puntos = 0;
  let encontrados = 0;

  for (const t of ts) {
    let parcial = 0;
    if (titulo === t) parcial += 12;
    else if (titulo.startsWith(t)) parcial += 8;
    else if (new RegExp(`(^|\\s)${escaparRegex(t)}`).test(titulo)) parcial += 6;
    else if (titulo.includes(t)) parcial += 4;
    else if (meta.includes(t)) parcial += 2;
    else if (entrada.texto.includes(t)) parcial += 1;

    if (parcial > 0) {
      puntos += parcial;
      encontrados += 1;
    }
  }

  if (encontrados === 0) return 0;
  if (encontrados < ts.length) puntos *= encontrados / ts.length;
  if (entrada.tipo === 'Guía') puntos += 1.5;
  return puntos;
}

export function buscar(indice: EntradaIndice[], consulta: string, limite = 8): EntradaIndice[] {
  const ts = terminos(consulta);
  if (ts.length === 0) return [];

  return indice
    .map((entrada) => ({ entrada, puntos: puntuar(entrada, ts) }))
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos || a.entrada.titulo.localeCompare(b.entrada.titulo, 'es'))
    .slice(0, limite)
    .map((x) => x.entrada);
}
