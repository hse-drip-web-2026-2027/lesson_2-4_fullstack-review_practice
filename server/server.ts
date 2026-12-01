import { createServer, type ServerResponse } from 'node:http';
import { readBookings } from './storage.ts';

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

const server = createServer(async (req, res) => {
  const path = new URL(req.url ?? '/', 'http://localhost').pathname;
  try {
    // STEP 5: маршрут GET
    sendJson(res, 404, { error: 'Маршрут не найден' });
  } catch {
    sendJson(res, 500, { error: 'Не удалось прочитать заявки' });
  }
});

server.listen(3004, '127.0.0.1', () => console.log('API: http://127.0.0.1:3004/api/bookings'));
