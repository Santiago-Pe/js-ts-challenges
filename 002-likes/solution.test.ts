import { likes, likesSwitch } from './solution';

const cases: [string[], string][] = [
  [[], 'no one likes this'],
  [['Peter'], 'Peter likes this'],
  [['Jacob', 'Alex'], 'Jacob and Alex like this'],
  [['Max', 'John', 'Mark'], 'Max, John and Mark like this'],
  [['Alex', 'Jacob', 'Mark', 'Max'], 'Alex, Jacob and 2 others like this'],
  [['Alex', 'Jacob', 'Mark', 'Max', 'John'], 'Alex, Jacob and 3 others like this'],
];

describe.each([
  ['likes (dispatch table)', likes],
  ['likesSwitch (switch)', likesSwitch],
])('%s', (_, fn) => {
  it.each(cases)('likes(%j) → %s', (input, expected) => {
    expect(fn(input)).toBe(expected);
  });

  it('no muta el array original', () => {
    const names = ['Alex', 'Jacob', 'Mark', 'Max'];
    fn(names);
    expect(names).toHaveLength(4);
  });
});
