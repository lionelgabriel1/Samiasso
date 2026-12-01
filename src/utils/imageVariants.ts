export interface OptimizedImageMeta {
  slug: string;
  originalSrc: string;
  width: number;
  height: number;
  webp640: string;
  webpFull: string;
  webpSrcSet: string;
}

const IMAGE_MANIFEST: Record<string, { slug: string; width: number; height: number }> = {
  '/images/Foto da escola feita com drone.jpg': {
    slug: 'escola-drone',
    width: 1080,
    height: 608,
  },
  '/images/Foto com drone da escola com alunos nos corredores.jpg': {
    slug: 'escola-alunos-corredores',
    width: 1080,
    height: 608,
  },
  '/images/Foto da escola da vista de baixo pra cima.jpg': {
    slug: 'escola-vista-baixo',
    width: 1080,
    height: 810,
  },
  '/images/Foto da escola num andar de cima.jpg': {
    slug: 'escola-andar-cima',
    width: 960,
    height: 1280,
  },
  '/images/Foto do bloco de baixo da escola.jpg': {
    slug: 'escola-bloco-baixo',
    width: 1080,
    height: 608,
  },
  '/images/Duas estudantes no laboratório.jpg': {
    slug: 'estudantes-laboratorio',
    width: 1080,
    height: 851,
  },
  '/images/Laboratório com camas com manequins.jpg': {
    slug: 'laboratorio-camas-manequins',
    width: 1080,
    height: 608,
  },
  '/images/Mulher numa sala cheia de microscópios .jpg': {
    slug: 'sala-microscopios',
    width: 1080,
    height: 720,
  },
  '/images/Mulher observando no microscópio .jpg': {
    slug: 'observando-microscopio',
    width: 853,
    height: 1066,
  },
  '/images/Mulher_peganddo_um esqueleto humano.jpg': {
    slug: 'anatomia-esqueleto',
    width: 1080,
    height: 770,
  },
};

function normalizeImageKey(src: string): string {
  const trimmed = src.trim();
  if (!trimmed.includes('%')) return trimmed;
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

export function getOptimizedImageMeta(src?: string): OptimizedImageMeta | null {
  if (!src) return null;
  const normalized = normalizeImageKey(src);
  const entry = IMAGE_MANIFEST[normalized];
  if (!entry) return null;

  const webp640 = `/images/opt/${entry.slug}-640.webp`;
  const webpFull = `/images/opt/${entry.slug}-full.webp`;
  const webpSrcSet = `${webp640} 640w, ${webpFull} ${entry.width}w`;

  return {
    slug: entry.slug,
    originalSrc: normalized,
    width: entry.width,
    height: entry.height,
    webp640,
    webpFull,
    webpSrcSet,
  };
}
