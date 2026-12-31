import AppException from '@/exceptions/app_exception'
import { AdminLoginBody } from '@/modules/admin/admin.interface'
import Hash from '@/utils/hash'
import db from '@db/prisma'
import { JWT } from '@fastify/jwt'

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

    const token = jwt.sign({ id: admin.id })

    return token
  },
}

export default AdminService
