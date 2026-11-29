import { expect, test } from '@playwright/test';
function luminance(hex: string) {
  const c = hex.match(/[a-f\d]{2}/gi)!.map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
}
function contrast(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + .05) / (values[1] + .05);
}
test('navy rhythm AA palette contrast', () => {
  const pairs = [['#ffffff', '#285b65'], ['#b8dfe5', '#10151f'], ['#b8c4d4', '#10151f'], ['#a9b3c4', '#10151f'], ['#8d9095', '#10151f'], ['#f8fafc', '#10151f'], ...['#f8fafc', '#edf2f6', '#eef3f6', '#ffffff'].map(s => ['#285b65', s])];
  for (const [fg, bg] of pairs) expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
});

test('redesign text and action colors meet AA contrast', () => {
  const pairs = [
    ['#ffffff', '#101b29'],
    ['#a4e7df', '#101b29'],
    ['#101b29', '#a4e7df'],
    ['#c3d3db', '#101b29'],
    ['#a4e7df', '#182a38'],
    ['#c3d3db', '#182a38'],
    ['#102727', '#a4e7df'],
    ['#102727', '#8ddbd2'],
    ['#465665', '#f5f8f7'],
    ['#285b65', '#e6f3ef'],
  ];
  for (const [fg, bg] of pairs) expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
});
