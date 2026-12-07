import { atom, read, update } from 'claude-code'
import type { Register, SessionContextUsage, SessionRateLimit } from 'claude-code'

import type { Meters } from '../types'

const EMPTY: Meters = { context: null, fiveHour: null, sevenDay: null }
const meters = atom({ plugin: 'session-id-band', key: 'meters' } as const, EMPTY)

const toMeters = (context: SessionContextUsage, limits: SessionRateLimit[]): Meters => ({
  context: context.percent ?? null,
  fiveHour: limits.find(l => l.kind === 'five_hour')?.percentUsed ?? null,
  sevenDay: limits.find(l => l.kind === 'seven_day')?.percentUsed ?? null,
})

// verde < 50%, amarelo 50–79%, vermelho >= 80%
const colorFor = (pct: number) => (pct >= 80 ? 'red' : pct >= 50 ? 'yellow' : 'green')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const usage = await $.session.usage()
    await update($, meters, () => toMeters(usage.context, usage.rateLimits))

    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    await update($, meters, () => toMeters(e.context, e.rateLimits))

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const id = await $.session.id()
    const m = await read($, meters)
    const { Box, Text } = $.ui.resolve(e)

    const meter = (label: string, pct: number | null) =>
      pct === null ? (
        <Text dimColor> · {label} —</Text>
      ) : (
        <Text>
          <Text dimColor> · {label} </Text>
          <Text bold color={colorFor(pct)}>{Math.round(pct)}%</Text>
        </Text>
      )

    return (
      <Box>
        <Text dimColor>Sessão </Text>
        <Text bold color="cyan">{id.slice(0, 8)}</Text>
        {meter('contexto', m.context)}
        {meter('5h', m.fiveHour)}
        {meter('semana', m.sevenDay)}
      </Box>
    )
  })
}
