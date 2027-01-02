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
    const payload: { id: number, admin: boolean } = request.server.jwt.verify(sentToken)
    if (!payload.admin) {
      throw new AppException(401, 'Akses token tidak valid')
    }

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

  merchant: async (request: FastifyRequest) => {
    if (!request.headers.authorization) {
      throw new AppException(401, 'Akses token tidak ditemukan')
    }

    const sentHeaders = request.headers.authorization.split(' ')
    if (sentHeaders.length < 2) {
      throw new AppException(401, 'Akses token tidak ditemukan')
    }

    const sentToken = sentHeaders[1]
    const payload: { id: number, merchant: boolean } = request.server.jwt.verify(sentToken)
    if (!payload.merchant) {
      throw new AppException(401, 'Akses token tidak valid')
    }

    const merchant = await db.merchant.findFirst({
      where: { id: payload.id },
      omit: {
        password: true,
      },
    })
    if (!merchant) {
      throw new AppException(404, 'Merchant tidak ditemukan')
    }

    request.merchant = merchant
  },
}

export default AuthMiddleware
