import Logger from '@/utils/logger'
import adminSeed from '@db/seeders/admin.seed'

(async () => {
  Logger.info('Start seeding...')

  //====================== PUT SEED DATA BELOW ======================//
  await adminSeed()
  //====================== PUT SEED DATA ABOVE ======================//

  Logger.info('Seeding finished.')
})()
