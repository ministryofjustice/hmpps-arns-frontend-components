import session, { MemoryStore } from 'express-session'
import type { Store } from 'express-session'
import express, { Router } from 'express'
import { randomUUID } from 'crypto'
import { createRedisClient } from '../data/redisClient'
import config from '../config'
import logger from '../../logger'

export default async function setUpWebSession(): Promise<Router> {
  let store: Store
  if (config.redis.enabled) {
    const { RedisStore } = await import('connect-redis')
    const client = createRedisClient()
    client.connect().catch((err: Error) => logger.error(`Error connecting to Redis`, err))
    store = new RedisStore({ client })
  } else {
    store = new MemoryStore()
  }

  const router = express.Router()
  router.use(
    session({
      store,
      name: 'hmpps-arns-frontend-components.session',
      cookie: { secure: config.https, sameSite: 'lax', maxAge: config.session.expiryMinutes * 60 * 1000 },
      secret: config.session.secret,
      resave: false, // redis implements touch so shouldn't need this
      saveUninitialized: false,
      rolling: true,
    }),
  )

  router.use((req, res, next) => {
    const headerName = 'X-Request-Id'
    const oldValue = req.get(headerName)
    const id = oldValue === undefined ? randomUUID() : oldValue

    res.set(headerName, id)
    req.id = id

    next()
  })

  return router
}
