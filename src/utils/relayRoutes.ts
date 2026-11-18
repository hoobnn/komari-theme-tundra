import type { PingRecord } from '@/utils/rpc'

import type { RelayLegConfig } from '@/utils/relayRouteConfig'

export type RelayLegState = 'ok' | 'lost' | 'stale' | 'missing'

export function summarizeRelayLeg(config: RelayLegConfig, records: readonly PingRecord[], now: number) {
  const samples = records
    .filter(
      record =>
        record.client === config.client &&
        record.task_id === config.taskId &&
        Number.isFinite(record.value) &&
        Number.isFinite(Date.parse(record.time)) &&
        Date.parse(record.time) <= now,
    )
    .toSorted((a, b) => Date.parse(a.time) - Date.parse(b.time))
  const latest = samples.at(-1)
  const state: RelayLegState = !latest
    ? 'missing'
    : now - Date.parse(latest.time) > config.staleAfterSeconds * 1000
      ? 'stale'
      : latest.value < 0
        ? 'lost'
        : 'ok'
  const recent = samples.filter(sample => Date.parse(sample.time) >= now - 10 * 60_000)
  const loss = recent.length ? (recent.filter(sample => sample.value < 0).length / recent.length) * 100 : null
  return {
    ...config,
    state,
    latency: state === 'ok' ? latest!.value : null,
    updated: latest?.time ?? null,
    loss,
    samples,
  }
}
