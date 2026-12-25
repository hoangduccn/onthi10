/* Gói lại app/khoi3d.js sau khi sửa: npm i --no-save three@0.180.0 esbuild && node cong-cu/dong-3d.mjs */
import {createRequire} from 'module';import path from 'path';
const goc=path.resolve(import.meta.dirname,'..'),nguon=process.env.THU_VIEN||path.join(goc,'node_modules');
const {build}=createRequire(path.join(nguon,'x.js'))('esbuild');
await build({entryPoints:[path.join(goc,'app/khoi3d.js')],bundle:true,minify:true,format:'iife',globalName:'KHOI',outfile:path.join(goc,'app/thu-vien/khoi3d.min.js'),nodePaths:[nguon],legalComments:'none',target:'es2022',banner:{js:'/* three.js 0.180.0, MIT License, Copyright 2010-2025 three.js authors */'}});
