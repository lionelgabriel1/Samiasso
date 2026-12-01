import test from 'node:test';
import assert from 'node:assert/strict';
import { getOptimizedImageMeta } from './imageVariants';

test('maps known original JPEG path to responsive WebP srcSet and dimensions', () => {
  const meta = getOptimizedImageMeta('/images/Foto da escola feita com drone.jpg');
  assert.ok(meta);
  assert.equal(meta.slug, 'escola-drone');
  assert.equal(meta.width, 1080);
  assert.equal(meta.height, 608);
  assert.equal(meta.webp640, '/images/opt/escola-drone-640.webp');
  assert.equal(meta.webpFull, '/images/opt/escola-drone-full.webp');
  assert.equal(
    meta.webpSrcSet,
    '/images/opt/escola-drone-640.webp 640w, /images/opt/escola-drone-full.webp 1080w'
  );
});

test('handles URL-encoded image paths identically', () => {
  const meta = getOptimizedImageMeta('/images/Duas%20estudantes%20no%20laborat%C3%B3rio.jpg');
  assert.ok(meta);
  assert.equal(meta.slug, 'estudantes-laboratorio');
  assert.equal(meta.width, 1080);
  assert.equal(meta.height, 851);
});

test('returns null for SVG, data URLs, or unknown external URLs', () => {
  assert.equal(getOptimizedImageMeta('/images/itpss-logo.svg'), null);
  assert.equal(getOptimizedImageMeta('data:image/png;base64,abc'), null);
  assert.equal(getOptimizedImageMeta(''), null);
  assert.equal(getOptimizedImageMeta(undefined), null);
});
