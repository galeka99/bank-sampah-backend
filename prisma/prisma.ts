import { PrismaPg } from '@prisma/adapter-pg'
import { Prisma, PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'

dotenv.config()

type PaginateArgs<T> = Omit<Prisma.Args<T, 'findMany'>, 'skip' | 'take' | 'cursor'> & {
  page?: number
  limit?: number
}

type PaginateResult<T> = {
  limit: number
  count: number
  total: number
  page: number
  totalPage: number
  data: T[]
}

const connectionString = `${process.env.DATABASE_URL ?? ''}`
const adapter = new PrismaPg({ connectionString })
const db = (new PrismaClient({ adapter })).$extends({
  model: {
    $allModels: {
      async paginate<T, A extends PaginateArgs<T>>(this: T, { page = 1, limit = 25, ...args }: A): Promise<PaginateResult<Prisma.Result<T, A, 'findMany'>[number]>> {
        const context = Prisma.getExtensionContext(this) as any
        const queryArgs = args as Record<string, any>
        const skip = (page - 1) * limit

        const [data, total] = await Promise.all([
          context.findMany({
            ...args,
            orderBy: queryArgs.orderBy ?? { id: 'desc' },
            skip,
            take: limit,
          }),
          context.count({ where: queryArgs.where }),
        ])

        const totalPage = Math.ceil(total / limit)

        return {
          limit,
          count: data.length,
          total,
          page,
          totalPage: totalPage === 0 ? 1 : totalPage,
          data,
        }
      }
    },
  }
})

export default db
