const search = document.querySelector<HTMLInputElement>('#template-search');
const searchBox = document.querySelector<HTMLElement>('[data-search-box]');
const filters = document.querySelector<HTMLElement>('[data-filters]');
const count = document.querySelector<HTMLElement>('[data-count]');
const empty = document.querySelector<HTMLElement>('[data-empty]');
const reset = document.querySelector<HTMLButtonElement>('[data-reset]');
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-template]'));
const demoLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-demo-link]'));

if (search && searchBox && filters && count && empty && reset) {
  const input = search;
  const resultCount = count;
  const emptyState = empty;
  let category = '';

  function render() {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const haystack = card.dataset.search?.toLowerCase() ?? '';
      const matches = (!category || card.dataset.category === category)
        && terms.every((term) => haystack.includes(term));
      card.hidden = !matches;
      if (matches) visible++;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }
    resultCount.textContent = `${visible} ${visible === 1 ? 'template' : 'templates'}`;
    emptyState.hidden = visible !== 0;

    const query = new URLSearchParams();
    if (input.value.trim()) query.set('q', input.value.trim());
    if (category) query.set('category', category);
    const suffix = query.size ? `?${query}` : '';
    for (const link of demoLinks) {
      link.href = `${link.pathname}${suffix}`;
    }
  }

  function restore() {
    const params = new URL(location.href).searchParams;
    input.value = params.get('q') ?? '';
    const requested = params.get('category');
    category = buttons.find((button) => button.dataset.filter === requested)?.dataset.filter ?? '';
    render();
  }

  function update() {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    if (category) url.searchParams.set('category', category);
    else url.searchParams.delete('category');
    history.replaceState(history.state, '', url);
    render();
  }

  input.addEventListener('input', update);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      category = button.dataset.filter ?? '';
      update();
    });
  }
  reset.addEventListener('click', () => {
    input.value = '';
    category = '';
    update();
    input.focus();
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
  restore();
  searchBox.hidden = false;
  filters.hidden = false;
}
