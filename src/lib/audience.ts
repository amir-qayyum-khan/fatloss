import type { CollectionEntry } from 'astro:content';
import type { FitGroup } from '../components/FitGroups.astro';

type Who = 'women' | 'men' | 'kids';

export function audienceGroups(methods: CollectionEntry<'methods'>[], who: Who): FitGroup[] {
  const rows = [...methods]
    .sort((a, b) => a.data.name.localeCompare(b.data.name))
    .map((m) => {
      const a = m.data.audience[who];
      const age = 'minAge' in a && a.minAge !== undefined ? ` Age ${a.minAge}+.` : '';
      return { method: m.data, slug: m.id, fit: a.fit, text: a.note + age, clinical: m.data.category === 'medication' || m.data.category === 'surgery' };
    });
  const of = (fit: string, clinical?: boolean) => rows.filter((r) => r.fit === fit && (clinical === undefined || r.clinical === clinical));
  if (who === 'kids') {
    // Medicine and surgery only ever appear in the specialist-led group, never as best.
    return [
      { title: 'Best fit: family-based habits', fit: 'best', items: of('best', false) },
      { title: 'Careful: specialist-led, age 12+/13+', fit: 'careful', items: of('careful', true).concat(of('best', true)) },
      { title: 'Careful: other options', fit: 'careful', items: of('careful', false) },
      { title: 'Avoid', fit: 'avoid', items: of('avoid') },
    ];
  }
  return [
    { title: 'Best fit', fit: 'best', items: of('best') },
    { title: 'Careful', fit: 'careful', items: of('careful') },
    { title: 'Avoid', fit: 'avoid', items: of('avoid') },
  ];
}
