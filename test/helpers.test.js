const test = require('node:test');
const assert = require('node:assert/strict');
const { formatWaNumber, verifyBearerToken, nextBackoffMs } = require('../lib/helpers');

test('formatWaNumber converts leading 0 to 62 and appends @c.us', () => {
    assert.equal(formatWaNumber('0812-3456-7890'), '6281234567890@c.us');
    assert.equal(formatWaNumber('+62 812 3456 7890'), '6281234567890@c.us');
});

test('verifyBearerToken validates exact Bearer token', () => {
    assert.equal(verifyBearerToken('Bearer super-secret', 'super-secret'), true);
    assert.equal(verifyBearerToken('Bearer wrong-secret', 'super-secret'), false);
    assert.equal(verifyBearerToken('Bearer short', 'super-secret'), false);
    assert.equal(verifyBearerToken('Basic super-secret', 'super-secret'), false);
    assert.equal(verifyBearerToken(undefined, 'super-secret'), false);
    assert.equal(verifyBearerToken('Bearer ', ''), false);
});

test('nextBackoffMs grows exponentially and caps at maxMs', () => {
    assert.equal(nextBackoffMs(0), 5000);
    assert.equal(nextBackoffMs(1), 10000);
    assert.equal(nextBackoffMs(2), 20000);
    assert.equal(nextBackoffMs(3), 40000);
    assert.equal(nextBackoffMs(4), 60000);
    assert.equal(nextBackoffMs(10), 60000);
});
