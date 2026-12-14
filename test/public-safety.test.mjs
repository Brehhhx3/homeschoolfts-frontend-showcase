import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const blocked = /(stripe|supabase|brevo|cloudflare|workers\.dev|googletagmanager|api[_-]?key|service[_-]?role|gh[pousr]_)/i;

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() && !['.git', 'node_modules'].includes(entry.name) ? files(target) : entry.isFile() ? [target] : [];
  }))).flat();
}

test('showcase contains no production integrations or credential-like text', async () => {
  const targets = (await files(root)).filter((file) => /\.(html|css|js|mjs|json|md|ya?ml)$/i.test(file) && !file.includes(`${path.sep}test${path.sep}`));
  for (const file of targets) {
    const content = await readFile(file, 'utf8');
    assert.equal(blocked.test(content), false, `blocked production reference in ${path.relative(root, file)}`);
  }
});
