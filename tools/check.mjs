// Checks every build and writes index.json, the list the program reads first. node tools/check.mjs [--only]
//   --only   checks and compares the list, writes nothing (for GitHub)
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..'), dir = join(root, 'builds'), only = process.argv.includes('--only'), errors = [], list = [];
const STAGES = ['leveling', 'maps', 'endgame', 'bosses'], FIELDS = ['title', 'author', 'rights', 'permission', 'about', 'stage', 'patch', 'source', 'build'];
const link = (v) => { try { return ['https:', 'http:'].includes(new URL(v).protocol); } catch { return false; } };
const text = (v, max) => typeof v === 'string' && v.trim().length > 1 && v.length <= max && !/[<>]/.test(v);
// What is personal in a saved build must not be published: names of characters and accounts, history, talks with the assistant.
const PRIVATE = /"(?:account|accountName|character|characterName|email|key|token|history|messages)"\s*:/i;

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const bad = (t) => errors.push(`${file}: ${t}`), raw = readFileSync(join(dir, file), 'utf8').replace(/^\ufeff/, '');
  if (!/^[a-z0-9][a-z0-9-]{1,58}\.json$/.test(file)) bad('имя файла: латиница, цифры и дефис');
  if (raw.length > 2_000_000) { bad('файл больше 2 МБ'); continue; }
  let b; try { b = JSON.parse(raw); } catch (e) { bad('это не JSON: ' + e.message); continue; }
  for (const k of Object.keys(b)) if (!FIELDS.includes(k)) bad(`лишнее поле ${k}`);
  if (!text(b.title, 90)) bad('title: название до 90 знаков');
  if (!text(b.author?.name, 60)) bad('author.name: имя автора');
  if (b.author?.link && !link(b.author.link)) bad('author.link: ссылка http или https');
  if (!['own', 'permission'].includes(b.rights)) bad('rights: own или permission');
  if (b.rights === 'permission' && !text(b.permission, 300)) bad('permission: где видно разрешение автора');
  if (!text(b.about, 400)) bad('about: описание до 400 знаков');
  if (!Array.isArray(b.stage) || !b.stage.length || b.stage.some((s) => !STAGES.includes(s))) bad('stage: ' + STAGES.join(', '));
  if (!/^\d+\.\d+(?:\.\d+)*$/.test(b.patch || '')) bad('patch: версия игры, например 1.0.0');
  if (b.source && !link(b.source)) bad('source: ссылка http или https');
  const tree = b.build?.build?.tree;
  if (b.build?.format !== 'poe2helper-build' || !b.build.build) bad('build: вставьте файл билда из Grind Me Pls');
  else if (tree?.cls == null) bad('build: в билде не выбран класс');
  if (PRIVATE.test(raw)) bad('в файле есть личные данные: ' + PRIVATE.exec(raw)[0]);
  list.push({ id: file.slice(0, -5), title: b.title, author: b.author, rights: b.rights, about: b.about, stage: b.stage, patch: b.patch, source: b.source || undefined, cls: tree?.cls, asc: tree?.asc || undefined, level: b.build?.build?.level, size: raw.length });
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const out = JSON.stringify({ format: 1, builds: list }, null, 1) + '\n', file = join(root, 'index.json');
if (only) { if (!existsSync(file) || readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== out) { console.error('index.json устарел: запустите node tools/check.mjs'); process.exit(1); } } else writeFileSync(file, out);
console.log(`Билдов: ${list.length}, всё в порядке`);
