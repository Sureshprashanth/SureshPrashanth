const scenarios = {
  baseline: {
    status: 'Release cleared',
    message: 'All three checks passed. No blocking issue was found.',
  },
  regression: {
    status: 'Release blocked',
    message: 'Expected HTTP 402 (payment declined). Received HTTP 201 (order created). The release is blocked.',
  },
};

const button = document.querySelector('#run');
const status = document.querySelector('#status');
const result = document.querySelector('#result');
const checks = [...document.querySelectorAll('#checks li b')];
const radios = [...document.querySelectorAll('[name="scenario"]')];

function resetGate() {
  status.textContent = 'Ready';
  status.className = '';
  result.textContent = 'Select a scenario and run the gate to see the release decision.';
  checks.forEach(check => {
    check.textContent = 'Pending';
    check.className = '';
  });
}

radios.forEach(radio => radio.addEventListener('change', resetGate));
button.addEventListener('click', () => {
  const choice = radios.find(radio => radio.checked).value;
  const scenario = scenarios[choice];
  const blocked = choice === 'regression';
  checks.forEach((check, index) => {
    const failed = blocked && index === checks.length - 1;
    check.textContent = failed ? 'Failed' : 'Passed';
    check.className = failed ? 'fail' : 'pass';
  });
  status.className = blocked ? 'fail' : 'pass';
  status.textContent = scenario.status;
  result.textContent = scenario.message;
});

const filters = [...document.querySelectorAll('.filters button')];
const cards = [...document.querySelectorAll('.projects article')];
const count = document.querySelector('#project-count');
filters.forEach(filter => filter.addEventListener('click', () => {
  const topic = filter.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
  cards.forEach(card => {
    card.hidden = topic !== 'all' && !card.dataset.topics.split(' ').includes(topic);
  });
  count.textContent = cards.filter(card => !card.hidden).length + ' projects shown';
}));
