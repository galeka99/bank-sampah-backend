import { FastifyInstance } from 'fastify'

import AdminRoutes from '@/modules/admin/admin.route'

export default function (app: FastifyInstance) {
  app.register(AdminRoutes, { prefix: '/admin' })
}
