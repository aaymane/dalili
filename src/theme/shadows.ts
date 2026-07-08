/**
 * Drop-shadow effect styles as bound in the DALILI Figma file
 * (fileKey CwOsCpBUPJczuQsJZFeQmB), page "Prototypage premier version II".
 * Keys mirror the Figma effect style names. Each token is an ordered list of
 * shadow layers (Figma effect styles may stack more than one DROP_SHADOW),
 * shaped to match React Native's `boxShadow` style value exactly — spread
 * a token straight into `style={{ boxShadow: shadows.x }}` with no conversion.
 */
export interface ShadowLayer {
  color: string;
  offsetX: number;
  offsetY: number;
  blurRadius: number;
  spreadDistance: number;
}

export const shadows = {
  shadowBoutonBleu: [
    { color: '#014DF8', offsetX: 0, offsetY: 0, blurRadius: 12.2, spreadDistance: 0 },
  ],
  shadowBoutonVert: [
    { color: '#22C55E', offsetX: 0, offsetY: 0, blurRadius: 12.2, spreadDistance: 0 },
    { color: '#00000040', offsetX: 0, offsetY: 4, blurRadius: 4, spreadDistance: 0 },
  ],
  shadowBoutonMove: [
    { color: '#8A38F5', offsetX: 0, offsetY: 0, blurRadius: 12.2, spreadDistance: 0 },
    { color: '#00000040', offsetX: 0, offsetY: 4, blurRadius: 4, spreadDistance: 0 },
  ],
  showBoutonOrange: [
    { color: '#FB923C', offsetX: 0, offsetY: 0, blurRadius: 12.2, spreadDistance: 0 },
  ],
  creneauBleu: [
    { color: '#2563EB', offsetX: 0, offsetY: 0, blurRadius: 12.2, spreadDistance: 0 },
  ],
  effectMenu: [
    { color: '#014DF885', offsetX: 0, offsetY: 25, blurRadius: 50, spreadDistance: -12 },
  ],
  nom: [
    { color: '#00000008', offsetX: 0, offsetY: 2, blurRadius: 4, spreadDistance: -1 },
    { color: '#0000000D', offsetX: 0, offsetY: 4, blurRadius: 6, spreadDistance: -1 },
  ],
  shadow3Shadow: [
    { color: '#0000000A', offsetX: 0, offsetY: 12, blurRadius: 32, spreadDistance: 0 },
  ],
} as const satisfies Record<string, readonly ShadowLayer[]>;

export type ShadowToken = keyof typeof shadows;

export default shadows;
