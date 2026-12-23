// Rounds a drawing coordinate to two decimals, so the server and the browser write the same SVG
export const round2 = (n: number) => Math.round(n * 100) / 100;
