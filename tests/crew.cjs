// Exercise the same decoder used in the browser without WebGL or a network.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const self = {location: {href: 'https://example.org/estudos/assets/companion-mesh.js'}};
const worker = fs.readFileSync('assets/companion-mesh.js', 'utf8');
const fetch = async url => new Response(fs.readFileSync(url.pathname.slice('/estudos/'.length)));
vm.runInNewContext(worker, {self, fetch, URL, Response, DecompressionStream});
async function test(key) {
  const base = 'assets/crew/'+key;
  const png = fs.readFileSync(base+'.png');
  assert.equal(png.readUInt32BE(16), 1024);
  assert.equal(png.readUInt32BE(20), 1024);
  assert.equal(png[25], 6); // RGBA
  const video = fs.readFileSync(base+'.webm');
  assert.ok(video.includes('V_VP9'));
  let nodes;
  self.postMessage = value => {nodes=value;};
  await self.onmessage({data:key});
  assert.ok(Array.isArray(nodes), nodes.error);
  assert.equal(nodes[0].name,key);
  for(const name of ['Nota','Livros','Fogo','Fogo alto','Aura'])
    assert.ok(nodes.some(n=>n.name===name && n.parts.length));
  const joints = new Set();
  for(const node of nodes) {
    for(const part of node.parts){
      const [points,,colors] = part.attributes;
      assert.equal(points.length/3,colors.length/4);
      assert.ok(points.every(Number.isFinite));
      assert.equal(part.faces.length%3,0);
      assert.ok(part.faces.every(i=>i<points.length/3));
      if(part.material===2)
        for(let i=3;i<colors.length;i+=4)joints.add(colors[i]&15);
    }
  }
  for(const id of [1,2,3,6,7])assert.ok(joints.has(id),key+' '+id);
  if(key==='nox'||key==='lumi')assert.ok(joints.has(4));
  if(key==='pixel')assert.ok(joints.has(5));
  console.log(key,'OK');
}
(async()=>{
 for(const key of ['pip','atlas','lumi','nox','pixel'])await test(key);
})().catch(e=>{console.error(e);process.exitCode=1;});
