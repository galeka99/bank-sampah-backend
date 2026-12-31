import { FastifyInstance } from 'fastify'
import {
  ListUserQuery,
  DetailUserParam,
  CreateUserBody,
  UpdateUserBody,
} from '@/modules/user/user.interface'
import UserSchema from '@/modules/user/user.schema'
import UserController from '@/modules/user/user.controller'

export default function (app: FastifyInstance) {
  app.get<{ Querystring: ListUserQuery }>(
    '/',
    { schema: UserSchema.list },
    UserController.list,
  )
  app.get<{ Params: DetailUserParam }>(
    '/:id',
    { schema: UserSchema.detail },
    UserController.detail,
  )
  app.post<{ Body: CreateUserBody }>(
    '/',
    { schema: UserSchema.create },
    UserController.create,
  )
  app.put<{ Body: UpdateUserBody }>(
    '/',
    { schema: UserSchema.update },
    UserController.update,
  )
  app.delete<{ Params: DetailUserParam }>(
    '/:id',
    { schema: UserSchema.delete },
    UserController.delete,
  )
}
