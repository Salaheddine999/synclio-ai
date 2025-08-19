"use client"

import Image from "next/image"
import { useState } from "react"

export function DashboardPreview() {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className="w-[calc(100vw-32px)] md:w-[1160px]">
      <div className="bg-primary-light/50 rounded-2xl p-2 shadow-2xl">
        <div className="relative">
          <Image
            src="/images/dashboard-preview.png"
            alt="Dashboard preview"
            width={1160}
            height={700}
            className={`w-full h-full object-cover rounded-xl shadow-lg transition-all duration-700 ${
              isLoaded ? "blur-0 opacity-100" : "blur-sm opacity-80"
            }`}
            priority
            onLoad={() => setIsLoaded(true)}
          />
          {!isLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl animate-pulse" />
          )}
        </div>
      </div>
    </div>
  )
}
