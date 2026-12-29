import type { ImageMetadata } from 'astro';

const talkImages = import.meta.glob<{ default: ImageMetadata }>('../assets/talks/*', { eager: true });
const paperImages = import.meta.glob<{ default: ImageMetadata }>('../assets/papers/*', { eager: true });

const find = (images: typeof talkImages, dir: string) => (file: string) => {
  const found = images[`../assets/${dir}/${file}`];
  if (!found) throw new Error(`No image ${file} in src/assets/${dir}`);
  return found.default;
};
export const talkImage = find(talkImages, 'talks');
export const paperImage = find(paperImages, 'papers');
