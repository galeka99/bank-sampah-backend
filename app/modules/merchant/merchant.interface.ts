export interface MerchantLoginBody {
  username: string
  password: string
}

export interface ListMerchantQuery {
  page?: number
  limit?: number
  filterKeys?: string
  filterOperators?: string
  filterValues?: string
  orderBy?: string
}

export interface DetailMerchantParam {
  id: number
}

export interface CreateMerchantBody {
  name: string
  username: string
  password: string
  confirmPassword: string
  phone?: string | null
  address?: string | null
  mapsUrl?: string | null
  districtId: number
}

export interface UpdateMerchantBody extends Omit<CreateMerchantBody, 'password' | 'confirmPassword'> {
  id: number
  password?: string
  confirmPassword?: string
}

export interface DeleteMerchantParam {
  id: number
}
