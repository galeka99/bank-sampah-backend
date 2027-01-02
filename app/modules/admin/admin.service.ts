import AppException from '@/exceptions/app_exception'
import { AdminLoginBody, CreateAdminBody, ListAdminQuery, UpdateAdminBody } from '@/modules/admin/admin.interface'
import Hash from '@/utils/hash'
import Pagination from '@/utils/pagination'
import db from '@db/prisma'
import { JWT } from '@fastify/jwt'
import { FastifyRequest } from 'fastify'

const AdminService = {
  login: async (data: AdminLoginBody, jwt: JWT) => {
    const { username, password } = data

    const admin = await db.admin.findFirst({
      where: { username },
    })
    if (!admin) {
      throw new AppException(404, 'Username tidak terdaftar')
    }
    if (!Hash.checkHash(password, admin.password)) {
      throw new AppException(400, 'Kata sandi salah')
    }

    const token = jwt.sign({ id: admin.id, admin: true })

    return token
  },

  list: async (request: FastifyRequest<{ Querystring: ListAdminQuery }>) => {
    const { page = 1, limit = 25 } = request.query
    const { where, orderBy } = Pagination.build(request, ['id', 'name', 'username', 'createdAt'])

    const datas = await db.admin.paginate({
      page,
      limit,
      where,
      omit: {
        password: true,
      },
      orderBy,
    })

    return datas
  },

  detail: async (id: number) => {
    const data = await db.admin.findFirst({
      where: {
        id,
      },
      omit: {
        password: true,
      },
    })
    if (!data) {
      throw new AppException(404, 'Admin tidak ditemukan')
    }

    return data
  },

  create: async (data: CreateAdminBody) => {
    const { name, username, password, confirmPassword } = data

    if (password !== confirmPassword) {
      throw new AppException(400, 'Konfirmasi kata sandi tidak valid')
    }

    const foundUser = await db.admin.findFirst({
      where: { username }
    })
    if (foundUser) {
      throw new AppException(400, 'Username telah digunakan')
    }

    const admin = await db.admin.create({
      data: {
        name,
        username,
        password: Hash.createHash(password),
      },
      omit: {
        password: true,
      },
    })

    return admin
  },

  update: async (data: UpdateAdminBody) => {
    const { id, name, username, password, confirmPassword } = data

    let newPassword
    if (password && confirmPassword) {
      if (password !== confirmPassword) {
        throw new AppException(400, 'Konfirmasi kata sandi tidak valid')
      }

      newPassword = Hash.createHash(password)
    }

    const foundUser = await db.admin.findFirst({
      where: {
        id: { not: id },
        username,
      }
    })
    if (foundUser) {
      throw new AppException(400, 'Username telah digunakan')
    }

    const admin = await db.admin.findFirst({
      where: { id },
    })
    if (!admin) {
      throw new AppException(400, 'Admin tidak ditemukan')
    }

    const adminUpdated = await db.admin.update({
      where: {
        id: admin.id,
      },
      data: {
        name,
        username,
        password: newPassword ?? admin.password,
      },
      omit: {
        password: true,
      },
    })

    return adminUpdated
  },

  delete: async (id: number) => {
    const admin = await db.admin.findFirst({
      where: { id }
    })
    if (!admin) {
      throw new AppException(404, 'Admin tidak ditemukan')
    }

    await db.admin.delete({
      where: {
        id: admin.id,
      },
    })

    return null
  },
}

export default AdminService
