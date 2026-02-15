

import { fetchAdvice } from './api.js';
import { showToast } from './ui.js';

async function generateNotification() {
  try {
    const text = await fetchAdvice();
    showToast(text);
  } catch (e) {
    showToast('Buď sám sebou. 😊');
  }

  
  const next = 2000 + Math.random() * 3000;
  setTimeout(generateNotification, next);
}


generateNotification();