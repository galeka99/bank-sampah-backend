import { FastifyInstance } from 'fastify'
import AuthMiddleware from '@/middlewares/auth.middleware'
import { AdminLoginBody, CreateAdminBody, DeleteAdminParam, DetailAdminParam, ListAdminQuery, UpdateAdminBody } from '@/modules/admin/admin.interface'
import AdminSchema from '@/modules/admin/admin.schema'
import AdminController from '@/modules/admin/admin.controller'

export default function (app: FastifyInstance) {
  app.register(function (app: FastifyInstance) {
    app.get(
      '/',
      { preHandler: AuthMiddleware.admin },
      AdminController.self,
    )
    app.post<{ Body: AdminLoginBody }>(
      '/',
      { schema: AdminSchema.login },
      AdminController.login,
    )
  }, { prefix: '/auth' })

  app.get<{ Querystring: ListAdminQuery }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: AdminSchema.list },
    AdminController.list,
  )
  app.get<{ Params: DetailAdminParam }>(
    '/:id',
    { preHandler: AuthMiddleware.admin, schema: AdminSchema.detail },
    AdminController.detail,
  )
  app.post<{ Body: CreateAdminBody }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: AdminSchema.create },
    AdminController.create,
  )
  app.put<{ Body: UpdateAdminBody }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: AdminSchema.update },
    AdminController.update,
  )
  app.delete<{ Params: DeleteAdminParam }>(
    '/:id',
    { preHandler: AuthMiddleware.admin, schema: AdminSchema.delete },
    AdminController.delete,
  )
}
