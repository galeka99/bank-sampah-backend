const LocationSchema = {
  getCities: {
    params: {
      type: 'object',
      required: ['provinceId'],
      properties: {
        provinceId: { type: 'integer', minimum: 1 },
      },
    },
  },
  getDistricts: {
    params: {
      type: 'object',
      required: ['provinceId', 'cityId'],
      properties: {
        provinceId: { type: 'integer', minimum: 1 },
        cityId: { type: 'integer', minimum: 1 },
      },
    },
  },
}

export default LocationSchema
