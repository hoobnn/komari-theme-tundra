<div align="center">

# Komari Tundra

An Arctic-atlas themed open-source (MIT) third-party theme for [Komari Monitor](https://github.com/komari-monitor/komari), built with React 19, Vite, Radix UI, and Tailwind CSS v4.

[![Release](https://img.shields.io/github/v/release/hoobnn/komari-theme-tundra?style=flat-square)](https://github.com/hoobnn/komari-theme-tundra/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](./LICENSE)

[简体中文](README.md) · **English**

</div>

![Komari Tundra desktop dark preview](./docs/preview.png)

[Mobile light preview](./docs/preview-mobile.png) · [Latency & packet loss chart](./docs/ping-history-preview.png)

## Features

- **Aligned node cards**: metrics, billing, and latency are laid out in structured sections aligned across cards.
- **Dual-stack latency & packet loss**: time-aligned IPv4/IPv6 latency curves and loss timelines with point-by-point raw samples, interval averages, and loss rates.
- **Synchronized load charts**: pin a timestamp across CPU, memory, network, and GPU temperature charts (requires GPU reporting from the agent).
- **Filtering & mobile view**: filter cards and lists by group, online status, and keyword; mobile list supports comparing CPU/memory and opening latency charts.
- **Relay route cards**: configurable homepage relay cards showing per-hop latency, dual-stack totals, and animated route flows ([configuration guide (Chinese)](./docs/relay-routes.md)).
- **Typography & themes**: ice-bay header with serif section titles and Geist for UI and numbers; supports light, dark, and system theme.

Ping tasks whose names end with ` v4` / ` v6` are merged into a single dual-stack entry automatically.

## Install

1. Download the latest `komari-theme-tundra-build-*.zip` from [Releases](https://github.com/hoobnn/komari-theme-tundra/releases/latest).
2. Sign in to Komari Monitor and open **Settings → Themes**.
3. Click **Upload Theme** and choose the downloaded zip file.
4. Enable **Tundra** and refresh the page.

See [CHANGELOG.md](./CHANGELOG.md) for release notes. After upgrading, the active theme version appears in the footer.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- Bun `>=1.2.0`

## Development & build

```bash
bun install      # install dependencies
bun run dev      # start dev server
bun run lint     # oxlint + oxfmt
bun run build    # type-check + production build
bun run preview  # preview production build
```

## Tech stack

| Area | Stack |
| --- | --- |
| Framework | React 19 (React Compiler) |
| Language | TypeScript 7 |
| Build | Vite 8 |
| UI | Radix UI (shadcn/ui style) |
| Styling | Tailwind CSS v4 + tw-animate-css |
| State | Zustand 5 |
| Routing | React Router |
| Toast | sonner |
| Icons | @iconify/react |
| Charts | ECharts 6 |
| 3D Globe | cobe |
| Date | dayjs |
| Linting | oxlint (type-aware) + oxfmt |

## Acknowledgements

Derived from [Komari Emerald](https://github.com/Tokinx/komari-theme-emerald) (which builds on [Komari Naive](https://github.com/lyimoexiao/komari-theme-naive)), for [Komari Monitor](https://github.com/komari-monitor/komari).

## License

[MIT](./LICENSE)
