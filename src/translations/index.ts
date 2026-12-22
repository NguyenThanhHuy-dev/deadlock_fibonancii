import type { Lang } from '../i18n';
import vi from './vi.json';

const dictionary: Record<string, string> = vi;

/** Vietnamese for a game text. Keyed by the exact English string, so a patch that changes it falls back to English. */
export const translate = (lang: Lang, text: string) => (lang === 'vi' && dictionary[text]) || text;
