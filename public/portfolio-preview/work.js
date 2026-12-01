const filters = [...document.querySelectorAll('[data-filter]')];
const sheets = [...document.querySelectorAll('.case-sheet')];
const status = document.querySelector('#filter-status');

function showFilter(value) {
  let visible = 0;
  for (const sheet of sheets) {
    const show = value === 'all' || sheet.dataset.categories.split(' ').includes(value);
    sheet.hidden = !show;
    if (show) visible += 1;
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === value));
  }
  status.textContent = 'Showing ' + visible + (visible === 1 ? ' piece' : ' pieces') + ' of work.';
}

for (const button of filters) {
  button.addEventListener('click', () => showFilter(button.dataset.filter));
}

window.addEventListener('hashchange', () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && target.classList.contains('case-sheet')) showFilter('all');
});
