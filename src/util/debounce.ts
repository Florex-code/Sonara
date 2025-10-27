// src/util/debounce.ts
export function debounce<T extends (...args: any[]) => void>(fn: T, delay = 300) {
  let t: number | undefined;
  return (...args: Parameters<T>) => {
    if (t) clearTimeout(t);
    // @ts-ignore - Node/DOM timer typing differences
    t = setTimeout(() => fn(...args), delay);
  };
}
