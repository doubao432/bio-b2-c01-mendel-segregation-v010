import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const factoryRoot = path.resolve(projectRoot, '..', '..');
const stagingBase = path.resolve(factoryRoot, 'release-staging', 'bio-b2-c01-mendel-segregation');
const target = path.resolve(stagingBase, '0.1.0');
const dist = path.resolve(projectRoot, 'dist');

const relativeTarget = path.relative(stagingBase, target);
if (relativeTarget.startsWith('..') || path.isAbsolute(relativeTarget)) {
  throw new Error(`staging 目标越界：${target}`);
}
if ((await fs.stat(dist)).isDirectory() === false) throw new Error('dist 不是目录');

await fs.mkdir(stagingBase, { recursive: true });
try {
  const targetStat = await fs.stat(target);
  if (targetStat.isDirectory()) await fs.rm(target, { recursive: true, force: true });
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
await fs.cp(dist, target, { recursive: true, errorOnExist: true });
await fs.writeFile(
  path.join(target, 'staging-metadata.json'),
  `${JSON.stringify({
    project_id: 'bio-b2-c01-mendel-segregation',
    version: '0.1.0',
    source: dist,
    staged_at: new Date().toISOString(),
    release_policy: 'supervisor_serial_after_qa',
  }, null, 2)}\n`,
  'utf8',
);
console.log(target);
