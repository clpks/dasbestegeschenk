// Kräftige Zweifarb-Verläufe, zyklisch pro Kategorie-Index vergeben – damit
// jede Kategorie eine eigene, aber stabile Farbe über die ganze Seite hinweg
// trägt (Story-Kreis, Karten-Hintergrund, Kategorie-Punkt).
const GRADIENTS = [
  { bg: 'from-orange-500 to-rose-600', dot: 'bg-rose-600' },
  { bg: 'from-indigo-400 to-violet-600', dot: 'bg-violet-600' },
  { bg: 'from-emerald-400 to-green-600', dot: 'bg-green-600' },
  { bg: 'from-amber-400 to-orange-500', dot: 'bg-amber-500' },
  { bg: 'from-fuchsia-500 to-pink-600', dot: 'bg-pink-600' },
  { bg: 'from-cyan-400 to-blue-600', dot: 'bg-blue-600' },
];

export function gradientFor(index: number) {
  return GRADIENTS[index % GRADIENTS.length];
}
