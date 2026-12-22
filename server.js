import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(root, 'dist');
const dataDir = process.env.DATA_DIR || '/data';
const dataFile = path.join(dataDir, 'poetry-stone.json');
const port = Number(process.env.PORT || 3000);
const maxBody = 50_000;
const categoryPaths = new Set(['fasady', 'kaminy', 'lestnitsy', 'panno', 'podokonniki', 'stoleshnitsy', 'sanuzly', 'kryltso', 'tsokol']);

async function database() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    return JSON.parse(await fs.readFile(dataFile, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return { leads: [], visits: [] };
    throw error;
  }
}

async function save(data) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2), 'utf8');
}

function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

function text(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(body);
}

function redirect(response, location) {
  response.writeHead(301, { Location: location, 'Cache-Control': 'public, max-age=86400' });
  response.end();
}

function parseCookies(request) {
  return Object.fromEntries((request.headers.cookie || '').split(';').map(value => value.trim().split('=').map(decodeURIComponent)).filter(pair => pair.length === 2));
}

function validSession(request) {
  const token = parseCookies(request).ps_admin;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return false;
  const [encoded, signature] = token.split('.');
  if (!encoded || !signature) return false;
  const expected = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try { return JSON.parse(Buffer.from(encoded, 'base64url')).exp > Date.now(); } catch { return false; }
}

function requireAdmin(request, response) {
  if (validSession(request)) return true;
  json(response, 401, { error: 'Требуется вход в админку' });
  return false;
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let raw = '';
    request.on('data', chunk => {
      raw += chunk;
      if (raw.length > maxBody) request.destroy();
    });
    request.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('Некорректные данные')); }
    });
    request.on('error', reject);
  });
}

function clean(value, length = 250) {
  return typeof value === 'string' ? value.trim().slice(0, length) : '';
}

function sourceOf(referrer, utmSource) {
  if (utmSource) return `utm: ${utmSource}`;
  if (!referrer) return 'Прямой переход';
  try { return new URL(referrer).hostname.replace(/^www\./, ''); } catch { return 'Другой источник'; }
}

async function staticFile(request, response, pathname) {
  const target = pathname === '/' ? 'concept.html' : pathname.replace(/^\/+/, '');
  let filename = path.resolve(publicDir, target);
  if (!filename.startsWith(publicDir)) return text(response, 403, 'Forbidden');
  try {
    const info = await fs.stat(filename);
    if (info.isDirectory()) filename = path.join(filename, 'index.html');
    const body = await fs.readFile(filename);
    const ext = path.extname(filename).toLowerCase();
    const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };
    response.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=604800' });
    response.end(body);
  } catch { text(response, 404, 'Not found'); }
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  try {
    if (request.method === 'POST' && url.pathname === '/api/lead') {
      const body = await readBody(request);
      const name = clean(body.name, 100);
      const phone = clean(body.phone, 40);
      if (!name || !phone || body.privacy !== true) return json(response, 400, { error: 'Заполните имя, телефон и подтвердите согласие.' });
      const data = await database();
      data.leads.push({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), name, phone, product: clean(body.product, 150) || 'Индивидуальный проект' });
      await save(data);
      return json(response, 201, { ok: true });
    }

    if (request.method === 'POST' && url.pathname === '/api/visit') {
      const body = await readBody(request);
      const visitorId = clean(body.visitorId, 80);
      if (!visitorId) return json(response, 400, { error: 'Нет идентификатора посещения' });
      const data = await database();
      data.visits.push({ id: crypto.randomUUID(), visitorId, createdAt: new Date().toISOString(), path: clean(body.path, 200) || '/', source: sourceOf(clean(body.referrer, 500), clean(body.utmSource, 100)), referrer: clean(body.referrer, 500) });
      if (data.visits.length > 10_000) data.visits = data.visits.slice(-10_000);
      await save(data);
      return json(response, 201, { ok: true });
    }

    if (request.method === 'POST' && url.pathname === '/api/admin/login') {
      const body = await readBody(request);
      const user = process.env.ADMIN_USER;
      const password = process.env.ADMIN_PASSWORD;
      const secret = process.env.ADMIN_SESSION_SECRET;
      if (!user || !password || !secret) return json(response, 503, { error: 'Админка ещё не настроена: добавьте ADMIN_USER, ADMIN_PASSWORD и ADMIN_SESSION_SECRET в переменные Amvera.' });
      if (clean(body.user, 100) !== user || clean(body.password, 300) !== password) return json(response, 401, { error: 'Неверный логин или пароль' });
      const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 8 * 60 * 60 * 1000 })).toString('base64url');
      const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
      response.setHeader('Set-Cookie', `ps_admin=${payload}.${signature}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`);
      return json(response, 200, { ok: true });
    }

    if (request.method === 'POST' && url.pathname === '/api/admin/logout') {
      response.setHeader('Set-Cookie', 'ps_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
      return json(response, 200, { ok: true });
    }

    if (request.method === 'GET' && url.pathname === '/api/admin/summary') {
      if (!requireAdmin(request, response)) return;
      const data = await database();
      const since = Date.now() - 30 * 24 * 60 * 60 * 1000;
      const visits = data.visits.filter(item => new Date(item.createdAt).getTime() >= since);
      const today = new Date().toISOString().slice(0, 10);
      const sources = Object.entries(visits.reduce((result, item) => { result[item.source] = (result[item.source] || 0) + 1; return result; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, count]) => ({ name, count }));
      return json(response, 200, { leads: data.leads.length, leadsToday: data.leads.filter(item => item.createdAt.startsWith(today)).length, visitors30: new Set(visits.map(item => item.visitorId)).size, visitorsToday: new Set(data.visits.filter(item => item.createdAt.startsWith(today)).map(item => item.visitorId)).size, sources });
    }

    if (request.method === 'GET' && url.pathname === '/api/admin/leads') {
      if (!requireAdmin(request, response)) return;
      const data = await database();
      return json(response, 200, { leads: data.leads.slice(-200).reverse() });
    }

    if (['GET', 'HEAD'].includes(request.method) && url.pathname === '/concept.html') return redirect(response, '/');
    if (['GET', 'HEAD'].includes(request.method) && url.pathname === '/index.html') return redirect(response, '/');
    if (['GET', 'HEAD'].includes(request.method) && categoryPaths.has(url.pathname.slice(1))) return redirect(response, `${url.pathname}/${url.search}`);
    if (url.pathname === '/admin') return staticFile(request, response, '/admin.html');
    return staticFile(request, response, url.pathname);
  } catch (error) {
    console.error(error);
    json(response, 500, { error: 'Внутренняя ошибка сервера' });
  }
});

server.listen(port, '0.0.0.0', () => console.log(`Poetry Stone server started on ${port}`));
