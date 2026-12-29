/** A project's own colors, taken from the real product. Neighbors in the order never share one. */
export interface Colors {
  /** Under the opening. */
  top: string;
  topInk: string;
  /** Under every other dark section, and the end of the page. */
  dark: string;
  /** Under the light sections. */
  light: string;
  /** The button on the dark ground, and the words on it. */
  mark: string;
  onMark: string;
  /** A second bright ground for a screen. The opening's color, unless the product has another. */
  color?: string;
  colorInk?: string;
  /** The screen that stands for it at the end of another project's page. */
  tile?: string;
}

export const colors: Record<string, Colors> = {
  'marianas-open': { top: '#d9ab45', topInk: '#0b0b0c', dark: '#0b0b0c', light: '#f5f4f0', mark: '#d9ab45', onMark: '#0b0b0c', tile: 'p/mo-dates' },
  'aire-services': { top: '#38c3e8', topInk: '#08131f', dark: '#0a1524', light: '#f1f6f9', mark: '#38c3e8', onMark: '#08131f' },
  'cornerstone-payroll': { top: '#0f2548', topInk: '#fff', dark: '#0f2548', light: '#f9f7f1', mark: '#f7a823', onMark: '#0f2548' },
  'hafaloha-orders': { top: '#d2a13a', topInk: '#17130d', dark: '#17130d', light: '#fbf7ee', mark: '#d2a13a', onMark: '#17130d', tile: 'p/hafaloha-tile' },
  hafagolf: { top: '#0b3b2e', topInk: '#fff', dark: '#0b3b2e', light: '#faf8f3', mark: '#d8b267', onMark: '#0b3b2e', color: '#d8b267', colorInk: '#0a2a21' },
  'giaa-golf-tournament': { top: '#1f3c8f', topInk: '#fff', dark: '#111f4d', light: '#f3f6fb', mark: '#fff', onMark: '#111f4d', tile: 'p/giaa-tile' },
  hafapass: { top: '#0b5e49', topInk: '#fff', dark: '#07261f', light: '#f2f8f5', mark: '#5ad1b0', onMark: '#07261f' },
  'code-school-of-guam': { top: '#9f1d2b', topInk: '#fff', dark: '#151a21', light: '#faf3e6', mark: '#f3e3c4', onMark: '#151a21' },
  hafagpt: { top: '#f4cf63', topInk: '#2c1410', dark: '#35130f', light: '#fdf8f0', mark: '#f4cf63', onMark: '#2c1410' },
  'hafa-recipes': { top: '#17614f', topInk: '#fff', dark: '#0d3029', light: '#fbf4e7', mark: '#f7e7cb', onMark: '#0d3029' },
  tracebuddy: { top: '#ff7f61', topInk: '#1a1f36', dark: '#1c2340', light: '#fff8ee', mark: '#ff7f61', onMark: '#1a1f36' },
  'hafa-code': { top: '#f1e2c8', topInk: '#1a1510', dark: '#17130f', light: '#fbf6ec', mark: '#f2b13c', onMark: '#17130f', color: '#f2b13c', colorInk: '#17130f' },
};
