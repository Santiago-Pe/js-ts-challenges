import { getColors } from './solution';

describe('getColors', () => {
  it('ejemplo del enunciado', () => {
    const input = [
      ['FFA07A', 'FA8072', '8DC4DE'],
      ['7FFF00', 'ADFF2F', 'FF0000', '00FF7F', '00FF7F'],
      ['ADD8E6', '6B8E23', '9ACD32', '32CD32', '00FF00'],
    ];
    expect(getColors(input)).toBe('Red+Blue,Green+Red,Green+Blue');
  });

  it('subarray con mayoría azul', () => {
    const input = [
      ['FF0000', '8DC4DE', '87CEFA', '4169E1', '0000FF'], // Red x1, Blue x4 → Blue+Red
      ['FF0000', '191970', '00008B'],                      // Red x1, Blue x2 → Blue+Red
      ['CD5C5C', 'F08080', '0000FF'],                      // Red x2, Blue x1 → Red+Blue
    ];
    expect(getColors(input)).toBe('Blue+Red,Blue+Red,Red+Blue');
  });
});
