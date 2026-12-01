// Файл читается заново при каждом GET. На занятии эту функцию не меняем.
import { readFile } from 'node:fs/promises';
const file = new URL('../data/bookings.json', import.meta.url);
export async function readBookings(): Promise<unknown> {
  return JSON.parse(await readFile(file, 'utf8'));
}
