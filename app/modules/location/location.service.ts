import db from '@db/prisma'
import { GetCityParam, GetDistrictParam } from '@/modules/location/location.interface'

const LocationService = {
  getProvinces: async () => {
    const provinces = await db.province.findMany()

    return provinces
  },

  getCities: async (data: GetCityParam) => {
    const cities = await db.city.findMany({
      where: {
        provinceId: data.provinceId,
      },
    })

    return cities
  },

  getDistricts: async (data: GetDistrictParam) => {
    const districts = await db.district.findMany({
      where: {
        city: {
          id: data.cityId,
          provinceId: data.provinceId,
        },
      },
    })

    return districts
  },
}

export default LocationService
