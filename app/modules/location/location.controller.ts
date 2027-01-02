import { FastifyReply, FastifyRequest } from 'fastify'
import { GetCityParam, GetDistrictParam } from '@/modules/location/location.interface'
import LocationService from '@/modules/location/location.service'

const LocationController = {
  getProvinces: async (request: FastifyRequest, reply: FastifyReply) => {
    const datas = await LocationService.getProvinces()

    return reply.json(datas)
  },

  getCities: async (request: FastifyRequest<{ Params: GetCityParam }>, reply: FastifyReply) => {
    const datas = await LocationService.getCities(request.params)

    return reply.json(datas)
  },

  getDistricts: async (request: FastifyRequest<{ Params: GetDistrictParam }>, reply: FastifyReply) => {
    const datas = await LocationService.getDistricts(request.params)

    return reply.json(datas)
  },
}

export default LocationController
