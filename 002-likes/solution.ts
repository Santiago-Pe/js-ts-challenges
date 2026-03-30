// Dispatch table con ?? fallback
export const likes = (a: string[]): string => {
  const templates: Record<number, () => string> = {
    0: () => 'no one likes this',
    1: () => `${a[0]} likes this`,
    2: () => `${a[0]} and ${a[1]} like this`,
    3: () => `${a[0]}, ${a[1]} and ${a[2]} like this`,
  };

  return (templates[a.length] ?? (() => `${a[0]}, ${a[1]} and ${a.length - 2} others like this`))();
};

// Switch — mismo discriminante, más legible, suficiente para este caso
export const likesSwitch = (a: string[]): string => {
  switch (a.length) {
    case 0: return 'no one likes this';
    case 1: return `${a[0]} likes this`;
    case 2: return `${a[0]} and ${a[1]} like this`;
    case 3: return `${a[0]}, ${a[1]} and ${a[2]} like this`;
    default: return `${a[0]}, ${a[1]} and ${a.length - 2} others like this`;
  }
};
