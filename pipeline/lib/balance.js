// Indian political stories fit both `politics` and `india`. When india is below its minimum, move the
// lowest-ranked Indian politics stories beyond the politics minimum into it, instead of dropping them.

const INDIA_PATH = /\/(india|india-news|national|nation|politics-and-nation|states|cities|elections)\//;

// The politics feeds only carry Indian politics; for stories from other feeds the URL section decides.
export const isIndianStory = (cluster) =>
  cluster.items.some((i) => i.cat === 'politics') || INDIA_PATH.test(cluster.used?.link || '');

/** Changes `cat` on the moved stories. `ranked` is every valid story, best first. Returns the moved ones. */
export function refileIndianPolitics(ranked, cats) {
  const need = cats.india[0] - ranked.filter((s) => s.cat === 'india').length;
  if (need <= 0) return [];
  const moved = ranked.filter((s) => s.cat === 'politics').slice(cats.politics[0])
    .filter((s) => isIndianStory(s.cluster)).slice(-need);
  for (const s of moved) s.cat = 'india';
  return moved;
}
