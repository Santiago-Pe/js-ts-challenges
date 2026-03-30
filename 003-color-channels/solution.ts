function getDominantChannel(hex: string): string {
  const [r, g, b] = hex.match(/.{2}/g)!.map(byte => parseInt(byte, 16));
  if (r > g && r > b) return 'Red';
  if (g > r && g > b) return 'Green';
  return 'Blue';
}

function countFrequencies(arr: string[]): Record<string, number> {
  return arr.reduce<Record<string, number>>((acc, val) => {
    acc[val] = (acc[val] ?? 0) + 1;
    return acc;
  }, {});
}

function getMajorMinor(hexCodes: string[]): string {
  const channels = hexCodes.map(getDominantChannel);
  const frequencies = countFrequencies(channels);

  const [major, minor] = Object.entries(frequencies)
    .sort((a, b) => b[1] - a[1])
    .map(([color]) => color);

  return `${major}+${minor}`;
}

export function getColors(colArr: string[][]): string {
  return colArr.map(getMajorMinor).join(',');
}
