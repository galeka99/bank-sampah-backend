import Hash from '@/utils/hash'
import Logger from '@/utils/logger'
import db from '@db/prisma'

export default async function () {
  await db.admin.create({
    data: {
      name: 'Administrator',
      username: 'admin',
      password: Hash.createHash('admin'),
    },
  })
  Logger.info('Admin created successfully.')
}
