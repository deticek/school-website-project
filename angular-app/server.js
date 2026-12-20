import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'db.json');
const port = Number(process.env.PORT || 3001);

function sendJson(response, statusCode, value) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
  });
  response.end(JSON.stringify(value));
}

async function loadDatabase() {
  const content = await readFile(dbPath, 'utf8');
  return JSON.parse(content);
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    response.end();
    return;
  }

  try {
    const url = new URL(request.url || '/', `http://${request.headers.host}`);

    if (request.method !== 'GET') {
      sendJson(response, 405, { error: 'Metoda ni dovoljena.' });
      return;
    }

    const database = await loadDatabase();
    const activities = database.activities;

    if (url.pathname === '/activities') {
      sendJson(response, 200, activities);
      return;
    }

    if (url.pathname.startsWith('/activities/')) {
      const id = decodeURIComponent(url.pathname.split('/').pop() || '');
      const activity = activities.find((item) => item.id === id);
      if (!activity) {
        sendJson(response, 404, { error: 'Dejavnost ne obstaja.' });
        return;
      }
      sendJson(response, 200, activity);
      return;
    }

    sendJson(response, 404, { error: 'API pot ne obstaja.' });
  } catch (error) {
    console.error(error);
    sendJson(response, 500, { error: 'Notranja napaka strežnika.' });
  }
});

server.listen(port, () => {
  console.log(`Node API teče na http://localhost:${port}`);
});
