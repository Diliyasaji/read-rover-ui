export const enforeceCharLimit = (s: string, max: number) => s.slice(0, Math.max(0, max));
