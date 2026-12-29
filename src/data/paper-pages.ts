import type { ImageMetadata } from 'astro';
import geoddMap from '../assets/papers/geodd-map.jpg';
import geoddCertificate from '../assets/papers/geodd-kaggle-certificate.png';
import waiterFpvSequences from '../assets/papers/waiterfpv-sequences.png';
import hiddenPersuasionSketch from '../assets/papers/hiddenpersuasion-sketch.png';
import salesRidgeline from '../assets/papers/salesforecasting-ridgeline.png';
import rwforkMap from '../assets/papers/rwfork-map.jpg';
import rwforkHeatmaps from '../assets/papers/rwfork-heatmaps.jpg';

export type PaperLinkIcon = 'paper' | 'arxiv' | 'code' | 'dataset' | 'poster' | 'slides';

export interface PaperPage {
  description: string;
  status: string;
  proceedings: string;
  keywords: string[];
  links: { label: string; url: string; icon: PaperLinkIcon }[];
  /** On the home page card the image is shown whole; `crop` (object-position) fills the card with a part of it instead */
  hero: { src: ImageMetadata; alt: string; caption: string; crop?: string };
  findings: { value: string; text: string }[];
  method: { title: string; text: string }[];
  figure?: { src: ImageMetadata; alt: string; caption: string };
  coverage: { title: string; note: string; link: { label: string; url: string } }[];
  /** Citation under "How to cite" (HTML) */
  citation: string;
}

/** Additions to a paper page made from papers.bib (abstract, links, BibTeX), keyed the same way. */
export const paperExtras: Record<string, { hero?: PaperPage['hero']; links: { label: string; url: string }[]; section?: { title: string; text: string; image: { src: ImageMetadata; alt: string } } }> = {
  waiterfpv: {
    hero: {
      src: waiterFpvSequences,
      alt: 'Grid of video frames t1 to t5 in three rows, thermal, small object and daylight, with a drone standing on a road marked by a green box and enlarged in the corner',
      caption: 'Representative Z-FPV-v1 sequences. Thermal low-light, small-object waiter-FPV, and daylight conditions are shown from top to bottom. Frames t₁–t₅ are sampled at one-second intervals. Best viewed zoomed in.',
      crop: '10.2% 50%',
    },
    links: [{ label: 'Dataset', url: 'https://huggingface.co/datasets/ucu-autonomous-ugv/Z-FPV-v1' }],
  },
  hiddenpersuasion: {
    hero: {
      src: hiddenPersuasionSketch,
      alt: 'A Ukrainian Telegram message goes to two tasks: classification, with the labels loaded language, euphoria and cliche, and span detection, with the manipulative phrases highlighted',
      caption: 'Sketch of manipulation techniques classification and span detection problems',
    },
    links: [
      { label: 'Code', url: 'https://github.com/akhynkokateryna/manipulative-narrative-detection' },
      { label: 'Shared Task', url: 'https://github.com/unlp-workshop/unlp-2025-shared-task' },
    ],
  },
  salesforecasting: {
    hero: {
      src: salesRidgeline,
      alt: 'Ridgeline plot of MAPE distributions on the M5 dataset for 19 forecasting models, from AutoRegressive at the top to ARCH(1) at the bottom',
      caption: 'Ridgeline plot for MAPE (M5 dataset)',
    },
    links: [
      { label: 'Full Text', url: 'https://github.com/OleksandrKosovan/complex-sales-forecasting/blob/main/files/preprint-complex-sales-forecasting.pdf' },
      { label: 'Code', url: 'https://github.com/OleksandrKosovan/complex-sales-forecasting' },
    ],
  },
  geodd: {
    hero: { src: geoddMap, alt: 'Dark world map with points of interest, densest in Europe, the United States, Turkey, Japan and Southeast Asia', caption: 'Distribution of points across the globe' },
    links: [
      { label: 'Full Text', url: '/pdf/GeoDD.pdf' },
      { label: 'Kaggle Competition', url: 'https://www.kaggle.com/competitions/foursquare-location-matching' },
    ],
    section: {
      title: 'Kaggle',
      text: 'The paper uses data from the Kaggle competition Foursquare - Location Matching. The solution placed 37th of 1079 teams (top 4%) and won a silver medal, awarded on July 8, 2022.',
      image: { src: geoddCertificate, alt: 'Kaggle certificate of achievement: Oleksandr Kosovan, 37th of 1079 teams, silver medalist, Foursquare - Location Matching, July 8, 2022' },
    },
  },
};

