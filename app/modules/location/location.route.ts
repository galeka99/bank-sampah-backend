import { FastifyInstance } from 'fastify'
import { GetCityParam, GetDistrictParam } from '@/modules/location/location.interface'
import LocationSchema from '@/modules/location/location.schema'
import LocationController from '@/modules/location/location.controller'

export default function (app: FastifyInstance) {
  app.get('/', LocationController.getProvinces)
  app.get<{ Params: GetCityParam }>('/:provinceId', { schema: LocationSchema.getCities }, LocationController.getCities)
  app.get<{ Params: GetDistrictParam }>('/:provinceId/:cityId', { schema: LocationSchema.getDistricts }, LocationController.getDistricts)
}
