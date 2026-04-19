import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ALLOWED_STATUSES,
  applyTicketFilters,
  formatPaginatedResponse,
  parseTicketQuery,
} from '../src/utils/ticket-query.utils.js';
import { validateTicketInput } from '../src/utils/ticket-validation.utils.js';

test('parseTicketQuery returns defaults when query is empty', () => {
  const parsed = parseTicketQuery({});

  assert.equal(parsed.page, 1);
  assert.equal(parsed.limit, 10);
  assert.equal(parsed.skip, 0);
  assert.deepEqual(parsed.filters, { status: null, search: '' });
  assert.deepEqual(parsed.sort, { createdAt: -1 });
});

test('parseTicketQuery sanitizes invalid values and enforces max limit', () => {
  const parsed = parseTicketQuery({
    page: '-5',
    limit: '500',
    status: 'INVALID',
    search: '  payment failed  ',
    sortBy: 'title',
    sortOrder: 'asc',
  });

  assert.equal(parsed.page, 1);
  assert.equal(parsed.limit, 50);
  assert.equal(parsed.skip, 0);
  assert.equal(parsed.filters.status, null);
  assert.equal(parsed.filters.search, 'payment failed');
  assert.deepEqual(parsed.sort, { title: 1 });
});

test('parseTicketQuery keeps valid status values', () => {
  const parsed = parseTicketQuery({ status: 'OPEN' });
  assert.ok(ALLOWED_STATUSES.includes(parsed.filters.status));
});

test('applyTicketFilters combines base filters with status and search', () => {
  const parsed = parseTicketQuery({ status: 'RESOLVED', search: 'network timeout' });
  const filters = applyTicketFilters({ assignedAgentId: 'agent123' }, parsed);

  assert.equal(filters.assignedAgentId, 'agent123');
  assert.equal(filters.status, 'RESOLVED');
  assert.ok(Array.isArray(filters.$or));
  assert.equal(filters.$or.length, 2);
});

test('formatPaginatedResponse builds expected pagination metadata', () => {
  const parsed = parseTicketQuery({ page: '2', limit: '3' });
  const response = formatPaginatedResponse([{ id: 1 }], 8, parsed);

  assert.equal(response.items.length, 1);
  assert.equal(response.pagination.page, 2);
  assert.equal(response.pagination.limit, 3);
  assert.equal(response.pagination.totalItems, 8);
  assert.equal(response.pagination.totalPages, 3);
});

test('validateTicketInput enforces title and description length constraints', () => {
  assert.equal(validateTicketInput({ title: 'abc', description: 'long enough description' }), 'Title must be between 5 and 120 characters');
  assert.equal(validateTicketInput({ title: 'Valid title', description: 'short' }), 'Description must be between 10 and 2000 characters');
  assert.equal(validateTicketInput({ title: 'Valid title', description: 'This description is long enough.' }), null);
});
