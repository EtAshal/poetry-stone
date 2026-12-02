const loginView = document.querySelector('#login-view');
const dashboard = document.querySelector('#dashboard');
const loginForm = document.querySelector('#login-form');
const errorNode = document.querySelector('#login-error');
const logout = document.querySelector('#logout');

const request = async (url, options = {}) => {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Ошибка запроса');
  return data;
};

function date(value) {
  return new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
}

async function load() {
  try {
    const [summary, leadData] = await Promise.all([request('/api/admin/summary'), request('/api/admin/leads')]);
    loginView.hidden = true;
    dashboard.hidden = false;
    logout.hidden = false;
    document.querySelector('#leads-total').textContent = summary.leads;
    document.querySelector('#leads-today').textContent = `Сегодня: ${summary.leadsToday}`;
    document.querySelector('#visitors-total').textContent = summary.visitors30;
    document.querySelector('#visitors-today').textContent = `Сегодня: ${summary.visitorsToday}`;
    document.querySelector('#sources').innerHTML = summary.sources.length ? summary.sources.map(item => `<li><span>${item.name}</span><b>${item.count}</b></li>`).join('') : '<li><span>Пока нет данных</span></li>';
    document.querySelector('#leads').innerHTML = leadData.leads.length ? leadData.leads.map(item => `<tr><td>${date(item.createdAt)}</td><td>${item.name}</td><td><a href="tel:${item.phone.replace(/\D/g, '')}">${item.phone}</a></td><td>${item.product}</td></tr>`).join('') : '<tr><td colspan="4">Заявок пока нет</td></tr>';
  } catch (error) {
    if (error.message.includes('Требуется вход')) return;
    errorNode.textContent = error.message;
  }
}

loginForm.addEventListener('submit', async event => {
  event.preventDefault();
  errorNode.textContent = '';
  const fields = new FormData(loginForm);
  try { await request('/api/admin/login', { method: 'POST', body: JSON.stringify(Object.fromEntries(fields)) }); await load(); }
  catch (error) { errorNode.textContent = error.message; }
});
document.querySelector('#refresh').addEventListener('click', load);
logout.addEventListener('click', async () => { await request('/api/admin/logout', { method: 'POST' }); location.reload(); });
load();
