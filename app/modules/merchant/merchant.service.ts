import db from '@db/prisma'
import { MerchantLoginBody, ListMerchantQuery, CreateMerchantBody, UpdateMerchantBody } from '@/modules/merchant/merchant.interface'
import { JWT } from '@fastify/jwt'
import AppException from '@/exceptions/app_exception'
import Hash from '@/utils/hash'
import { FastifyRequest } from 'fastify'
import Pagination from '@/utils/pagination'

const UserService = {
  login: async (data: MerchantLoginBody, jwt: JWT) => {
    const { username, password } = data

    const merchant = await db.merchant.findFirst({
      where: { username },
    })
    if (!merchant) {
      throw new AppException(404, 'Username tidak terdaftar')
    }
    if (!Hash.checkHash(password, merchant.password)) {
      throw new AppException(400, 'Kata sandi salah')
    }

    const token = jwt.sign({ id: merchant.id, merchant: true })

    return token
  },

  list: async (request: FastifyRequest<{ Querystring: ListMerchantQuery }>) => {
    const { page = 1, limit = 25 } = request.query
    const { where, orderBy } = Pagination.build(request, [
      'id',
      'name',
      'username',
      'phone',
      'address',
      'createdAt',
    ])

    const datas = await db.merchant.paginate({
      page,
      limit,
      where,
      include: {
        district: {
          include: {
            city: {
              include: {
                province: true,
              },
            },
          },
        },
      },
      omit: {
        password: true,
      },
      orderBy,
    })

    return datas
  },

  detail: async (id: number) => {
    const data = await db.merchant.findFirst({
      where: {
        id,
      },
      include: {
        district: {
          include: {
            city: {
              include: {
                province: true,
              },
            },
          },
        },
      },
      omit: {
        password: true,
      },
    })
    if (!data) {
      throw new AppException(404, 'Merchant tidak ditemukan')
    }

    return data
  },

  create: async (data: CreateMerchantBody) => {
    const {
      name,
      username,
      password,
      confirmPassword,
      phone,
      address,
      mapsUrl,
      districtId,
    } = data

    if (password !== confirmPassword) {
      throw new AppException(400, 'Konfirmasi kata sandi tidak valid')
    }

    const district = await db.district.findFirst({
      where: {
        id: districtId,
      },
    })
    if (!district) {
      throw new AppException(404, 'Wilayah tidak ditemukan')
    }

    const foundUser = await db.merchant.findFirst({
      where: { username }
    })
    if (foundUser) {
      throw new AppException(400, 'Username telah digunakan')
    }

    const merchant = await db.merchant.create({
      data: {
        name,
        username,
        password: Hash.createHash(password),
        phone,
        address,
        mapsUrl,
        districtId: district.id,
      },
      omit: {
        password: true,
      },
    })

    return merchant
  },

  update: async (data: UpdateMerchantBody) => {
    const {
      id,
      name,
      username,
      password,
      confirmPassword,
      phone,
      address,
      mapsUrl,
      districtId,
    } = data

    let newPassword
    if (password && confirmPassword) {
      if (password !== confirmPassword) {
        throw new AppException(400, 'Konfirmasi kata sandi tidak valid')
      }

      newPassword = Hash.createHash(password)
    }

    const foundUser = await db.merchant.findFirst({
      where: {
        id: { not: id },
        username,
      }
    })
    if (foundUser) {
      throw new AppException(400, 'Username telah digunakan')
    }

    const district = await db.district.findFirst({
      where: {
        id: districtId,
      },
    })
    if (!district) {
      throw new AppException(404, 'Wilayah tidak ditemukan')
    }

    const merchant = await db.merchant.findFirst({
      where: { id },
    })
    if (!merchant) {
      throw new AppException(400, 'Merchant tidak ditemukan')
    }

    const merchantUpdated = await db.merchant.update({
      where: {
        id: merchant.id,
      },
      data: {
        name,
        username,
        password: newPassword ?? merchant.password,
        phone,
        address,
        mapsUrl,
        districtId: district.id,
      },
      omit: {
        password: true,
      },
    })

    return merchantUpdated
  },

  delete: async (id: number) => {
    const merchant = await db.merchant.findFirst({
      where: { id }
    })
    if (!merchant) {
      throw new AppException(404, 'Merchant tidak ditemukan')
    }

    await db.merchant.delete({
      where: {
        id: merchant.id,
      },
    })

    return null
  },
}

export default UserService
