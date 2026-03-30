type EvenOrOdd = {
  (n: number): string;
  [index: number]: string;
};

const fn = function(_n: number): string { return ''; };

const evenOrOdd = new Proxy(fn as unknown as EvenOrOdd, {
  apply(_: EvenOrOdd, __: unknown, [n]: [number]): string {
    return Math.abs(n) % 2 === 0 ? 'Even' : 'Odd';
  },
  get(_: EvenOrOdd, prop: string | symbol): string {
    return Math.abs(Number(prop)) % 2 === 0 ? 'Even' : 'Odd';
  }
});

export { evenOrOdd };
