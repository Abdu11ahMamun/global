import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;
const dataDir = path.join(__dirname, '..', 'data');

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors());
app.use(express.json({ limit: '200kb' }));

async function saveRecord(file, payload) {
  await fs.mkdir(dataDir, { recursive: true });
  const target = path.join(dataDir, file);
  let items = [];
  try { items = JSON.parse(await fs.readFile(target, 'utf8')); } catch {}
  const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...payload };
  items.push(record);
  await fs.writeFile(target, JSON.stringify(items, null, 2));
  return record;
}

function validateLead(req, res, next) {
  const { name, phone, message } = req.body || {};
  if (!name || !phone || !message) return res.status(400).json({ message: 'Name, phone and requirement are required.' });
  next();
}

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));
app.post('/api/inquiries', validateLead, async (req, res) => res.status(201).json(await saveRecord('inquiries.json', req.body)));
app.post('/api/meetings', validateLead, async (req, res) => res.status(201).json(await saveRecord('meetings.json', req.body)));

const clientDist = path.join(__dirname, '..', '..', 'client', 'dist');
app.use(express.static(clientDist));
app.get('*', async (_, res) => {
  try { await fs.access(path.join(clientDist, 'index.html')); res.sendFile(path.join(clientDist, 'index.html')); }
  catch { res.status(404).send('Frontend build not found. Run npm --prefix client run build.'); }
});

app.listen(PORT, () => console.log(`Global Machinery server running on http://localhost:${PORT}`));
