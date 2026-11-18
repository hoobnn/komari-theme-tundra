export interface RelayLegConfig {
  client: string
  taskId: number
  staleAfterSeconds: number
}

export interface RelayRouteConfig {
  name: string
  nodes: string[]
  legs: RelayLegConfig[]
}

export interface RelayRoutesConfig {
  routes: RelayRouteConfig[]
  errors: string[]
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
const isLabel = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= 120

function parseRoute(route: unknown, index: number, names: Set<string>): RelayRouteConfig {
  const label = `第 ${index + 1} 条线路`
  if (!isObject(route)) throw new Error(`${label}必须是对象`)
  if (!isLabel(route.name)) throw new Error(`${label}的 name 应为 1–120 个字符`)
  const name = route.name.trim()
  if (names.has(name)) throw new Error(`${label}的名称重复`)
  if (!Array.isArray(route.nodes) || route.nodes.length < 2 || route.nodes.length > 9 || !route.nodes.every(isLabel)) {
    throw new Error(`${label}的 nodes 应包含 2–9 个有效站名`)
  }
  if (!Array.isArray(route.legs) || route.legs.length !== route.nodes.length - 1) {
    throw new Error(`${label}的 legs 数量应比 nodes 少 1`)
  }

  const legs = route.legs.map((leg: unknown, legIndex): RelayLegConfig => {
    const location = `${label}第 ${legIndex + 1} 段`
    if (!isObject(leg)) throw new Error(`${location}必须是对象`)
    if (!isLabel(leg.client)) throw new Error(`${location}缺少有效的 client（发起探测的节点 UUID）`)
    if (typeof leg.taskId !== 'number' || !Number.isSafeInteger(leg.taskId) || leg.taskId <= 0) {
      throw new Error(`${location}的 taskId 必须为正整数`)
    }
    const staleAfterSeconds = leg.staleAfterSeconds ?? 180
    if (
      typeof staleAfterSeconds !== 'number' ||
      !Number.isFinite(staleAfterSeconds) ||
      staleAfterSeconds < 30 ||
      staleAfterSeconds > 86400
    ) {
      throw new Error(`${location}的 staleAfterSeconds 应为 30–86400 秒`)
    }
    return { client: leg.client.trim(), taskId: leg.taskId, staleAfterSeconds }
  })
  names.add(name)
  return { name, nodes: route.nodes.map(node => node.trim()), legs }
}

/** 每条线路独立校验，配置有误的线路不影响其余线路。 */
export function parseRelayRoutes(raw: string): RelayRoutesConfig {
  const config: RelayRoutesConfig = { routes: [], errors: [] }
  if (!raw.trim()) return config

  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return { routes: [], errors: ['线路配置不是有效的 JSON'] }
  }
  if (!Array.isArray(value)) return { routes: [], errors: ['线路配置必须是 JSON 数组'] }
  if (value.length > 12) config.errors.push('最多支持 12 条线路，第 13 条起不会显示')

  const names = new Set<string>()
  for (const [index, route] of value.slice(0, 12).entries()) {
    try {
      config.routes.push(parseRoute(route, index, names))
    } catch (error) {
      config.errors.push(error instanceof Error ? error.message : `第 ${index + 1} 条线路配置无效`)
    }
  }
  return config
}
