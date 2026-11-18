import { Activity, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Background from '@/components/Background'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import LoadingCover from '@/components/LoadingCover'
import Provider from '@/components/Provider'
import { Toaster } from '@/components/ui/sonner'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useAppStore, useIsDark } from '@/stores/app'

const HomeView = lazy(() => import('@/views/HomeView'))
const InstanceDetail = lazy(() => import('@/views/InstanceDetail'))

export default function App() {
  const loading = useAppStore(state => state.loading)
  const isDark = useIsDark()
  const disablePageAnimation = useAppStore(state => state.settings.disablePageAnimation)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const autoPlayBackground = !disablePageAnimation && !prefersReducedMotion
  const [video, setVideo] = useState<HTMLVideoElement | null>(null)
  const [playingVideo, setPlayingVideo] = useState<HTMLVideoElement | null>(null)
  const videoPaused = useRef(false)

  useEffect(() => {
    if (!video) return
    if (autoPlayBackground && !videoPaused.current) void video.play().catch(() => {})
    else video.pause()
  }, [autoPlayBackground, video])

  function toggleVideo() {
    if (!video) return
    if (video.paused) {
      videoPaused.current = false
      void video.play().catch(() => {})
    } else {
      videoPaused.current = true
      video.pause()
    }
  }
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <Provider>
      <Background
        videoRef={setVideo}
        onVideoPlaybackChange={(element, playing) => {
          setPlayingVideo(current => (playing ? element : current === element ? null : current))
        }}
      />
      {loading && <LoadingCover />}
      <Header videoPlaying={video !== null && playingVideo === video} onToggleVideo={video ? toggleVideo : undefined} />
      {!loading && (
        <main className="flex-1">
          <div className="max-w-[1280px] mx-auto">
            <Suspense>
              {/* 首页离开后保持挂载但隐藏，返回时保留搜索、分组和滚动位置 */}
              <Activity mode={isHome ? 'visible' : 'hidden'}>
                <HomeView />
              </Activity>
              <Routes>
                <Route path="/" element={null} />
                <Route path="/instance/:id" element={<InstanceDetail />} />
              </Routes>
            </Suspense>
          </div>
        </main>
      )}
      {!loading && <Footer />}
      <Toaster richColors closeButton position="top-center" theme={isDark ? 'dark' : 'light'} />
    </Provider>
  )
}
