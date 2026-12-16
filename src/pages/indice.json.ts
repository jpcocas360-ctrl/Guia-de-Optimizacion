import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { herramientas } from '../data/herramientas';
import { perfiles } from '../data/perfiles';
import { faq, glosario } from '../data/faq';
import { distros } from '../data/distros';
import { palabrasClave } from '../data/palabras-clave';
import { videosGuias, videosSecciones } from '../data/videos';
import { normalizar, type EntradaIndice, type TipoEntrada } from '../lib/indice';

export const prerender = true;

const categoriaLabel: Record<string, string> = {
  optimizar: 'Optimizar Windows',
  reinstalar: 'Reinstalar Windows',
  linux: 'Linux',
};

const anclaPerfil: Record<string, string> = {
  'pc-lento': 'pc-lento-o-con-disco-duro',
  gaming: 'gaming',
  privacidad: 'privacidad',
  bateria: 'bateria-en-portatil',
  oficina: 'oficina-o-estudio',
};

function entrada(
  tipo: TipoEntrada,
  titulo: string,
  descripcion: string,
  url: string,
  meta: string,
  video: boolean,
  extra: string,
): EntradaIndice {
  return {
    tipo,
    titulo,
    descripcion,
    url,
    meta,
    video,
    texto: normalizar(`${titulo} ${descripcion} ${meta} ${extra} ${tipo}`),
  };
}

export const GET: APIRoute = async () => {
  const entradas: EntradaIndice[] = [];

  const guias = await getCollection('guias');
  guias.sort((a, b) => a.data.order - b.data.order);
  for (const guia of guias) {
    const categoria = categoriaLabel[guia.data.categoria];
    entradas.push(
      entrada(
        'Guía',
        guia.data.title,
        guia.data.description,
        `/guias/${guia.id}/`,
        `${categoria} · ${guia.data.level} · ${guia.data.minutes} min`,
        Boolean(videosGuias[guia.id]),
        `${guia.data.categoria} ${palabrasClave[guia.id] ?? ''} guia tutorial paso a paso`,
      ),
    );
  }

  for (const tool of herramientas) {
    entradas.push(
      entrada(
        'Herramienta',
        tool.name,
        tool.tagline,
        `/herramientas/${tool.slug}/`,
        `${tool.maker} · ${tool.ease}`,
        Boolean(tool.video),
        `${tool.summary} ${tool.whatItDoes.join(' ')} herramienta programa app`,
      ),
    );
  }

  for (const distro of distros) {
    entradas.push(
      entrada(
        'Distribución',
        distro.nombre,
        distro.lema,
        `/guias/elige-tu-distribucion-linux/#distro-${distro.id}`,
        `Linux · Dificultad ${distro.dificultad}`,
        Boolean(distro.video),
        `${distro.descripcion} ${distro.paraQuien} linux sistema operativo distribucion`,
      ),
    );
  }

  for (const perfil of perfiles) {
    entradas.push(
      entrada(
        'Perfil',
        perfil.title,
        perfil.problem,
        `/guias/perfiles-de-ajuste/#${anclaPerfil[perfil.slug] ?? perfil.slug}`,
        'Ajustes recomendados',
        Boolean(videosGuias['perfiles-de-ajuste']),
        `${perfil.ajustes.join(' ')} perfil objetivo`,
      ),
    );
  }

  for (const item of glosario) {
    entradas.push(
      entrada(
        'Pregunta',
        item.termino,
        item.definicion,
        '/faq/',
        'Glosario',
        false,
        'que significa glosario diccionario termino',
      ),
    );
  }

  for (const item of faq) {
    entradas.push(
      entrada('Pregunta', item.question, item.answer, '/faq/', 'Preguntas frecuentes', false, 'pregunta frecuente duda'),
    );
  }

  entradas.push(
    entrada(
      'Sección',
      'Seguridad y recuperación',
      'Qué hacer si Windows no arranca, cómo detectar estafas y proteger tus archivos.',
      '/seguridad/',
      'Sección',
      Boolean(videosSecciones.seguridad),
      'seguridad virus estafa ransomware recuperar datos',
    ),
    entrada(
      'Sección',
      'ISOs de Windows',
      'Descargas oficiales de Windows 10 y 11, con verificación y enlaces directos.',
      '/isos/',
      'Sección',
      Boolean(videosSecciones.isos),
      'iso windows 10 windows 11 descargar imagen arm64 tiny11',
    ),
  );

  return new Response(JSON.stringify(entradas), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
