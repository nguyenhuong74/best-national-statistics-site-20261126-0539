// main.js — router and page wiring for the Caldoria statistics site.
// Hash routes: #/ overview, #/population, #/economy, #/labour, #/health,
// #/education, #/environment, #/prices. The reference year lives in the
// header select; changing it re-renders the current page.

import { initTables } from './tables.js';
import {
  viewOverview, viewPopulation, viewEconomy, viewLabour,
  viewHealth, viewEducation, viewEnvironment, viewPrices,
} from './views.js';

const ROUTES = {
  '': viewOverview,
  'population': viewPopulation,
  'economy': viewEconomy,
  'labour': viewLabour,
  'health': viewHealth,
  'education': viewEducation,
  'environment': viewEnvironment,
  'prices': viewPrices,
};

const viewEl = document.getElementById('view');
const yearSelect = document.getElementById('yearSelect');
const navEl = document.getElementById('mainNav');

const state = { year: Number(yearSelect.value) || 2025 };

function route() {
  const name = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
  return ROUTES[name] ? name : '';
}

function render() {
  const name = route();
  const view = ROUTES[name];
  viewEl.innerHTML = view(state);
  initTables(viewEl);
  wireTabs(viewEl);
  navEl.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === name);
  });
  document.title = name
    ? `${navEl.querySelector(`[data-route="${name}"]`).textContent} — Caldoria National Statistics Office`
    : 'Caldoria National Statistics Office — Official Statistics';
  window.scrollTo(0, 0);
}

// Prices page tabs: switch between the annual and monthly chart panels.
function wireTabs(root) {
  const buttons = root.querySelectorAll('[data-tab]');
  if (!buttons.length) return;
  const show = (tab) => {
    buttons.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    root.querySelectorAll('[data-panel]').forEach((p) => {
      p.style.display = p.dataset.panel === tab ? '' : 'none';
    });
  };
  buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
  show('annual');
}

yearSelect.addEventListener('change', () => {
  const next = Number(yearSelect.value);
  if (!Number.isInteger(next)) return;
  state.year = next;
  render();
});

window.addEventListener('hashchange', render);
render();
