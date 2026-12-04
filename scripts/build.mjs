import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
await fs.mkdir(dist, { recursive: true });
for (const [src, dest] of [
  ['index.html', 'index.html'], ['src', 'src'],
  ['public/data', 'data'], ['public/assets', 'assets'],
]) {
  await fs.cp(path.join(root, src), path.join(dist, dest), { recursive: true });
}
// La couverture initiale reste visible même si le chargement séparé d'images échoue.
const cover = await fs.readFile(path.join(root, 'public/assets/couvertures/CR149.png'));
const coverUri = 'data:image/png;base64,' + cover.toString('base64');
const indexPath = path.join(dist, 'index.html');
const html = await fs.readFile(indexPath, 'utf8');
await fs.writeFile(indexPath, html.replaceAll('assets/couvertures/CR149.png', coverUri));
await fs.writeFile(path.join(dist, '.nojekyll'), '');
console.log('Application statique construite dans ' + dist);
