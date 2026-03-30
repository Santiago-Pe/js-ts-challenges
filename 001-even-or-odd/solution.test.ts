import { evenOrOdd } from './solution';

describe('evenOrOdd', () => {
  describe('como función', () => {
    it('retorna Even para números pares', () => {
      expect(evenOrOdd(0)).toBe('Even');
      expect(evenOrOdd(2)).toBe('Even');
      expect(evenOrOdd(100)).toBe('Even');
    });

    it('retorna Odd para números impares', () => {
      expect(evenOrOdd(1)).toBe('Odd');
      expect(evenOrOdd(7)).toBe('Odd');
      expect(evenOrOdd(99)).toBe('Odd');
    });

    it('maneja negativos correctamente', () => {
      expect(evenOrOdd(-2)).toBe('Even');
      expect(evenOrOdd(-3)).toBe('Odd');
    });
  });

  describe('como índice', () => {
    it('retorna Even para índices pares', () => {
      expect(evenOrOdd[0]).toBe('Even');
      expect(evenOrOdd[2]).toBe('Even');
    });

    it('retorna Odd para índices impares', () => {
      expect(evenOrOdd[1]).toBe('Odd');
      expect(evenOrOdd[7]).toBe('Odd');
    });
  });
});
