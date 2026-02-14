import { Utilities } from '@helper/utilities.helper';

export default function (milliseconds: number): Promise<unknown> {
  return Utilities.delay(milliseconds);
}
