'use client'

import dynamic from 'next/dynamic'
import { MotionConfig } from 'framer-motion'
import Navigation from './Navigation'
import Footer from './Footer'

const ParticleBackground = dynamic(() => import('./ParticleBackground'), {
  ssr: false,
})

export default function ClientLayout({ children, hasPosts }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <ParticleBackground />
        <Navigation hasPosts={hasPosts} />
        <main className="main-content">
          {children}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