/** Content of the full paper pages, keyed by the entry key in papers.bib. */
export const paperPages: Record<string, PaperPage> = {
  rwfork: {
    description: 'A comparison of 1.9 million articles in Russian Wikipedia and its fork Ruwiki: what was changed, which topics, and how much. ICWSM 2025.',
    status: 'ICWSM 2025 · Peer-reviewed',
    proceedings: 'Proceedings of the International AAAI Conference on Web and Social Media, vol. 19 (2025), pp. 1924–1936',
    keywords: ['Ruwiki', 'Russian Wikipedia', 'Wikipedia fork', 'knowledge manipulation', 'propaganda', 'information manipulation'],
    links: [
      { label: 'Paper', url: 'https://doi.org/10.1609/icwsm.v19i1.35910', icon: 'paper' },
      { label: 'arXiv', url: 'https://arxiv.org/abs/2504.10663', icon: 'arxiv' },
      { label: 'Code', url: 'https://github.com/trokhymovych/RWFork', icon: 'code' },
      { label: 'Dataset', url: 'https://doi.org/10.5281/zenodo.15073728', icon: 'dataset' },
      { label: 'Kaggle Dataset', url: 'https://www.kaggle.com/datasets/kosovanolexandr/rwfork-russian-wikipedia-fork-edits-dataset/data', icon: 'dataset' },
      { label: 'Poster', url: 'https://www.trokhymovych.com/assets/pdf/papers_posters/RWFork.pdf', icon: 'poster' },
      { label: 'Slides', url: 'https://www.trokhymovych.com/assets/pdf/papers_slides/RWFork.pdf', icon: 'slides' },
    ],
    hero: {
      src: rwforkMap,
      alt: 'Map of geotagged articles changed in the Russian Wikipedia fork, concentrated in occupied regions of Ukraine',
      caption: 'Locations of geotagged articles that the fork changed. Most cluster in the occupied territories of Ukraine.',
    },
    findings: [
      { value: '1.9M+', text: 'articles compared between Russian Wikipedia and the fork' },
      { value: '14.2%', text: 'of all page views go to the 1.75% of articles the fork changed' },
      { value: '~44%', text: 'of changes concern territory, international sanctions and wording about the 2022 invasion' },
      { value: '8', text: 'categories cover most content changes' },
    ],
    method: [
      { title: 'Relevance of changed articles', text: 'How popular the edited pages are, and how often their edits are reverted.' },
      { title: 'Who, when and where', text: 'Editor activity patterns, named entities, categories and locations of the changes.' },
      { title: 'Taxonomy of manipulation', text: 'Iterative clustering of text changes into topic categories and their share of content.' },
    ],
    figure: {
      src: rwforkHeatmaps,
      alt: 'Heatmaps of edits by hour and weekday: fork editors work office hours, Russian Wikipedia editors edit around the clock',
      caption: 'Edits by hour and weekday (UTC). Fork editors work office hours with little weekend activity, unlike Russian Wikipedia.',
    },
    coverage: [
      {
        title: 'Center for Urban History of East Central Europe, Lviv',
        note: 'September 19, 2025',
        link: { label: 'Event details', url: 'https://www.lvivcenter.org/en/conferences/ww2-and-the-holocaust-in-the-current-ukrainian-discourse-2/' },
      },
      {
        title: 'Wikimedia Research Newsletter, July 2025',
        note: '“Knowledge manipulation on Ruwiki, the Russian Wikipedia fork”',
        link: { label: 'Read review', url: 'https://meta.wikimedia.org/wiki/Research:Newsletter/2025/July#Knowledge_manipulation_on_Ruwiki,_the_Russian_Wikipedia_fork' },
      },
    ],
    citation:
      'Trokhymovych, M., Kosovan, O., Forrester, N., Aragón, P., Saez-Trumper, D., &amp; Baeza-Yates, R. (2025). Characterizing Knowledge Manipulation in a Russian Wikipedia Fork. <em>Proceedings of the International AAAI Conference on Web and Social Media</em>, 19(1), 1924–1936. https://doi.org/10.1609/icwsm.v19i1.35910',
  },
};
