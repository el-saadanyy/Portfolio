import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const isWatch = process.argv.includes('--watch');
const isServe = process.argv.includes('--serve');
const distDir = path.resolve('dist');
const publicDir = path.resolve('public');

function copyPublic() {
  if (!isWatch && !isServe && fs.existsSync(distDir)) {
    const rootDir = path.resolve('.');
    if (distDir !== rootDir && path.basename(distDir) === 'dist') {
      fs.rmSync(distDir, { recursive: true, force: true });
    }
  }
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }
  if (fs.existsSync(publicDir)) {
    fs.cpSync(publicDir, distDir, { recursive: true });
  }
}

copyPublic();

const ctx = await esbuild.context({
  entryPoints: ['src/index.jsx'],
  bundle: true,
  minify: !isWatch && !isServe,
  sourcemap: isWatch || isServe,
  outfile: 'dist/bundle.js',
  loader: {
    '.jsx': 'jsx',
    '.js': 'jsx',
    '.webp': 'file',
    '.png': 'file',
    '.svg': 'file',
  },
  define: {
    'process.env.NODE_ENV': isWatch || isServe ? '"development"' : '"production"',
  },
});

if (isServe) {
  await ctx.watch();
  const { host, port } = await ctx.serve({
    servedir: 'dist',
    port: 3000,
  });
  console.log(`Dev server running at http://localhost:${port}`);
} else if (isWatch) {
  await ctx.watch();
  console.log('Watching for changes...');
} else {
  await ctx.rebuild();
  await ctx.dispose();
  console.log('Production build complete.');
}
