'use client'

import { Lock, Shield } from 'lucide-react'

// ===========================================================================
// Footer Component -- Professional confidential footer
// ===========================================================================
export default function Footer() {
  return (
    <footer className="bg-[#09344f] text-white">
      {/* Main footer content */}
      <div className="px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Confidential badge */}
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] text-white/50 border border-white/10 bg-white/[0.04]">
              <Lock className="w-3 h-3" />
              Confidential
            </span>
          </div>

          {/* Prepared for line */}
          <p className="text-sm text-white/40 mb-1.5">
            Prepared for
          </p>
          <p className="text-base font-semibold text-white/80 mb-5">
            Vic Guerrero, VP Channel APAC
          </p>

          {/* Divider */}
          <div className="w-12 h-px bg-white/10 mx-auto mb-5" />

          {/* Author line */}
          <div className="flex items-center justify-center gap-2 text-sm text-white/40">
            <Shield className="w-3.5 h-3.5 text-white/25" />
            <span>Todd Abraham</span>
            <span className="text-white/15">|</span>
            <span>Singapore</span>
            <span className="text-white/15">|</span>
            <span>February 2026</span>
          </div>
        </div>
      </div>

      {/* NinjaOne branded color bar */}
      <div
        className="h-1.5"
        style={{
          background: 'linear-gradient(90deg, #09344f 0%, #004668 20%, #007da5 40%, #04FF88 60%, #55ebff 80%, #007da5 100%)',
        }}
      />
    </footer>
  )
}
