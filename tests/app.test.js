const request = require('supertest');
const { test } = require('node:test');
const assert = require('node:assert');

const app = require('../src/app');

test('Homepage should return welcome message', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(
        response.text,
        'Welcome to Jenkins CI/CD Pipeline Project! - Auto Build Test'
    );
});

test('Health endpoint should return UP status', async () => {
    const response = await request(app).get('/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'UP');
});
