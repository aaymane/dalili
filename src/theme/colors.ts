/**
 * Color values as bound in the DALILI Figma file (fileKey CwOsCpBUPJczuQsJZFeQmB),
 * page "Prototypage premier version II". Keys mirror the Figma style/variable names.
 * Source: Figma variable/style definitions (get_variable_defs), not the static
 * "02 Color" documentation frame, which is not bound to any real style.
 */
export const colors = {
  bleuDalili: '#014df8',
  moveCalendrierSombre: '#9954f2',
  moveCalebdrierClaire: '#e0c8ff',
  creneauMentor: '#2563eb87',
  menuColor: '#ffffff01',
  bordureRegtangleBarreEnGris: '#9ca3af',
  bordureRegtanleBarre: '#2563ebb2',
  dark1Dark: '#202020',
  shadow1Shadow: '#000000',
  line2DotLine: '#DCDCDC',
} as const;

export type ColorToken = keyof typeof colors;

export default colors;
