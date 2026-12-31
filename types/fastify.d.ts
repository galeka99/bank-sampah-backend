import { Prisma } from '@prisma/client'
import 'fastify'

declare module 'fastify' {
  interface FastifyRequest {
    admin?: Prisma.AdminGetPayload<{
      omit: {
        password: true,
      },
    }> | null | undefined
  }

  interface FastifyReply {
    json: (data?: object | string | number | boolean | null, status?: number, code?: string | null, message?: string | null) => void
  }
}
