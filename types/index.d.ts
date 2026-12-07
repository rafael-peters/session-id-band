export type Meters = {
  context: number | null
  fiveHour: number | null
  sevenDay: number | null
}

declare module 'claude-code' {
  interface PluginState {
    'session-id-band': { meters: Meters }
  }
}
