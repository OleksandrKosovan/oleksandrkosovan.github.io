import type { ImageMetadata } from 'astro';
import happyMondayLogo from '../assets/press/happy-monday-logo.png';
import happyMondayRunning from '../assets/press/happy-monday-running.png';
import textyLogo from '../assets/press/texty-logo.png';
import textyMap from '../assets/press/texty-ruwiki-map.jpg';
import zbrucLogo from '../assets/press/zbruc-logo.png';
import videoTexty from '../assets/press/video-texty-ruwiki.jpg';
import videoWebinar from '../assets/press/video-wikimedia-webinar.jpg';
import llmsPanel from '../assets/talks/national-llms-panel.png';
import rwforkMap from '../assets/papers/rwfork-map.jpg';

interface Article {
  url: string;
  date: string;
  title: string;
  text: string;
  /** Local logo, remote white logo on a dark plate, or the Wikimedia wordmark */
  logo: { src: ImageMetadata; alt: string; height: number } | { remote: string; alt: string } | 'wikimedia';
  image: { src: ImageMetadata | string; alt: string; position?: string };
}

export const articles: Article[] = [
  {
    url: 'https://happymonday.ua/vplyv-bihu-na-zhyttia-ta-karieru',
    date: 'September 2025',
    title: 'Why We Run: Four Stories About the Impact of Running on Life and Career',
    text: 'Haruki Murakami took up running to live longer and keep the energy to write. Happy Monday asked professionals from different fields why they started running, how it affects their life and career, and what they think about on a run. Oleksandr Kosovan, data scientist, shares his story alongside three others.',
    logo: { src: happyMondayLogo, alt: 'Happy Monday', height: 60 },
    image: { src: happyMondayRunning, alt: '' },
  },
  {
    url: 'https://texty.org.ua/articles/115275/klon-vikipediyi-na-sluzhbi-propahandy-yak-ruviki-perepysuye-realnist-dlya-rosiyan/',
    date: 'July 2025',
    title: 'A Wikipedia clone in the service of propaganda. How Ruwiki rewrites reality for Russians',
    text: 'Russia built its own encyclopedia, Ruwiki (ruwiki.ru, not to be confused with ru.wikipedia.org), by copying Wikipedia and turning it into a propaganda tool. Based on our study, the article shows which pages are rewritten most often: those about the war, the occupation and Ukraine.',
    logo: { src: textyLogo, alt: 'Texty.org.ua', height: 40 },
    image: { src: textyMap, alt: 'Map of altered Ruwiki articles', position: '30% 82%' },
  },
  {
    url: 'https://meta.wikimedia.org/wiki/Research:Newsletter/2025/July',
    date: 'July 2025',
    title: 'Knowledge manipulation on Ruwiki, the Russian Wikipedia fork',
    text: 'The monthly Wikimedia Research Newsletter reviews our ICWSM 2025 study of how Ruwiki, the Russian fork of Wikipedia, rewrites articles, with a focus on Ukraine and the occupied territories. The newsletter summarises recent academic research about Wikipedia and other Wikimedia projects.',
    logo: 'wikimedia',
    image: { src: rwforkMap, alt: 'Map of altered Ruwiki articles' },
  },
  {
    url: 'https://gijn.org/stories/europes-deadly-heatwave-middle-east-ceasefires/',
    date: 'July 2025',
    title: "Europe's Deadly Heatwave, Trump's Massive Budget Bill, and Middle East Ceasefires That Don't Last",
    text: "GIJN's round-up of investigative journalism by Hanna Duggal. It features the Texty.org.ua report on Ruwiki, based on a study by Oleksandr Kosovan (Ukrainian Catholic University) and a co-author from Pompeu Fabra University. The same issue covers Europe's deadly heatwave, the US budget bill and fragile ceasefires in the Middle East.",
    logo: { remote: 'https://gijn.org/wp-content/themes/gijn/media/logo-white.svg', alt: 'GIJN' },
    image: { src: 'https://gijn.org/wp-content/uploads/2025/07/European-heat-wave-compounded-by-climate-change-Sky-News-771x578.png', alt: '' },
  },
  {
    url: 'https://zbruc.eu/node/121707',
    date: 'June 2025',
    title: 'National language model: does Ukraine need it?',
    text: 'More and more countries are building their own large language models. From Silicon Valley to Latin America, from France to Estonia, AI is becoming a strategic question, not only a technological one. But what do we actually mean by a national LLM? The article was prepared by Andrii Hrynykha.',
    logo: { src: zbrucLogo, alt: 'Zbruč', height: 40 },
    image: { src: llmsPanel, alt: 'Panel discussion at the Ukrainian Catholic University', position: '50% 58%' },
  },
];

export const videos = [
  { title: 'Вебінар: як кремлівська пропаганда намагається клонувати Вікіпедію', lang: 'uk', url: 'https://www.youtube.com/watch?v=XdkvOcduumU', cover: videoWebinar },
  { title: 'Russians are deleting war from online encyclopedia. Textual Research', lang: 'en', url: 'https://www.youtube.com/watch?v=7gC6HuRV0LI', cover: videoTexty },
];
