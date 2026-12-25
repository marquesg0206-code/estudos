const fs=require('node:fs'),assert=require('node:assert/strict');
const sw=fs.readFileSync('sw.js','utf8');
const shell=new Function(sw.slice(0,sw.indexOf('self.addEventListener'))+'return SHELL')();
for(const path of shell)assert.ok(fs.existsSync(path),path);
const html=fs.readFileSync('index.html','utf8');
for(const [,file] of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g))assert.ok(shell.includes('./'+file),file);
assert.equal(shell.length,new Set(shell).size);
console.log(shell.length,'arquivos offline verificados');
