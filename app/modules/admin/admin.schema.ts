const AdminSchema = {
  login: {
    body: {
      type: 'object',
      required: ['username', 'password'],
      properties: {
        username: { type: 'string' },
        password: { type: 'string' },
      },
    },
  },
  list: {
    querystring: {
      type: 'object',
      properties: {
        page: { type: 'integer', minimum: 1 },
        limit: { type: 'integer', minimum: 1 },
        filterKeys: { type: 'string' },
        filterOperators: { type: 'string' },
        filterValues: { type: 'string' },
      },
    },
  },
  detail: {
    params: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'integer', minimum: 1 },
      },
    },
  },
  create: {
    body: {
      type: 'object',
      required: [
        'name',
        'username',
        'password',
        'confirmPassword',
      ],
      properties: {
        name: { type: 'string' },
        username: { type: 'string' },
        password: { type: 'string' },
        confirmPassword: { type: 'string' },
      },
    },
  },
  update: {
    body: {
      type: 'object',
      required: [
        'id',
        'name',
        'username',
      ],
      properties: {
        id: { type: 'integer', minimum: 1 },
        name: { type: 'string' },
        username: { type: 'string' },
        password: { type: 'string' },
        confirmPassword: { type: 'string' },
      },
    },
  },
  delete: {
    params: {
      type: 'object',
      required: ['id'],
      properties: {
        id: { type: 'integer', minimum: 1 },
      },
    },
  },
}

export default AdminSchema
