const test = require('node:test');
const assert = require('node:assert/strict');
const createApp = require('../app');

// In-memory model double. These tests exercise HTTP, routes and controllers,
// but are NOT proof of MongoDB persistence.
test('API workflow: health, CRUD, errors and unavailable database', async () => {
  const records = new Map();
  const id = '0123456789abcdef01234567';
  let connected = true;
  const Issue = {
    find: () => ({ sort: async () => [...records.values()] }),
    findById: async key => records.get(key) || null,
    create: async data => { const result = {_id:id,...data}; records.set(id,result); return result; },
    findByIdAndUpdate: async (key, data) => {
      if (!records.has(key)) return null;
      const result = {_id:key,...data}; records.set(key,result); return result;
    },
    findByIdAndDelete: async key => { const item = records.get(key); records.delete(key); return item || null; }
  };
  const server = createApp(Issue,{isConnected:()=>connected}).listen(0,'127.0.0.1');
  await new Promise(resolve => server.once('listening',resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/api';
  const request = (path,method='GET',body) => fetch(base + path,{method,...(body === undefined ? {} : { headers:{'Content-Type':'application/json'},body:typeof body==='string'?body:JSON.stringify(body) })});
  const payload = {title:'Timeout',description:'Request times out',priority:'High',status:'Open'};
  try {
    assert.equal((await request('/health')).status,200);
    assert.deepEqual(await (await request('/issues')).json(),[]);
    assert.equal((await request('/issues','POST',{})).status,400);
    assert.equal((await request('/issues','POST','{oops')).status,400);
    assert.equal((await request('/issues/bad')).status,400);
    const created = await request('/issues','POST',payload);
    assert.equal(created.status,201);
    assert.equal((await created.json())._id,id);
    assert.equal((await (await request('/issues')).json()).length,1);
    assert.equal((await (await request('/issues/'+id)).json()).title,payload.title);
    const updated = await request('/issues/'+id,'PUT',{...payload,status:'Resolved'});
    assert.equal(updated.status,200);
    assert.equal((await updated.json()).status,'Resolved');
    assert.equal((await request('/issues/'+id,'DELETE')).status,204);
    assert.equal((await request('/issues/'+id)).status,404);
    assert.equal((await request('/issues/'+id,'DELETE')).status,404);
    assert.equal((await request('/missing')).status,404);
    connected = false;
    assert.equal((await request('/health')).status,503);
    assert.equal((await request('/issues')).status,503);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
