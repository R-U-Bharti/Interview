// Shared filter + keyboard shortcut for all FE Notes pages
(function () {
  const search = document.getElementById('search');
  if (!search) return;
  const sections = Array.from(document.querySelectorAll('section'));
  const noResult = document.getElementById('noresult');

  function apply() {
    const q = search.value.trim().toLowerCase();
    let anyVisible = false;

    sections.forEach(sec => {
      const headEl = sec.querySelector('.sec-head h2');
      const headText = headEl ? headEl.textContent.toLowerCase() : '';
      const headMatch = !q || headText.includes(q);
      // Match against the whole section's text so code/explanations count too
      const secMatch = headMatch || sec.textContent.toLowerCase().includes(q);
      sec.classList.toggle('hidden', !secMatch);
      if (secMatch) anyVisible = true;
    });

    if (noResult) noResult.style.display = anyVisible ? 'none' : 'block';
  }

  search.addEventListener('input', apply);

  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    }
    if (e.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      apply();
      search.blur();
    }
  });
})();
