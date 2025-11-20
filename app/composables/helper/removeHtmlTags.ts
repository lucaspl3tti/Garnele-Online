import { decode } from 'html-entities';

export default function (string: string): string {
  let decodedString = string.replace(/(<([^>]+)>)/gi, '');
  decodedString = decodedString.replace(/\s+$/, '');
  return decode(decodedString);
}
