// Проверка ответа API во время работы программы. Используем на шаге 6.
import type { Booking } from './models/booking.js';
export function parseBookings(value: unknown): Booking[] {
  if (!Array.isArray(value)) throw new Error('API вернул не список');
  for (const item of value) {
    if (typeof item !== 'object' || item === null ||
        typeof item.id !== 'string' || typeof item.name !== 'string' ||
        !Number.isInteger(item.seats) || item.seats < 1 ||
        !['new', 'confirmed'].includes(item.status) || item.source !== 'web') {
      throw new Error('В ответе API неверная заявка');
    }
  }
  return value;
}
