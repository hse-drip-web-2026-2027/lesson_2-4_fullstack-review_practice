import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 18)) throw new Error('Нужен Node.js 22.18 или новее. Для занятия проверен 22.22.2.');
const expected = JSON.parse(readFileSync('package.json', 'utf8')).devDependencies;
for (const [name, version] of Object.entries(expected)) {
  const actual = JSON.parse(readFileSync(`node_modules/${name}/package.json`, 'utf8')).version;
  if (actual !== version) throw new Error(`${name}: ожидается ${version}, установлен ${actual}`);
  console.log(`${name} ${actual}`);
}
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc','--version'], {stdio:'inherit'});
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js','--version'], {stdio:'inherit'});
console.log(`Node.js ${process.versions.node}. Пакеты готовы. Теперь проверьте npm run start:plain в браузере.`);
