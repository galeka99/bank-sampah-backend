import AppException from '@/exceptions/app_exception'
import db from '@db/prisma'
import { FastifyRequest } from 'fastify'

const AuthMiddleware = {
  admin: async (request: FastifyRequest) => {
    if (!request.headers.authorization) {
      throw new AppException(401, 'Akses token tidak ditemukan')
    }

    const sentHeaders = request.headers.authorization.split(' ')
    if (sentHeaders.length < 2) {
      throw new AppException(401, 'Akses token tidak ditemukan')
    }

    const sentToken = sentHeaders[1]
    const payload: { id: number } = request.server.jwt.verify(sentToken)
    const admin = await db.admin.findFirst({
      where: { id: payload.id },
      omit: {
        password: true,
      },
    })
    if (!admin) {
      throw new AppException(404, 'Admin tidak ditemukan')
    }

    request.admin = admin
  },
}

export default AuthMiddleware
