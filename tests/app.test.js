process.env.NODE_ENV = 'test';
const request = require('supertest');
const app = require('../app');

describe('Sports Scheduler HTTP checks', () => {
  test('home page returns 200', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.text).toContain('Organise your next game');
  });
  test('health endpoint returns ok', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
  test('unknown page returns 404', async () => {
    const response = await request(app).get('/not-a-real-page');
    expect(response.status).toBe(404);
  });
});
