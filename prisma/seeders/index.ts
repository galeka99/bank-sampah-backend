import Logger from '@/utils/logger'
import db from '@db/prisma'
import locationSeeder from '@db/seeders/location.seed'
import adminSeeder from '@db/seeders/admin.seed'

(async () => {
  Logger.info('Start seeding...')

  //====================== PUT SEED DATA BELOW ======================//
  await locationSeeder()
  await adminSeeder()
  //====================== PUT SEED DATA ABOVE ======================//

  Logger.info('Seeding finished.')
  await db.$disconnect()
  process.exit(0)
})()
