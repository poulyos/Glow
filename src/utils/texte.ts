/** Énumère des mots à la française : « a, b et c ». */
export function enumerer(mots: string[]): string {
  if (mots.length < 2) return mots.join('');
  return `${mots.slice(0, -1).join(', ')} et ${mots.at(-1)}`;
}
