export function createCard({ title, actions = '', content = '' }) {
  const wrapper = document.createElement('section');
  wrapper.className = 'card';
  wrapper.innerHTML = `
    <header class="card-header">
      <h2>${title}</h2>
      <div class="actions">${actions}</div>
    </header>
    <div class="card-body">${content}</div>
  `;
  return wrapper;
}
