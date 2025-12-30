import { Hono } from 'hono'
import { frostRoute } from './frost.route'

export const routes = new Hono()

routes.route('/frost', frostRoute)

routes.get('/health', (c) => {
  return c.json({ status: 'ok' })
})
