// Set year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Set release date (formatted)
const d = new Date();
const fmt = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
document.getElementById('release-date').textContent = fmt;

// Copy link
const btn = document.getElementById('copy-link');
btn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const orig = btn.textContent;
    btn.textContent = 'Link copied ✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 1800);
  } catch (e) {
    btn.textContent = 'Press ⌘C to copy';
  }
});
