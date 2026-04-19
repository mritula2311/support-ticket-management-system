import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import app from '../src/app.js';
import Ticket from '../src/models/Ticket.js';
import Reassignment from '../src/models/Reassignment.js';
import { clearTestDB, connectTestDB, disconnectTestDB } from './helpers/test-db.js';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-value';

let customerToken;
let agentOneToken;
let agentTwoToken;
let agentOneId;
let agentTwoId;

const registerAndGetToken = async ({ name, email, password, role }) => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({ name, email, password, role });

  assert.equal(response.status, 201);
  assert.ok(response.body.token);
  return response.body;
};

test.before(async () => {
  await connectTestDB();

  const customer = await registerAndGetToken({
    name: 'Customer One',
    email: 'customer@example.com',
    password: 'Password123!',
    role: 'CUSTOMER',
  });

  const agentOne = await registerAndGetToken({
    name: 'Agent One',
    email: 'agent1@example.com',
    password: 'Password123!',
    role: 'AGENT',
  });

  const agentTwo = await registerAndGetToken({
    name: 'Agent Two',
    email: 'agent2@example.com',
    password: 'Password123!',
    role: 'AGENT',
  });

  customerToken = customer.token;
  agentOneToken = agentOne.token;
  agentTwoToken = agentTwo.token;
  agentOneId = agentOne._id;
  agentTwoId = agentTwo._id;
});

test.beforeEach(async () => {
  await clearTestDB();

  await registerAndGetToken({
    name: 'Customer One',
    email: 'customer@example.com',
    password: 'Password123!',
    role: 'CUSTOMER',
  });

  const agentOne = await registerAndGetToken({
    name: 'Agent One',
    email: 'agent1@example.com',
    password: 'Password123!',
    role: 'AGENT',
  });

  const agentTwo = await registerAndGetToken({
    name: 'Agent Two',
    email: 'agent2@example.com',
    password: 'Password123!',
    role: 'AGENT',
  });

  agentOneId = agentOne._id;
  agentTwoId = agentTwo._id;

  const loginCustomer = await request(app)
    .post('/api/auth/login')
    .send({ email: 'customer@example.com', password: 'Password123!' });
  customerToken = loginCustomer.body.token;

  const loginAgentOne = await request(app)
    .post('/api/auth/login')
    .send({ email: 'agent1@example.com', password: 'Password123!' });
  agentOneToken = loginAgentOne.body.token;

  const loginAgentTwo = await request(app)
    .post('/api/auth/login')
    .send({ email: 'agent2@example.com', password: 'Password123!' });
  agentTwoToken = loginAgentTwo.body.token;
});

test.after(async () => {
  await disconnectTestDB();
});

test('customer can create a ticket and list own tickets with pagination', async () => {
  const createResponse = await request(app)
    .post('/api/tickets')
    .set('Authorization', `Bearer ${customerToken}`)
    .send({
      title: 'Payment gateway outage',
      description: 'Unable to process payments for premium plan subscriptions.',
    });

  assert.equal(createResponse.status, 201);
  assert.equal(createResponse.body.status, 'OPEN');

  const listResponse = await request(app)
    .get('/api/tickets/my?page=1&limit=5&status=OPEN&search=payment')
    .set('Authorization', `Bearer ${customerToken}`);

  assert.equal(listResponse.status, 200);
  assert.ok(Array.isArray(listResponse.body.items));
  assert.equal(listResponse.body.pagination.page, 1);
  assert.equal(listResponse.body.pagination.limit, 5);
  assert.equal(listResponse.body.pagination.totalItems, 1);
  assert.equal(listResponse.body.items[0].title, 'Payment gateway outage');
});

test('only assigned agent can update ticket status', async () => {
  const createResponse = await request(app)
    .post('/api/tickets')
    .set('Authorization', `Bearer ${customerToken}`)
    .send({
      title: 'SLA breach warning',
      description: 'A priority issue needs immediate attention from an agent.',
    });

  const ticketId = createResponse.body._id;

  await Ticket.findByIdAndUpdate(ticketId, { assignedAgentId: agentOneId });

  const forbiddenUpdate = await request(app)
    .patch(`/api/tickets/${ticketId}/status`)
    .set('Authorization', `Bearer ${agentTwoToken}`)
    .send({ status: 'IN_PROGRESS' });

  assert.equal(forbiddenUpdate.status, 403);

  const validUpdate = await request(app)
    .patch(`/api/tickets/${ticketId}/status`)
    .set('Authorization', `Bearer ${agentOneToken}`)
    .send({ status: 'IN_PROGRESS' });

  assert.equal(validUpdate.status, 200);
  assert.equal(validUpdate.body.status, 'IN_PROGRESS');
});

test('ticket can be reassigned once and second reassignment is rejected', async () => {
  const createResponse = await request(app)
    .post('/api/tickets')
    .set('Authorization', `Bearer ${customerToken}`)
    .send({
      title: 'Escalation required',
      description: 'Escalate this issue to another support agent once.',
    });

  const ticketId = createResponse.body._id;

  await Ticket.findByIdAndUpdate(ticketId, { assignedAgentId: agentOneId });

  const firstReassign = await request(app)
    .patch(`/api/tickets/${ticketId}/reassign`)
    .set('Authorization', `Bearer ${agentOneToken}`)
    .send({ toAgentId: agentTwoId });

  assert.equal(firstReassign.status, 200);
  assert.equal(firstReassign.body.isReassigned, true);

  const reassignmentRows = await Reassignment.find({ ticketId });
  assert.equal(reassignmentRows.length, 1);

  const secondReassign = await request(app)
    .patch(`/api/tickets/${ticketId}/reassign`)
    .set('Authorization', `Bearer ${agentTwoToken}`)
    .send({ toAgentId: agentOneId });

  assert.equal(secondReassign.status, 400);
  assert.match(secondReassign.body.message, /already been reassigned/i);
});
