import { selectCurrentBackgroundUrl, useAppStore } from '@/stores/app'

/** 当前配色有自定义背景时，表面改用半透明样式 */
export function useBackgroundSurface() {
  const hasCustomBackground = Boolean(useAppStore(selectCurrentBackgroundUrl))

  function pickSurfaceClass(defaultClass: string, customBackgroundClass: string): string {
    return hasCustomBackground ? customBackgroundClass : defaultClass
  }

  return { hasCustomBackground, pickSurfaceClass }
}
