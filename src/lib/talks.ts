import data from '../data/talks.json';

export interface Talk {
  date: string;
  title: string;
  event: string;
  links: { label: string; url: string }[];
  /** `position` sets the crop. With `background` the image is shown whole, on that color. */
  photo?: { file: string; alt: string; position?: string; background?: string };
}
/** Newest first, as in talks.json */
export const talks: Talk[] = data;
