const assert=require('node:assert/strict');
require('../assets/radar.js');
const {advance,stops}=AstraRadar,M=60000;
function test(goal,config){
 const m={goal,running:true,sess:0,start:0,radar:{stops:stops(goal,config),index:0,ground:0}};
 const pause=t=>{m.sess+=t-m.start;m.running=false};
 return {m,step:t=>advance(m,t*M,pause),pause};
}
assert.equal(test(30,'').step(31),30*M);
assert.equal(test(60,'30:5').step(65),60*M);
const f=test(120,'60:10');
f.step(65);assert.equal(f.m.sess,60*M);assert.equal(f.m.running,false);
f.step(70);assert.equal(f.m.start,70*M);assert.equal(f.step(130),130*M);
assert.equal(test(120,'40:5,80:10').step(180),135*M);
const g=test(120,'60:10');g.pause(10*M);g.step(50);g.m.start=50*M;g.m.running=true;assert.equal(g.step(190),170*M);
assert.throws(()=>stops(120,'90:5,30:5'));
console.log('Radar OK');
