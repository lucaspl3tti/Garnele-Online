import { Formatting } from '@helper/formatting.helper';

export default function (
  string: string,
  numberOfCharacters: number,
  useWordBoundary = true,
): string {
  return Formatting.truncateString(string, numberOfCharacters, useWordBoundary);
}
