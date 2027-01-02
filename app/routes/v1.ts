import { FastifyInstance } from 'fastify'

import LocationRoutes from '@/modules/location/location.route'
import AdminRoutes from '@/modules/admin/admin.route'
import MerchantRoutes from '@/modules/merchant/merchant.route'

export default function (app: FastifyInstance) {
  app.register(LocationRoutes, { prefix: '/location' })
  app.register(AdminRoutes, { prefix: '/admin' })
  app.register(MerchantRoutes, { prefix: '/merchant' })
}
