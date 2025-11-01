export function createProgressBar({ label, value, max = 100 }) {
  const container = document.createElement('div');
  container.className = 'progress-row';
  container.innerHTML = `
    <div class="label">
      <span>${label}</span>
      <span>${value}%</span>
    </div>
    <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}">
      <div class="fill" style="width: ${value}%"></div>
    </div>
  `;
  return container;
}

export function createCircularProgress({ value, label }) {
  const container = document.createElement('div');
  container.className = 'circular-progress';
  container.innerHTML = `
    <svg viewBox="0 0 36 36">
      <path
        class="bg"
        d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831"
      ></path>
      <path
        class="progress"
        stroke-dasharray="${value}, 100"
        d="M18 2.0845
           a 15.9155 15.9155 0 0 1 0 31.831
           a 15.9155 15.9155 0 0 1 0 -31.831"
      ></path>
      <text x="18" y="20.35" class="percentage">${value}%</text>
    </svg>
    <span class="label">${label}</span>
  `;
  return container;
}
