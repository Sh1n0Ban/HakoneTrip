import {
  TRIP_META,
  ROMANCECAR_OPTIONS,
  TIMELINE_DAY1,
  DAY2_PLANS,
  DEFAULT_CHECKLIST,
  OFFICIAL_LINKS,
} from '../data/trip-data.js';
import {
  simulateMorningSchedule,
  calculateBudget,
  filterTimelineItems,
  toggleChecklistItem,
  addChecklistItem,
  removeChecklistItem,
  getChecklistProgress,
} from './trip-logic.js';

const STORAGE_KEY = 'hakone-trip-2027-checklist-v1';

const state = {
  selectedDay: 'day1',
  selectedDay2Plan: 'ashinoko',
  selectedCategory: 'all',
  selectedRomancecarId: 'recommended',
  openItemIds: new Set(['d1-meet', 'd1-tenseien-bag', 'd1-owakudani']),
  checklist: loadChecklist(),
};

function loadChecklist() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return DEFAULT_CHECKLIST.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to default checklist if storage is unavailable
  }
  return DEFAULT_CHECKLIST.map((item) => ({ ...item }));
}

function saveChecklist(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function formatYen(amount) {
  return `¥${Number(amount).toLocaleString('ja-JP')}`;
}

function renderStaticMeta() {
  document.getElementById('disclaimer-text').textContent = TRIP_META.disclaimer;
  document.getElementById('hotel-baggage-note').textContent =
    TRIP_META.hotel.baggageNote;
  document.getElementById('hotel-access-note').textContent =
    TRIP_META.hotel.accessNote;
}

function renderRomancecarOptions() {
  const select = document.getElementById('romancecar-select');
  select.innerHTML = '';
  for (const opt of ROMANCECAR_OPTIONS) {
    const optionEl = document.createElement('option');
    optionEl.value = opt.id;
    optionEl.textContent = `${opt.departure} 新宿発 → ${opt.arrival} 箱根湯本着（${opt.name}）`;
    if (opt.id === state.selectedRomancecarId) {
      optionEl.selected = true;
    }
    select.appendChild(optionEl);
  }
}

function renderSimulator() {
  const selected =
    ROMANCECAR_OPTIONS.find((o) => o.id === state.selectedRomancecarId) ||
    ROMANCECAR_OPTIONS[0];
  const sim = simulateMorningSchedule(selected);

  document.getElementById('romancecar-note').textContent =
    `💡 ${selected.note}`;

  const steps = [
    {
      label: '新宿駅 集合目安',
      time: sim.shinjukuMeeting,
      sub: '小田急線 西口地上改札前',
    },
    {
      label: 'ロマンスカー発',
      time: sim.romancecarDeparture,
      sub: '新宿駅 2・3番ホーム',
    },
    {
      label: '箱根湯本駅 着',
      time: sim.hakoneYumotoArrival,
      sub: '特急移動 約80〜85分',
    },
    {
      label: '天成園 荷物預け',
      time: sim.tenseienDropoff,
      sub: '徒歩約12分 / フロント預かり',
    },
    {
      label: '大涌谷 到着目安',
      time: sim.owakudaniArrival,
      sub: '登山電車→ケーブル→ロープウェイ',
    },
  ];

  const container = document.getElementById('simulator-steps');
  container.innerHTML = '';
  for (const step of steps) {
    const div = document.createElement('div');
    div.className = 'sim-step';
    div.innerHTML = `
      <span class="sim-step-label">${step.label}</span>
      <strong class="sim-step-time">${step.time}</strong>
      <span class="sim-step-sub">${step.sub}</span>
    `;
    container.appendChild(div);
  }

  const statusEl = document.getElementById('ropeway-status');
  if (sim.isBeforeRopewayClose) {
    statusEl.className = 'status-pill ok';
    statusEl.textContent =
      '✅ 冬季ロープウェイ最終（16:15目安）までに大涌谷観光＆下山できる余裕のあるスケジュールです。';
  } else {
    statusEl.className = 'status-pill warn';
    statusEl.textContent =
      '⚠️ 大涌谷の滞在時間が短くなる可能性があります。もう少し早い便がおすすめです。';
  }
}

function getActiveTimelineItems() {
  const baseItems =
    state.selectedDay === 'day1'
      ? TIMELINE_DAY1
      : DAY2_PLANS[state.selectedDay2Plan].items;
  return filterTimelineItems(baseItems, state.selectedCategory);
}

function renderDay2PlanPicker() {
  const picker = document.getElementById('day2-plan-picker');
  if (state.selectedDay !== 'day2') {
    picker.classList.add('hidden');
    return;
  }
  picker.classList.remove('hidden');
  picker.innerHTML = '';

  for (const plan of Object.values(DAY2_PLANS)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `plan-card${
      plan.id === state.selectedDay2Plan ? ' active' : ''
    }`;
    btn.dataset.planId = plan.id;
    btn.innerHTML = `
      <strong>${plan.label}</strong>
      <span>${plan.description}</span>
    `;
    btn.addEventListener('click', () => {
      state.selectedDay2Plan = plan.id;
      renderDay2PlanPicker();
      renderTimeline();
      renderBudget();
    });
    picker.appendChild(btn);
  }
}

function renderTimeline() {
  const listEl = document.getElementById('timeline-list');
  const items = getActiveTimelineItems();
  listEl.innerHTML = '';

  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'section-desc';
    empty.textContent = '該当するカテゴリの予定はありません。';
    listEl.appendChild(empty);
    return;
  }

  for (const item of items) {
    const isOpen = state.openItemIds.has(item.id);
    const article = document.createElement('article');
    article.className = `timeline-item${isOpen ? ' open' : ''}`;
    article.dataset.category = item.category;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'timeline-trigger';
    trigger.setAttribute('aria-expanded', String(isOpen));
    trigger.innerHTML = `
      <span class="timeline-time">${item.time}〜${item.endTime}</span>
      <div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-spot">📍 ${item.spot}</div>
      </div>
      <span class="timeline-chevron" aria-hidden="true">▼</span>
    `;
    trigger.addEventListener('click', () => {
      if (state.openItemIds.has(item.id)) {
        state.openItemIds.delete(item.id);
      } else {
        state.openItemIds.add(item.id);
      }
      renderTimeline();
    });

    const body = document.createElement('div');
    body.className = 'timeline-body';

    const summary = document.createElement('p');
    summary.className = 'timeline-summary';
    summary.textContent = item.summary;
    body.appendChild(summary);

    if (item.details && item.details.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'timeline-details';
      for (const detail of item.details) {
        const li = document.createElement('li');
        li.textContent = detail;
        ul.appendChild(li);
      }
      body.appendChild(ul);
    }

    if (item.officialUrl) {
      const link = document.createElement('a');
      link.className = 'official-inline-link';
      link.href = item.officialUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `🔗 ${item.officialLabel || '公式サイトで確認'} ↗`;
      body.appendChild(link);
    }

    article.appendChild(trigger);
    article.appendChild(body);
    listEl.appendChild(article);
  }
}

