import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const DURACION_SESION_MS = 8 * 60 * 60 * 1000;

interface GlobalConDb {
  __optimizaDb?: DatabaseSync;
}

const globalConDb = globalThis as unknown as GlobalConDb;

export interface Estudiante {
  id: number;
  ci: string;
  email: string;
  carrera_sigla: string;
  carrera_nombre: string;
}

export interface FilaSesion {
  id: string;
  rol: 'estudiante' | 'admin';
  expira: number;
  estudiante_id: number | null;
  admin_id: number | null;
  ci: string | null;
  email: string | null;
  carrera_sigla: string | null;
  carrera_nombre: string | null;
  usuario: string | null;
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, almacenado: string) {
  const [algoritmo, salt, hash] = almacenado.split('$');
  if (algoritmo !== 'scrypt' || !salt || !hash) return false;
  const esperado = Buffer.from(hash, 'hex');
  const calculado = scryptSync(password, salt, esperado.length);
  return esperado.length === calculado.length && timingSafeEqual(esperado, calculado);
}

function rutaBaseDatos() {
  return process.env.DB_PATH || path.resolve(process.cwd(), 'data', 'optimiza.db');
}

function sembrarAdmin(db: DatabaseSync) {
  const usuario = process.env.ADMIN_USER || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'root';
  const fila = db.prepare('SELECT id FROM admins WHERE usuario = ?').get(usuario) as { id: number } | undefined;

  if (!fila) {
    db.prepare('INSERT INTO admins (usuario, password_hash) VALUES (?, ?)').run(usuario, hashPassword(password));
  } else if (process.env.ADMIN_PASSWORD) {
    db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(hashPassword(password), fila.id);
  }
}

export function getDb() {
  if (globalConDb.__optimizaDb) return globalConDb.__optimizaDb;

  const ruta = rutaBaseDatos();
  mkdirSync(path.dirname(ruta), { recursive: true });

  const db = new DatabaseSync(ruta);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS estudiantes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ci TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL,
      carrera_sigla TEXT NOT NULL,
      carrera_nombre TEXT NOT NULL,
      creado_en TEXT NOT NULL,
      ultimo_login TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS accesos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id) ON DELETE CASCADE,
      guia_slug TEXT NOT NULL,
      fecha_hora TEXT NOT NULL,
      ip TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_accesos_estudiante ON accesos(estudiante_id);
    CREATE INDEX IF NOT EXISTS idx_accesos_fecha ON accesos(fecha_hora);

    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sesiones (
      id TEXT PRIMARY KEY,
      rol TEXT NOT NULL CHECK (rol IN ('estudiante', 'admin')),
      estudiante_id INTEGER REFERENCES estudiantes(id) ON DELETE CASCADE,
      admin_id INTEGER REFERENCES admins(id) ON DELETE CASCADE,
      expira INTEGER NOT NULL
    );
  `);

  sembrarAdmin(db);
  globalConDb.__optimizaDb = db;
  return db;
}

export function upsertEstudiante(ci: string, email: string, sigla: string, carrera: string): Estudiante {
  const db = getDb();
  const ahora = new Date().toISOString();
  const fila = db
    .prepare(
      `INSERT INTO estudiantes (ci, email, carrera_sigla, carrera_nombre, creado_en, ultimo_login)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(ci) DO UPDATE SET
         email = excluded.email,
         carrera_sigla = excluded.carrera_sigla,
         carrera_nombre = excluded.carrera_nombre,
         ultimo_login = excluded.ultimo_login
       RETURNING id, ci, email, carrera_sigla, carrera_nombre`,
    )
    .get(ci, email, sigla, carrera, ahora, ahora) as unknown as Estudiante;
  return fila;
}

export function registrarAcceso(estudianteId: number, guiaSlug: string, ip: string | null) {
  const db = getDb();
  db.prepare('INSERT INTO accesos (estudiante_id, guia_slug, fecha_hora, ip) VALUES (?, ?, ?, ?)').run(
    estudianteId,
    guiaSlug,
    new Date().toISOString(),
    ip,
  );
}

export function autenticarAdmin(usuario: string, password: string) {
  const db = getDb();
  const fila = db.prepare('SELECT id, usuario, password_hash FROM admins WHERE usuario = ?').get(usuario) as
    | { id: number; usuario: string; password_hash: string }
    | undefined;
  if (!fila || !verifyPassword(password, fila.password_hash)) return null;
  return { id: fila.id, usuario: fila.usuario };
}

export function crearSesionDb(rol: 'estudiante' | 'admin', opciones: { estudianteId?: number; adminId?: number }) {
  const db = getDb();
  const id = randomBytes(32).toString('hex');
  const ahora = Date.now();
  db.prepare('DELETE FROM sesiones WHERE expira < ?').run(ahora);
  db.prepare('INSERT INTO sesiones (id, rol, estudiante_id, admin_id, expira) VALUES (?, ?, ?, ?, ?)').run(
    id,
    rol,
    opciones.estudianteId ?? null,
    opciones.adminId ?? null,
    ahora + DURACION_SESION_MS,
  );
  return id;
}

export function obtenerSesionDb(id: string) {
  const db = getDb();
  const fila = db
    .prepare(
      `SELECT s.id, s.rol, s.expira, s.estudiante_id, s.admin_id,
              e.ci, e.email, e.carrera_sigla, e.carrera_nombre,
              a.usuario
       FROM sesiones s
       LEFT JOIN estudiantes e ON e.id = s.estudiante_id
       LEFT JOIN admins a ON a.id = s.admin_id
       WHERE s.id = ?`,
    )
    .get(id) as unknown as FilaSesion | undefined;
  return fila;
}

export function eliminarSesionDb(id: string) {
  const db = getDb();
  db.prepare('DELETE FROM sesiones WHERE id = ?').run(id);
}
