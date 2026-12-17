document.addEventListener('click', event => {
  const control = event.target.closest?.('button:enabled, a[href], summary');
  if (!control || !event.isTrusted || control.closest('[inert], [aria-disabled="true"]')) return;
  if (typeof navigator.vibrate === 'function') navigator.vibrate(12);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  control.classList.remove('hundred-press');
  void control.offsetWidth;
  control.classList.add('hundred-press');
}, true);

document.addEventListener('animationend', event => {
  if (event.animationName === 'hundred-press') event.target.classList.remove('hundred-press');
});
