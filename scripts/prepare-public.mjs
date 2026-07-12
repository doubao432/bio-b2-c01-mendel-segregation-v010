import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'docs', 'scientific-3d', 'structure-manifest.json');
const target = path.join(root, 'public', 'structure-manifest.json');

const manifest = JSON.parse(await fs.readFile(source, 'utf8'));
if (manifest?.model?.project_id !== 'bio-b2-c01-mendel-segregation') {
  throw new Error('structure manifest project_id 不匹配，停止构建。');
}
if (manifest?.model?.version !== '0.1.0') {
  throw new Error('structure manifest version 不匹配，停止构建。');
}

await fs.writeFile(target, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(`已同步运行时结构清单：${path.relative(root, target)}`);
