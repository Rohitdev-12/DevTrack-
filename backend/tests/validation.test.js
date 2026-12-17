const test = require('node:test');
const assert = require('node:assert/strict');
const { validateIssue, validateId } = require('../utils/validation');

test('trims input and sets defaults', () => {
  assert.deepEqual(validateIssue({title:'  Bug  ',description:'  Details  '}), {title:'Bug',description:'Details',priority:'Medium',status:'Open'});
});
test('rejects unknown fields', () => {
  assert.throws(() => validateIssue({title:'A',description:'B',admin:true}), {status:400});
});
test('rejects missing, whitespace-only, oversized or non-string fields', () => {
  for (const body of [null, [], {}, {title:' ',description:'a'}, {title:'a',description:''}, {title:'a'.repeat(101),description:'b'}, {title:'a',description:'b'.repeat(1001)}, {title:12,description:'a'}]) {
    assert.throws(() => validateIssue(body), {status:400});
  }
});
test('accepts valid enumerations and rejects invalid ones', () => {
  assert.equal(validateIssue({title:'A',description:'B',priority:'Critical',status:'Resolved'}).status,'Resolved');
  assert.throws(() => validateIssue({title:'a',description:'b',priority:'Urgent'}), {status:400});
  assert.throws(() => validateIssue({title:'a',description:'b',status:'Done'}), {status:400});
});
test('validates MongoDB ID format', () => {
  assert.equal(validateId('0123456789abcdef01234567'), '0123456789abcdef01234567');
  assert.throws(() => validateId('bad'), {status:400});
});
