import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const entries = readdirSync('plugins',{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort().map(id=>{
  const path = 'plugins/'+id+'/';
  const m = JSON.parse(readFileSync(path+'manifest.json','utf8'));
  assert.match(id,/^[a-z0-9-]{1,64}$/);
  assert(!['query','calendar','sketch'].includes(id));
  assert.equal(m.id,id);
  assert.equal(m.api,1);
  assert.match(m.version,/^\d+\.\d+\.\d+$/);
  for(const key of ['name','author','description']) assert(typeof m[key]==='string' && m[key].trim());
  assert(m.permissions.every(p=>['notes:read','notes:write','network'].includes(p)));
  for(const f of ['README.md','LICENSE']) assert(existsSync(path+f));
  const js = readFileSync(path+'main.js');
  assert(js.length && js.length<=1048576);
  return {manifest:m,sha256:createHash('sha256').update(js).digest('hex')};
});
writeFileSync('registry.json',JSON.stringify(entries,null,2)+'\n');
