import { Hono } from 'hono'
import { z } from 'zod'
import { calculateFrostRisk } from '../services/frost.service'

const querySchema = z.object({
  temperature: z.string(),
  altitude: z.string(),
})

export const frostRoute = new Hono()

frostRoute.get('/risk', (c) => {
  const parsed = querySchema.safeParse(c.req.query())

  if (!parsed.success) {
    return c.json({ error: 'Invalid query params' }, 400)
  }

  const temperature = Number(parsed.data.temperature)
  const altitude = Number(parsed.data.altitude)

  const result = calculateFrostRisk(temperature, altitude)

  return c.json(result)
})