function renderBudget() {
  const people = Number(document.getElementById('budget-people').value);
  const useFreepass = document.getElementById('budget-freepass').checked;
  const useTicketless = document.getElementById('budget-ticketless').checked;
  const hotelPerPerson = Number(document.getElementById('budget-hotel').value);
  const foodAndSouvenirPerPerson = Number(
    document.getElementById('budget-food').value
  );
  const extraActivityPerPerson =
    DAY2_PLANS[state.selectedDay2Plan].extraCostPerPerson;

  document.getElementById('people-val').textContent = String(people);
  document.getElementById('hotel-val').textContent = formatYen(hotelPerPerson);
  document.getElementById('food-val').textContent = formatYen(
    foodAndSouvenirPerPerson
  );

  const result = calculateBudget({
    people,
    useFreepass,
    useTicketless,
    hotelPerPerson,
    foodAndSouvenirPerPerson,
    extraActivityPerPerson,
  });

  document.getElementById('summary-people').textContent = String(result.people);
  document.getElementById('summary-group-total').textContent = formatYen(
    result.groupTotal
  );
  document.getElementById('summary-person-total').textContent = formatYen(
    result.perPersonTotal
  );
  document.getElementById('summary-transport').textContent = formatYen(
    result.transportPerPerson
  );
  document.getElementById('summary-hotel').textContent = formatYen(
    result.hotelPerPerson
  );
  document.getElementById('summary-food').textContent = formatYen(
    result.foodAndSouvenirPerPerson
  );
  document.getElementById('summary-extra').textContent = formatYen(
    result.extraActivityPerPerson
  );

  const tipEl = document.getElementById('freepass-tip');
  if (useFreepass) {
    tipEl.textContent = `💡 大涌谷往復だけで通常運賃より1人あたり約${result.freepassSavingsPerPerson}円お得！さらにDay 2のバス・電車も乗り放題です。`;
  } else {
    tipEl.textContent =
      '💡 大涌谷往復＋Day 2移動を含めると「箱根フリーパス（6,100円）」利用の方がお得になります。';
  }
}

