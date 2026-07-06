const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const publicDir = path.join(repoRoot, 'public');
const destDir = path.join(repoRoot, 'src', 'assets', 'images');

const files = ['o.jpg', 'generacion.jpg', 'este.jpg'];

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

files.forEach((f) => {
  const src = path.join(publicDir, f);
  const dest = path.join(destDir, f);
  if (!fs.existsSync(src)) {
    console.warn('source not found', src);
    return;
  }
  try {
    fs.copyFileSync(src, dest);
    console.log('copied', f);
  } catch (err) {
    console.error('failed', f, err.message);
  }
});

console.log('done');
