import assert from 'node:assert/strict';
import plugin from './main.js';
const commands = {}, files = new Map(), opened = [];
await plugin.activate({commands:{register:c=>commands[c.id]=c},notes:{
  read:p=>files.get(p)??null,
  create:(p,v)=>{assert(!files.has(p));files.set(p,v)},
  open:p=>opened.push(p)
}});
for(const id of ['today','yesterday','tomorrow','today']) await commands[id].run();
assert.equal(files.size,3);
assert.equal(opened[0],opened[3]);
assert.match(opened[0],/^Daily\/\d{4}-\d\d-\d\d\.md$/);
