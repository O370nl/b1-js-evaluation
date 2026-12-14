import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const directory = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const server = http.createServer(async (req, res) => {
  try {
    // L’atelier préfixe les modules par /v123/ pour obtenir une version neuve : on retire ce préfixe.
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/v\d+(?=\/)/, '');
    const file = path.resolve(directory, '.' + (route === '/' ? '/index.html' : route));
    if (!file.startsWith(directory + path.sep)) throw new Error('Chemin invalide');
    const contents = await readFile(file);
    res.writeHead(200, {'Content-Type': (types[path.extname(file)] || 'text/plain') + '; charset=utf-8', 'Cache-Control': 'no-store'});
    res.end(contents);
  } catch {
    res.writeHead(404); res.end('Fichier introuvable');
  }
});
server.listen(0, '127.0.0.1', () => console.log('Ouvrez http://127.0.0.1:' + server.address().port));
