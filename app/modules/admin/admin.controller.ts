import { FastifyReply, FastifyRequest } from 'fastify'
import { AdminLoginBody, CreateAdminBody, DeleteAdminParam, DetailAdminParam, ListAdminQuery, UpdateAdminBody } from '@/modules/admin/admin.interface'
import AdminService from '@/modules/admin/admin.service'

const AdminController = {
  login: async (request: FastifyRequest<{ Body: AdminLoginBody }>, reply: FastifyReply) => {
    const token = await AdminService.login(request.body, request.server.jwt)

    return reply.json(token)
  },

  self: (request: FastifyRequest, reply: FastifyReply) => {
    return reply.json(request.admin)
  },

  list: async (request: FastifyRequest<{ Querystring: ListAdminQuery }>, reply: FastifyReply) => {
    const datas = await AdminService.list(request)

    return reply.json(datas)
  },

  detail: async (request: FastifyRequest<{ Params: DetailAdminParam }>, reply: FastifyReply) => {
    const data = await AdminService.detail(request.params.id)

    return reply.json(data)
  },

  create: async (request: FastifyRequest<{ Body: CreateAdminBody }>, reply: FastifyReply) => {
    const data = await AdminService.create(request.body)

    return reply.json(data)
  },

  update: async (request: FastifyRequest<{ Body: UpdateAdminBody }>, reply: FastifyReply) => {
    const data = await AdminService.update(request.body)

    return reply.json(data)
  },

  delete: async (request: FastifyRequest<{ Params: DeleteAdminParam }>, reply: FastifyReply) => {
    const data = await AdminService.delete(request.params.id)

    return reply.json(data)
  },
}

export default AdminController
