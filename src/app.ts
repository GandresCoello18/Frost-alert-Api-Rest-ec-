import { Hono } from 'hono'
import { routes } from './routes'
import { loggerMiddleware } from './middlewares/logger'

export const app = new Hono()

app.use('*', loggerMiddleware)
app.route('/', routes)
