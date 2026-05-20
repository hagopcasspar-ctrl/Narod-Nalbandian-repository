document.querySelectorAll('button').forEach(btn => {
  if (btn.textContent.includes('Add')) {
    btn.addEventListener('click', () => alert('Added to demo order!'));
  }
});
