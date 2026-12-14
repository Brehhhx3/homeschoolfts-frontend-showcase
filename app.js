const button = document.querySelector('[data-demo-action]');
const status = document.querySelector('[data-status]');

button.addEventListener('click', () => {
  status.textContent = 'Demo complete. In production, this space can confirm the next step without interrupting the parent.';
  button.disabled = true;
  button.textContent = 'Demo shown';
});
