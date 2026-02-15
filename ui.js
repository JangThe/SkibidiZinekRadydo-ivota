

export function showToast(text) {
  const container = document.getElementById('toast-container');

  const toast = document.createElement('div');
  toast.className = 'toast';

  toast.innerHTML = `
    <span>${text}</span>
    <button class="toast-close" title="Zavřít">✕</button>
  `;

 
  toast.querySelector('.toast-close').addEventListener('click', () => closeToast(toast));

  container.appendChild(toast);

  
  const delay = 3000 + Math.random() * 4000;
  setTimeout(() => closeToast(toast), delay);
}

export function closeToast(toast) {
  if (toast.classList.contains('closing')) return;
  toast.classList.add('closing');
  setTimeout(() => toast.remove(), 300);
}