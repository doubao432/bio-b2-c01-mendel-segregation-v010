import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.resolve(root, process.argv[2] || 'dist');
const reportPath = path.resolve(root, process.argv[3] || 'qa/reports/release-audit.json');
const required = ['index.html', 'app.webmanifest', 'favicon.svg', 'sw.js', 'version.json', 'structure-manifest.json', '.nojekyll'];
const forbiddenParts = new Set(['node_modules', '.git', 'qa', 'docs', 'tests', 'scripts', 'logs']);
const forbiddenSuffixes = ['.blend', '.blend1', '.psd', '.tmp', '.map'];
const errors = [];
const warnings = [];
const files = [];

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    const relative = path.relative(site, full).split(path.sep).join('/');
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile()) {
      const data = await fs.readFile(full);
      files.push({ path: relative, bytes: data.byteLength, sha256: crypto.createHash('sha256').update(data).digest('hex') });
      const parts = relative.split('/');
      if (parts.some((part) => forbiddenParts.has(part))) errors.push(`发布包含禁止目录：${relative}`);
      if (forbiddenSuffixes.some((suffix) => relative.toLowerCase().endsWith(suffix))) errors.push(`发布包含禁止文件：${relative}`);
    }
  }
}

try {
  const stat = await fs.stat(site);
  if (!stat.isDirectory()) errors.push(`site 不是目录：${site}`);
} catch {
  errors.push(`site 不存在：${site}`);
}

if (!errors.length) await walk(site);
const paths = new Set(files.map((file) => file.path));
for (const name of required) {
  if (!paths.has(name)) errors.push(`缺少必需运行资源：${name}`);
}

if (paths.has('index.html')) {
  const html = await fs.readFile(path.join(site, 'index.html'), 'utf8');
  const references = [...html.matchAll(/(?:src|href)=["']([^"'#]+)["']/gi)].map((match) => match[1]);
  for (const value of references) {
    if (/^(?:https?:|data:|\/\/)/i.test(value)) continue;
    const clean = decodeURIComponent(value.split('?')[0]).replace(/^\.\//, '').replace(/^\//, '');
    if (clean && !paths.has(clean)) errors.push(`index.html 引用缺失文件：${clean}`);
  }
}

let version = null;
let manifest = null;
try {
  version = JSON.parse(await fs.readFile(path.join(site, 'version.json'), 'utf8'));
  if (version.project_id !== 'bio-b2-c01-mendel-segregation') errors.push('version.json project_id 不匹配');
  if (version.version !== '0.1.0') errors.push('version.json version 不匹配');
  const sw = await fs.readFile(path.join(site, 'sw.js'), 'utf8');
  if (!sw.includes(version.cache_name)) errors.push('sw.js 未使用 version.json 声明的 cache_name');
} catch (error) {
  errors.push(`版本/缓存检查失败：${error.message}`);
}

try {
  manifest = JSON.parse(await fs.readFile(path.join(site, 'structure-manifest.json'), 'utf8'));
  if (!Array.isArray(manifest.structures) || manifest.structures.length !== 13) {
    errors.push('运行时 structure manifest 应含 13 个语义结构');
  }
} catch (error) {
  errors.push(`运行时 structure manifest 检查失败：${error.message}`);
}

const loadedBytes = files
  .filter((file) => !['.nojekyll'].includes(file.path))
  .reduce((sum, file) => sum + file.bytes, 0);
if (loadedBytes > 1_500_000) warnings.push(`发布包总字节 ${loadedBytes} 超过 1.5 MB 目标`);

const report = {
  project_id: 'bio-b2-c01-mendel-segregation',
  version: '0.1.0',
  audited_at: new Date().toISOString(),
  site_dir: site,
  valid: errors.length === 0,
  file_count: files.length,
  total_bytes: files.reduce((sum, file) => sum + file.bytes, 0),
  structure_count: manifest?.structures?.length ?? null,
  cache_name: version?.cache_name ?? null,
  required_files: required,
  errors,
  warnings,
  files: files.sort((a, b) => a.path.localeCompare(b.path)),
};

await fs.mkdir(path.dirname(reportPath), { recursive: true });
await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
