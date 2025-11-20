import { Formatting } from '@helper/formatting.helper';

export default function (
  date: string|Date,
  options: Intl.DateTimeFormatOptions = {},
): string {
  return Formatting.formatDate(date, options);
}
