import { build } from 'esbuild';

await build({
  entryPoints: { lanyard: 'src/lanyard-entry.jsx', projects: 'src/projects-entry.jsx' },
  bundle: true,
  minify: true,
  format: 'esm',
  jsx: 'automatic',
  outdir: 'dist/assets',
  splitting: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'linked',
  target: ['es2022']
});
