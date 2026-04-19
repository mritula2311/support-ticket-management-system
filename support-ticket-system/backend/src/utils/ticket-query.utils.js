const ALLOWED_STATUSES = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
const ALLOWED_SORT_FIELDS = ['createdAt', 'updatedAt', 'status', 'title'];

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export const parseTicketQuery = (query = {}) => {
  const page = Math.max(toInt(query.page, 1), 1);
  const limit = Math.min(Math.max(toInt(query.limit, 10), 1), 50);
  const skip = (page - 1) * limit;

  const status = ALLOWED_STATUSES.includes(query.status) ? query.status : null;
  const search = typeof query.search === 'string' ? query.search.trim() : '';

  const sortBy = ALLOWED_SORT_FIELDS.includes(query.sortBy) ? query.sortBy : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  return {
    page,
    limit,
    skip,
    filters: {
      status,
      search,
    },
    sort: {
      [sortBy]: sortOrder,
    },
  };
};

export const applyTicketFilters = (baseFilters, parsedQuery) => {
  const finalFilters = { ...baseFilters };

  if (parsedQuery.filters.status) {
    finalFilters.status = parsedQuery.filters.status;
  }

  if (parsedQuery.filters.search) {
    finalFilters.$or = [
      { title: { $regex: parsedQuery.filters.search, $options: 'i' } },
      { description: { $regex: parsedQuery.filters.search, $options: 'i' } },
    ];
  }

  return finalFilters;
};

export const formatPaginatedResponse = (items, totalItems, parsedQuery) => ({
  items,
  pagination: {
    page: parsedQuery.page,
    limit: parsedQuery.limit,
    totalItems,
    totalPages: Math.max(Math.ceil(totalItems / parsedQuery.limit), 1),
  },
});

export { ALLOWED_STATUSES };
