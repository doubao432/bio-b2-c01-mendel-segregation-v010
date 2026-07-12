import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const distDir = path.join(projectRoot, 'dist');
const outputPath = path.join(projectRoot, '分离定律_离线交互程序.html');

let html = await readFile(path.join(distDir, 'index.html'), 'utf8');
const scriptMatch = html.match(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*><\/script>/i);
const styleMatch = html.match(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']([^"']+)["'][^>]*>/i);

if (!scriptMatch || !styleMatch) {
  throw new Error('dist/index.html 中没有找到可内联的脚本或样式资源。');
}

const resolveAsset = (reference) => path.resolve(distDir, reference.replace(/^\.\//, ''));
let javascript = await readFile(resolveAsset(scriptMatch[1]), 'utf8');
const stylesheet = await readFile(resolveAsset(styleMatch[1]), 'utf8');
const favicon = await readFile(path.join(distDir, 'favicon.svg'));

// file:// 页面不能注册 Service Worker。离线版已把全部运行资源内联，移除该段
// 可以避免无意义的注册失败和控制台 warning；HTTP/线上构建仍保留原逻辑。
const serviceWorkerMarker = ';"serviceWorker"in navigator&&window.addEventListener';
const serviceWorkerIndex = javascript.lastIndexOf(serviceWorkerMarker);
if (serviceWorkerIndex >= 0) {
  javascript = `${javascript.slice(0, serviceWorkerIndex)};`;
}

const safeJavascript = javascript.replace(/<\/script/gi, '<\\/script');
const safeStylesheet = stylesheet.replace(/<\/style/gi, '<\\/style');
const faviconDataUrl = `data:image/svg+xml;base64,${favicon.toString('base64')}`;

html = html
  // 使用函数替换，避免 React bundle 中的 `$&` 被 String.replace 当成
  // “完整匹配文本”展开，从而把原外链 script 标签意外写回内联代码。
  .replace(scriptMatch[0], () => `<script type="module">\n${safeJavascript}\n</script>`)
  .replace(styleMatch[0], () => `<style>\n${safeStylesheet}\n</style>`)
  .replace(/<link\b[^>]*\brel=["']icon["'][^>]*>/i, () => `<link rel="icon" href="${faviconDataUrl}" type="image/svg+xml" />`)
  .replace(/\s*<link\b[^>]*\brel=["']manifest["'][^>]*>/i, '')
  .replace('<head>', '<head>\n    <!-- 自包含离线版：CSS、JavaScript 与图标均内嵌，可直接双击运行。 -->');

await writeFile(outputPath, html, 'utf8');

console.log(JSON.stringify({
  output: outputPath,
  bytes: Buffer.byteLength(html),
  inlined_script: scriptMatch[1],
  inlined_stylesheet: styleMatch[1],
  service_worker_removed: serviceWorkerIndex >= 0,
}, null, 2));
