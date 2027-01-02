const MerchantSchema = {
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
        'districtId',
      ],
      properties: {
        name: { type: 'string' },
        username: { type: 'string' },
        password: { type: 'string' },
        confirmPassword: { type: 'string' },
        phone: { type: 'string' },
        address: { type: 'string' },
        mapsUrl: { type: ['string', 'null'], format: 'url' },
        districtId: { type: 'integer', minimum: 1 },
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
        'districtId',
      ],
      properties: {
        id: { type: 'integer', minimum: 1 },
        name: { type: 'string' },
        username: { type: 'string' },
        password: { type: 'string' },
        confirmPassword: { type: 'string' },
        phone: { type: 'string' },
        address: { type: 'string' },
        mapsUrl: { type: ['string', 'null'], format: 'url' },
        districtId: { type: 'integer', minimum: 1 },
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

export default MerchantSchema
