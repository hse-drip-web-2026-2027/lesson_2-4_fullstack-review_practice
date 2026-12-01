import type { Booking } from '../models/booking.js';

export class BookingCard extends HTMLElement {
  private heading = document.createElement('h2');
  private detail = document.createElement('p');
  private button = document.createElement('button');
  private bookingId = '';

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      :host { display:block; padding:20px; background:white; border:1px solid #cad4db; border-radius:8px; }
      h2 { margin:0 0 10px; font: bold 22px Arial, sans-serif; }
      p { margin:0 0 14px; }
      button { font:inherit; border:1px solid #185b76; color:#185b76; background:white; border-radius:6px; padding:8px 12px; cursor:pointer; }
      button:focus-visible { outline:3px solid #d39220; outline-offset:3px; }
    `;
    this.button.type = 'button';
    this.button.textContent = 'Обновить данные';
    root.append(style, this.heading, this.detail, this.button);
  }

  // STEP 4A: данные

  private handleRefresh = () => {
    // STEP 4B: событие
  };

  // STEP 4C: подключение и отключение
}

// STEP 4D: регистрация
