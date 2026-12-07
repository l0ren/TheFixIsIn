import { getCollection } from 'astro:content';
import { url, isKnown } from '../site';

export type SearchItem = {
  kind: 'repair' | 'link';
  id: string;
  title: string;
  href: string;
  make: string;
  model: string;
  type: string;
  category: string;
  issue: string;
  fix: string;
  tags: string[];
  outcome?: string;
  format?: string;
  source?: string;
  date?: string;
  // model/make with punctuation removed so "E-3612A", "e3612a" and "E3612 A" all match
  compact: string;
};

const compact = (...s: (string | undefined)[]) =>
  s.filter(Boolean).join(' ').toLowerCase().replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ');

export async function getRepairs() {
  const repairs = await getCollection('repairs');
  return repairs.sort(
    (a, b) => (b.data.updated ?? b.data.date ?? new Date(0)).getTime() - (a.data.updated ?? a.data.date ?? new Date(0)).getTime(),
  );
}

export async function getLinks() {
  const links = await getCollection('links');
  return links.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export function deviceLine(d: { make?: string; model?: string; type: string }) {
  const name = [d.make, d.model].filter(isKnown).join(' ');
  return name ? `${name} · ${d.type}` : d.type;
}

export async function getSearchItems(): Promise<SearchItem[]> {
  const [repairs, links] = await Promise.all([getRepairs(), getLinks()]);
  const r: SearchItem[] = repairs.map((e) => {
    const d = e.data;
    return {
      kind: 'repair',
      id: e.id,
      title: d.title,
      href: url(`repairs/${e.id}/`),
      make: isKnown(d.device.make) ? d.device.make : '',
      model: isKnown(d.device.model) ? d.device.model : '',
      type: d.device.type,
      category: d.device.category,
      issue: d.symptom,
      fix: d.fix,
      tags: d.tags,
      outcome: d.outcome,
      date: (d.updated ?? d.date)?.toISOString().slice(0, 10),
      compact: compact(isKnown(d.device.make) ? d.device.make : '', isKnown(d.device.model) ? d.device.model : '', d.title),
    };
  });
  const l: SearchItem[] = links.map((e) => {
    const d = e.data;
    return {
      kind: 'link',
      id: e.id,
      title: d.title,
      href: d.url,
      make: isKnown(d.device.make) ? d.device.make : '',
      model: isKnown(d.device.model) ? d.device.model : '',
      type: d.device.type,
      category: d.device.category,
      issue: d.issue,
      fix: d.fix,
      tags: d.tags,
      format: d.format,
      source: d.source,
      date: d.added?.toISOString().slice(0, 10),
      compact: compact(isKnown(d.device.make) ? d.device.make : '', isKnown(d.device.model) ? d.device.model : '', d.title),
    };
  });
  return [...r, ...l];
}
