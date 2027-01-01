export interface AdminLoginBody {
  username: string
  password: string
}

export interface ListAdminQuery {
  page?: number
  limit?: number
  filterKeys?: string
  filterOperators?: string
  filterValues?: string
  orderBy?: string
}

export interface DetailAdminParam {
  id: number
}

export interface CreateAdminBody {
  name: string
  username: string
  password: string
  confirmPassword: string
}

export interface UpdateAdminBody extends Omit<CreateAdminBody, 'password' | 'confirmPassword'> {
  id: number
  password?: string
  confirmPassword?: string
}

export interface DeleteAdminParam {
  id: number
}
