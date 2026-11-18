import { readFileSync } from 'node:fs'
import { parseRelayRoutes } from '../src/utils/relayRouteConfig'

const path = process.argv[2]
if (!path) {
  console.error('用法：bun run check:relay-routes <配置文件.json>（用 - 从标准输入读取）')
  process.exit(1)
}

try {
  const { routes, errors } = parseRelayRoutes(readFileSync(path === '-' ? 0 : path, 'utf8'))
  if (errors.length) {
    console.error(errors.join('\n'))
    process.exitCode = 1
  } else {
    console.log(routes.length ? `线路配置有效，共 ${routes.length} 条` : '配置为空，首页不会显示线路')
  }
} catch {
  console.error('无法读取线路配置，请检查文件路径和读取权限')
  process.exitCode = 1
}
