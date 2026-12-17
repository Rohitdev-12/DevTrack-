import { test } from 'node:test';
import assert from 'node:assert/strict';
import { issueStats, filterIssues } from '../src/issueUtils.js';
const items = [
  {title:'API timeout',description:'Network',status:'Open',priority:'High'},
  {title:'UI issue',description:'API label',status:'Resolved',priority:'Low'},
  {title:'Missing validation',description:'Form',status:'In Progress',priority:'High'}
];
test('counts all statuses from current issues',()=>assert.deepEqual(issueStats(items),{total:3,open:1,progress:1,resolved:1}));
test('combines case-insensitive search and two filters',()=>{
  assert.equal(filterIssues(items,' API ','All','All').length,2);
  assert.equal(filterIssues(items,'API','Open','High').length,1);
  assert.equal(filterIssues(items,'API','Resolved','High').length,0);
  assert.equal(filterIssues(items,'','All','All').length,3);
});
test('handles an empty issue list',()=>{
  assert.deepEqual(filterIssues([], '', 'All', 'All'), []);
  assert.deepEqual(issueStats([]), {total:0,open:0,progress:0,resolved:0});
});
test('searches descriptions case-insensitively',()=>{
  const matches = filterIssues(items, 'network', 'All', 'All');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].title, 'API timeout');
});
test('returns no issues when filters have no matches',()=>{
  assert.deepEqual(filterIssues(items, 'missing', 'Resolved', 'Low'), []);
});
test('updates status statistics after an issue changes to resolved',()=>{
  const updatedItems = items.map(item =>
    item.title === 'API timeout' ? {...item, status:'Resolved'} : item
  );
  assert.deepEqual(issueStats(updatedItems), {total:3,open:0,progress:1,resolved:2});
});
