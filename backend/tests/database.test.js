require('dotenv').config();
const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Issue = require('../models/Issue');
const createApp = require('../app');
const uri = process.env.MONGODB_URI;

test('real MongoDB API CRUD in a temporary isolated database', {skip: !uri && 'Set MONGODB_URI in backend/.env first.'}, async () => {
  const dbName = 'devtrack_test_' + Date.now();
  let server;
  try {
    await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS:10000 });
    server = createApp(Issue).listen(0,'127.0.0.1');
    await new Promise(resolve => server.once('listening',resolve));
    const url = 'http://127.0.0.1:' + server.address().port + '/api/issues';
    const payload = {title:'Database test',description:'Temporary test record',priority:'High',status:'Open'};
    const response = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    assert.equal(response.status,201);
    const created = await response.json();
    assert.equal((await Issue.findById(created._id)).title,payload.title);
    const update = await fetch(url+'/'+created._id,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,status:'Resolved'})});
    assert.equal(update.status,200);
    assert.equal((await Issue.findById(created._id)).status,'Resolved');
    assert.equal((await fetch(url+'/'+created._id,{method:'DELETE'})).status,204);
    assert.equal(await Issue.findById(created._id),null);
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    try { if (mongoose.connection.readyState === 1 && mongoose.connection.name === dbName) await mongoose.connection.dropDatabase(); }
    finally { await mongoose.disconnect(); }
  }
});
