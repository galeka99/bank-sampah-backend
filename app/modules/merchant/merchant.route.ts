import { FastifyInstance } from 'fastify'
import AuthMiddleware from '@/middlewares/auth.middleware'
import { MerchantLoginBody, ListMerchantQuery, DetailMerchantParam, CreateMerchantBody, UpdateMerchantBody, DeleteMerchantParam } from '@/modules/merchant/merchant.interface'
import MerchantSchema from '@/modules/merchant/merchant.schema'
import MerchantController from '@/modules/merchant/merchant.controller'

export default function (app: FastifyInstance) {
  app.register(function (app: FastifyInstance) {
    app.get(
      '/',
      { preHandler: AuthMiddleware.merchant },
      MerchantController.self,
    )
    app.post<{ Body: MerchantLoginBody }>(
      '/',
      { schema: MerchantSchema.login },
      MerchantController.login,
    )
  }, { prefix: '/auth' })

  app.get<{ Querystring: ListMerchantQuery }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: MerchantSchema.list },
    MerchantController.list,
  )
  app.get<{ Params: DetailMerchantParam }>(
    '/:id',
    { preHandler: AuthMiddleware.admin, schema: MerchantSchema.detail },
    MerchantController.detail,
  )
  app.post<{ Body: CreateMerchantBody }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: MerchantSchema.create },
    MerchantController.create,
  )
  app.put<{ Body: UpdateMerchantBody }>(
    '/',
    { preHandler: AuthMiddleware.admin, schema: MerchantSchema.update },
    MerchantController.update,
  )
  app.delete<{ Params: DeleteMerchantParam }>(
    '/:id',
    { preHandler: AuthMiddleware.admin, schema: MerchantSchema.delete },
    MerchantController.delete,
  )
}
