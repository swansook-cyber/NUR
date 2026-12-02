import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const dist='dist';
const read=(p)=>readFileSync(join(dist,p),'utf8');
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]);}
test('core static routes and search index exist',()=>{for(const route of ['index.html','library/index.html','videos/index.html','series/index.html','search/index.html','404.html','pagefind/pagefind.js'])assert.ok(existsSync(join(dist,route)),route)});
test('all twelve categories and pilot series render',()=>{const home=read('index.html');assert.equal((home.match(/class="category-link"/g)||[]).length,12);assert.ok(read('series/islamic-reflections/index.html').includes('ข้อคิดจากอิสลาม'))});
test('draft does not enter public artifacts',()=>{const body=files(dist).filter(p=>!p.endsWith('.wasm')).map(p=>readFileSync(p,'utf8')).join('\n');for(const secret of ['nur-pilot-ep001','in-difficult-days','ในวันที่ชีวิตยากลำบาก','Reference candidate only: Quran 94:5'])assert.ok(!body.includes(secret),secret);assert.ok(!existsSync(join(dist,'videos/in-difficult-days/index.html')))});
test('synthetic fixtures do not enter the normal build',()=>{const body=files(dist).filter(p=>!p.endsWith('.wasm')).map(p=>readFileSync(p,'utf8')).join('\n');assert.ok(!body.includes('Synthetic QA'));assert.ok(!existsSync(join(dist,'videos/qa-original/index.html')))});
test('RSS and sitemap have no draft route',()=>{for(const name of ['rss.xml','sitemap-0.xml'])assert.ok(!read(name).includes('in-difficult-days'))});
test('privacy and RTL surfaces are present',()=>{assert.ok(read('quran/index.html').includes('dir="rtl"'));assert.ok(read('videos/index.html').includes('Selected Videos'));assert.ok(read('search/index.html').includes('pagefind'))});
test('internal navigation links resolve in static output',()=>{for(const file of files(dist).filter(p=>p.endsWith('.html'))){const html=readFileSync(file,'utf8');for(const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){const href=match[1];if(!href.startsWith('/'))continue;const path=href.split(/[?#]/)[0];const target=path==='/'?'index.html':path.endsWith('/')?`${path.slice(1)}index.html`:path.slice(1);assert.ok(existsSync(join(dist,target)),`${file}: ${href}`)}}});
