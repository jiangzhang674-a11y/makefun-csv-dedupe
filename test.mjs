import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root=new URL('./.tmp/',import.meta.url);
fs.mkdirSync(new URL('in/',root),{recursive:true});
fs.mkdirSync(new URL('out/',root),{recursive:true});
const inputDir=new URL('in/',root).pathname.replace(/^\//,'');
const outputDir=new URL('out/',root).pathname.replace(/^\//,'');
// Execute the submitted source; substitute only sandbox mount paths for local D: paths.
const source=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8');
fs.writeFileSync(new URL('runner.mjs',root),source.replace("'/input/'",JSON.stringify(inputDir)).replace("'/output/'",JSON.stringify(outputDir)));
const fixtures=[['header','h\n','h\n'],['empty','','\n'],['order','h\na\nb\na\nc\nb\n','h\na\nb\nc\n'],['no final LF','h\na\nb\na','h\na\nb\n'],['blank rows','h\n\n\na\n\n','h\n\na\n'],['header as data','h\nh\nx\nh\n','h\nh\nx\n'],['literal rows','a,b\nx,y\nx, y\nx,y\n','a,b\nx,y\nx, y\n'],['CRLF','h\r\na\r\na\r\n','h\r\na\r\n'],['unicode','h\n\u4e2d,\ud83d\ude00\n\u4e2d,\ud83d\ude00\n','h\n\u4e2d,\ud83d\ude00\n']];
function run(input,expected,envId=false){fs.writeFileSync(new URL('in/case.in',root),input);const t=performance.now();const p=spawnSync(process.execPath,[new URL('runner.mjs',root).pathname.replace(/^\//,''),...(envId?[]:['case'])],{env:{...process.env,INPUT_ID:'case'},encoding:'utf8'});assert.equal(p.status,0,p.stderr);const elapsed=performance.now()-t;assert.equal(fs.readFileSync(new URL('out/case.out',root),'utf8'),expected);return elapsed;}
for(const [name,input,expected] of fixtures)run(input,expected);
let seed=12345;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
for(let k=0;k<30;k++){const data=Array.from({length:500},()=>['','a','a,b',' a','a ','"a,b"','\u4e2d'][random()%7]);const expected=['header',...data.filter((v,i)=>data.indexOf(v)===i)].join('\n')+'\n';run(['header',...data].join('\n')+'\n',expected,k===0);}
const n=500000,unique=10000;
const data=Array.from({length:n},(_,i)=>(i%unique)+',payload');
const input='id,value\n'+data.join('\n')+'\n';
const expected='id,value\n'+data.slice(0,unique).join('\n')+'\n';
const timings=Array.from({length:3},()=>run(input,expected));
// Check the actual artifact writer as well, changing only its sandbox output path.
const artifactPath=new URL('entry.txt',root).pathname.replace(/^\//,'');
fs.writeFileSync(new URL('./.tmp-wrapper.ts',import.meta.url),fs.readFileSync('main.ts','utf8').replace("'/output/entry.txt'",JSON.stringify(artifactPath)));
const wrapper=spawnSync(process.execPath,['.tmp-wrapper.ts'],{encoding:'utf8'});assert.equal(wrapper.status,0,wrapper.stderr);assert.equal(fs.readFileSync(artifactPath,'utf8'),source);assert(source.length<=1000);
const result={passed:fixtures.length+30+1,input_rows:n,unique_data_rows:unique,input_bytes:Buffer.byteLength(input),wall_ms_including_node_startup:timings.map(x=>+x.toFixed(2)),source_chars:source.length,node:process.version};
fs.writeFileSync('evidence/selftest.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
