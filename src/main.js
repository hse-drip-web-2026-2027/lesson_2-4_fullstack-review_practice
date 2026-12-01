const initialBookings = [
  { id: 'b1', name: 'Анна', seats: 1, status: 'confirmed', source: 'web' },
  { id: 'b2', name: 'Иван', seats: 1, status: 'new', source: 'web' },
];

const listElement = document.querySelector('#list');
const messageElement = document.querySelector('#message');
const refreshElement = document.querySelector('#refresh');
if (!listElement || !messageElement || !refreshElement) throw new Error('Проверьте id в index.html');
const list = listElement;
const message = messageElement;
const refresh = refreshElement;

function render(bookings) {
  list.replaceChildren();
  for (const booking of bookings) {
    const card = document.createElement('article');
    card.className = 'card';
    const title = document.createElement('h2');
    title.textContent = booking.name;
    const detail = document.createElement('p');
    detail.textContent = `${booking.seats} участн. Статус: ${booking.status}`;
    card.append(title, detail);
    list.append(card);
  }
}

function loadBookings() {
  render(initialBookings);
  message.textContent = 'Источник: массив в main.js';
}

refresh.addEventListener('click', loadBookings);
loadBookings();