function renderChecklist() {
  const listEl = document.getElementById('checklist-list');
  listEl.innerHTML = '';

  const progress = getChecklistProgress(state.checklist);
  document.getElementById('checklist-progress-text').textContent =
    `${progress.completed} / ${progress.total}（${progress.percent}%）`;
  document.getElementById('checklist-progress-fill').style.width =
    `${progress.percent}%`;
  document
    .getElementById('checklist-progressbar')
    .setAttribute('aria-valuenow', String(progress.percent));

  for (const item of state.checklist) {
    const li = document.createElement('li');
    li.className = `checklist-item${item.checked ? ' checked' : ''}`;

    const label = document.createElement('label');
    label.className = 'checklist-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.checked;
    checkbox.addEventListener('change', () => {
      state.checklist = toggleChecklistItem(state.checklist, item.id);
      saveChecklist(state.checklist);
      renderChecklist();
    });

    const text = document.createElement('span');
    text.className = 'checklist-text';
    text.textContent = item.label;

    const tag = document.createElement('span');
    tag.className = 'checklist-tag';
    tag.textContent = item.category;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'checklist-remove';
    removeBtn.setAttribute('aria-label', `${item.label}を削除`);
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', () => {
      state.checklist = removeChecklistItem(state.checklist, item.id);
      saveChecklist(state.checklist);
      renderChecklist();
    });

    label.appendChild(checkbox);
    label.appendChild(text);
    li.appendChild(label);
    li.appendChild(tag);
    li.appendChild(removeBtn);
    listEl.appendChild(li);
  }
}

function renderOfficialLinks() {
  const container = document.getElementById('official-links');
  container.innerHTML = '';
  for (const link of OFFICIAL_LINKS) {
    const a = document.createElement('a');
    a.className = 'link-card';
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = `
      <strong>${link.title} ↗</strong>
      <span>${link.description}</span>
    `;
    container.appendChild(a);
  }
}

function bindEvents() {
  document
    .getElementById('romancecar-select')
    .addEventListener('change', (e) => {
      state.selectedRomancecarId = e.target.value;
      renderSimulator();
    });

  document.querySelectorAll('.day-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.selectedDay = tab.dataset.day;
      document.querySelectorAll('.day-tab').forEach((t) => {
        const active = t.dataset.day === state.selectedDay;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderDay2PlanPicker();
      renderTimeline();
    });
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.selectedCategory = chip.dataset.category;
      document.querySelectorAll('.filter-chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.category === state.selectedCategory);
      });
      renderTimeline();
    });
  });

  document.getElementById('expand-all-btn').addEventListener('click', () => {
    for (const item of getActiveTimelineItems()) {
      state.openItemIds.add(item.id);
    }
    renderTimeline();
  });

  document.getElementById('collapse-all-btn').addEventListener('click', () => {
    for (const item of getActiveTimelineItems()) {
      state.openItemIds.delete(item.id);
    }
    renderTimeline();
  });

  document.getElementById('budget-form').addEventListener('input', () => {
    renderBudget();
  });

  document
    .getElementById('checklist-add-form')
    .addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('checklist-input');
      const category = document.getElementById('checklist-category').value;
      state.checklist = addChecklistItem(state.checklist, input.value, category);
      saveChecklist(state.checklist);
      input.value = '';
      renderChecklist();
    });

  document
    .getElementById('checklist-reset-btn')
    .addEventListener('click', () => {
      state.checklist = DEFAULT_CHECKLIST.map((item) => ({ ...item }));
      saveChecklist(state.checklist);
      renderChecklist();
    });
}

function init() {
  renderStaticMeta();
  renderRomancecarOptions();
  renderSimulator();
  renderDay2PlanPicker();
  renderTimeline();
  renderBudget();
  renderChecklist();
  renderOfficialLinks();
  bindEvents();
}

init();
