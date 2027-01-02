import { FastifyRequest, FastifyReply } from 'fastify'
import { MerchantLoginBody, ListMerchantQuery, DetailMerchantParam, CreateMerchantBody, UpdateMerchantBody, DeleteMerchantParam } from '@/modules/merchant/merchant.interface'
import MerchantService from '@/modules/merchant/merchant.service'

const MerchantController = {
  login: async (request: FastifyRequest<{ Body: MerchantLoginBody }>, reply: FastifyReply) => {
    const token = await MerchantService.login(request.body, request.server.jwt)

    return reply.json(token)
  },

  self: (request: FastifyRequest, reply: FastifyReply) => {
    return reply.json(request.merchant)
  },

  list: async (request: FastifyRequest<{ Querystring: ListMerchantQuery }>, reply: FastifyReply) => {
    const datas = await MerchantService.list(request)

    return reply.json(datas)
  },

  detail: async (request: FastifyRequest<{ Params: DetailMerchantParam }>, reply: FastifyReply) => {
    const data = await MerchantService.detail(request.params.id)

    return reply.json(data)
  },

  create: async (request: FastifyRequest<{ Body: CreateMerchantBody }>, reply: FastifyReply) => {
    const data = await MerchantService.create(request.body)

    return reply.json(data)
  },

  update: async (request: FastifyRequest<{ Body: UpdateMerchantBody }>, reply: FastifyReply) => {
    const data = await MerchantService.update(request.body)

    return reply.json(data)
  },

  delete: async (request: FastifyRequest<{ Params: DeleteMerchantParam }>, reply: FastifyReply) => {
    const data = await MerchantService.delete(request.params.id)

    return reply.json(data)
  },
}

export default MerchantController
