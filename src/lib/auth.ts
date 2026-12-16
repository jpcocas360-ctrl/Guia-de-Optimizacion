import type { AstroCookies } from 'astro';
import { crearSesionDb, eliminarSesionDb, obtenerSesionDb } from '@/lib/db';

export const COOKIE_SESION = 'ow_sesion';
const DURACION_SEGUNDOS = 8 * 60 * 60;

export type Sesion =
  | {
      id: string;
      rol: 'estudiante';
      estudianteId: number;
      ci: string;
      email: string;
      carreraSigla: string;
      carreraNombre: string;
      expira: number;
    }
  | {
      id: string;
      rol: 'admin';
      adminId: number;
      usuario: string;
      expira: number;
    };

export function leerSesion(cookies: AstroCookies): Sesion | null {
  const id = cookies.get(COOKIE_SESION)?.value;
  if (!id) return null;

  const fila = obtenerSesionDb(id);
  if (!fila) return null;

  if (fila.expira <= Date.now()) {
    eliminarSesionDb(id);
    return null;
  }

  if (fila.rol === 'estudiante') {
    if (fila.estudiante_id === null || !fila.ci || !fila.email || !fila.carrera_sigla || !fila.carrera_nombre) {
      eliminarSesionDb(id);
      return null;
    }
    return {
      id: fila.id,
      rol: 'estudiante',
      estudianteId: fila.estudiante_id,
      ci: fila.ci,
      email: fila.email,
      carreraSigla: fila.carrera_sigla,
      carreraNombre: fila.carrera_nombre,
      expira: fila.expira,
    };
  }

  if (fila.admin_id === null || !fila.usuario) {
    eliminarSesionDb(id);
    return null;
  }
  return {
    id: fila.id,
    rol: 'admin',
    adminId: fila.admin_id,
    usuario: fila.usuario,
    expira: fila.expira,
  };
}

function escribirCookie(cookies: AstroCookies, id: string, secure: boolean) {
  cookies.set(COOKIE_SESION, id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: DURACION_SEGUNDOS,
    secure,
  });
}

export function crearSesionEstudiante(cookies: AstroCookies, estudianteId: number, secure: boolean) {
  const previa = cookies.get(COOKIE_SESION)?.value;
  if (previa) eliminarSesionDb(previa);
  const id = crearSesionDb('estudiante', { estudianteId });
  escribirCookie(cookies, id, secure);
  return id;
}

export function crearSesionAdmin(cookies: AstroCookies, adminId: number, secure: boolean) {
  const previa = cookies.get(COOKIE_SESION)?.value;
  if (previa) eliminarSesionDb(previa);
  const id = crearSesionDb('admin', { adminId });
  escribirCookie(cookies, id, secure);
  return id;
}

export function cerrarSesion(cookies: AstroCookies) {
  const id = cookies.get(COOKIE_SESION)?.value;
  if (id) eliminarSesionDb(id);
  cookies.delete(COOKIE_SESION, { path: '/' });
}
