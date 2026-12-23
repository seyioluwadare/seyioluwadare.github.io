const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#main-nav');

document.getElementById('copyright-year').textContent = new Date().getFullYear();

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
nav.closest('header').classList.add('interactive');

const zoom = document.querySelector('dialog .zoom');
if (zoom) {
  const viewport = document.getElementById('figure-view');
  function setActualSize(enabled) {
    viewport.classList.toggle('actual-size', enabled);
    zoom.textContent = enabled ? 'Fit to window' : 'Actual size';
    viewport.scrollTo(0, 0);
  }
  zoom.addEventListener('click', () => setActualSize(!viewport.classList.contains('actual-size')));
  zoom.closest('dialog').addEventListener('close', () => setActualSize(false));
}

const list = document.querySelector('#publications-container');
if (list) loadPublications().catch(error => console.error('Publication data unavailable', error));

async function loadPublications() {
  const response = await fetch('publications.json');
  if (!response.ok) throw new Error(response.statusText);
  const {publications} = await response.json();
  const filters = document.querySelector('.filters');
  const buttons = [...filters.querySelectorAll('button')];
  const dialog = document.querySelector('dialog');
  const figure = dialog.querySelector('img');
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const categories = {
    journal: 'Journal article',
    technical: 'Technical article',
    conference: 'Conference paper',
    forthcoming: 'Recent & forthcoming'
  };

  const placeholder = document.querySelector('#figure-placeholder');
  function unavailableFigure() {
    return placeholder.content.cloneNode(true);
  }

  function renderPaper(paper) {
    const article = document.createElement('article');
    const info = document.createElement('div');
    const label = document.createElement('small');
    const title = document.createElement('h3');
    const authors = document.createElement('p');
    const venue = document.createElement('p');
    label.textContent = paper.year + ' · ' + categories[paper.type];
    if (paper.url) {
      const link = document.createElement('a');
      link.href = paper.url;
      link.textContent = paper.title;
      const external = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      const arrow = document.createElementNS(external.namespaceURI, 'use');
      arrow.setAttribute('href', 'images/icons.svg#arrow');
      external.setAttribute('class', 'icon');
      external.setAttribute('aria-hidden', 'true');
      external.append(arrow);
      link.append(external);
      title.append(link);
    } else {
      title.textContent = paper.title;
    }
    const [before, after] = paper.authors.split('Seyi Oluwadare');
    authors.append(before);
    if (after !== undefined) {
      const name = document.createElement('strong');
      name.textContent = 'Seyi Oluwadare';
      authors.append(name, after);
    }
    venue.className = 'venue';
    venue.textContent = paper.venue;
    info.append(label, title, authors, venue);
    if (paper.thumbnail && paper.figureCredit) {
      const credit = document.createElement('p');
      credit.className = 'figure-credit';
      credit.textContent = paper.figureCredit;
      info.append(credit);
    }
    if (paper.thumbnail) {
      const button = document.createElement('button');
      const image = document.createElement('img');
      button.className = 'thumbnail';
      image.addEventListener('error', () => {
        button.replaceWith(unavailableFigure());
        info.querySelector('.figure-credit')?.remove();
      }, {once: true});
      if (paper.hideEmbeddedCaption) image.classList.add('plot-only');
      image.src = paper.thumbnail;
      image.alt = paper.figureAlt || 'Figure from ' + paper.title;
      button.setAttribute('aria-label', 'Enlarge figure for ' + paper.title);
      button.append(image);
      button.addEventListener('click', () => {
        figure.className = image.className;
        figure.src = image.src;
        figure.alt = image.alt;
        dialog.showModal();
      });
      article.append(button);
    } else {
      article.append(unavailableFigure());
    }
    article.append(info);
    return article;
  }

  function filter(type) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === type));
    }
    const papers = publications.filter(p => type === 'all' || type === p.type);
    list.replaceChildren(...papers.map(renderPaper));
  }

  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      filter(button.dataset.filter);
      history.replaceState(null, '', '#' + button.dataset.filter);
    });
  }
  function readFilter() {
    const type = location.hash.slice(1);
    if (buttons.some(b => b.dataset.filter === type)) {
      filter(type);
      filters.scrollIntoView({block: 'nearest'});
    } else {
      filter('all');
    }
  }
  readFilter();
  window.addEventListener('hashchange', readFilter);
}
