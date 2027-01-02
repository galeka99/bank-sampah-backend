import { Admin, Merchant } from '@prisma/client'
import 'fastify'

declare module 'fastify' {
  interface FastifyRequest {
    admin?: Omit<Admin, 'password'> | null | undefined
    merchant?: Omit<Merchant, 'password'> | null | undefined
  }

  interface FastifyReply {
    json: (data?: object | string | number | boolean | null, status?: number, code?: string | null, message?: string | null) => void
  }
}
