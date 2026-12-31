import { FastifyReply, FastifyRequest } from 'fastify'
import { AdminLoginBody } from '@/modules/admin/admin.interface'
import AdminService from '@/modules/admin/admin.service'

const AdminController = {
  login: async (request: FastifyRequest<{ Body: AdminLoginBody }>, reply: FastifyReply) => {
    const token = await AdminService.login(request.body, request.server.jwt)

    return reply.json(token)
  },

  self: (request: FastifyRequest, reply: FastifyReply) => {
    return reply.json(request.admin)
  },
}

export default AdminController
