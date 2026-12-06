const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const root = path.join(__dirname, '..', 'client');
const dist = path.join(root, 'dist');
const watch = process.argv.includes('--watch');

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.copyFileSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));

const options = {
  entryPoints: [path.join(root, 'src', 'main.jsx')],
  bundle: true,
  outfile: path.join(dist, 'bundle.js'),
  jsx: 'automatic',
  minify: !watch,
  define: { 'process.env.NODE_ENV': watch ? '"development"' : '"production"' }
};

(async () => {
  if (watch) {
    const ctx = await esbuild.context(options);
    await ctx.watch();
    console.log('Watching client/src ...');
  } else {
    await esbuild.build(options);
    console.log('Client built into client/dist');
  }
})().catch((e) => { console.error(e); process.exit(1); });
