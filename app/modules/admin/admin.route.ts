import { FastifyInstance } from 'fastify'
import AuthMiddleware from '@/middlewares/auth.middleware'
import { AdminLoginBody } from '@/modules/admin/admin.interface'
import AdminSchema from '@/modules/admin/admin.schema'
import AdminController from '@/modules/admin/admin.controller'

export default function (app: FastifyInstance) {
  app.post<{ Body: AdminLoginBody }>(
    '/login',
    { schema: AdminSchema.login },
    AdminController.login,
  )
  app.get(
    '/self',
    { preHandler: AuthMiddleware.admin },
    AdminController.self,
  )
}
