'use client'

import React, { ReactNode, useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider } from 'wagmi'
import { metadata, networks, projectId, wagmiAdapter } from '@/config/wagmi'
import type { AppKitNetwork } from '@reown/appkit/networks'

// Setup queryClient với optimized config
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 phút
      gcTime: 5 * 60 * 1000, // 5 phút (thay cacheTime)
      refetchOnWindowFocus: false, // Tắt auto refetch
      retry: 1, // Giảm số lần retry
    },
  },
})

// Biến để track xem AppKit đã được khởi tạo chưa
let appKitInitialized = false

export function Web3Provider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Lazy load AppKit để giảm initial bundle size
    if (!appKitInitialized && typeof window !== 'undefined') {
      import('@reown/appkit/react').then(({ createAppKit }) => {
        import('@reown/appkit/networks').then(() => {
          createAppKit({
            adapters: [wagmiAdapter],
            projectId,
            networks: networks as unknown as [AppKitNetwork, ...AppKitNetwork[]],
            metadata,
            features: {
              analytics: false, // Tắt analytics trong dev
            }
          })
          appKitInitialized = true
          setIsReady(true)
        })
      })
    } else {
      setIsReady(true)
    }
  }, [])

  // Chờ AppKit được khởi tạo trước khi render children
  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white">Loading Web3...</div>
      </div>
    )
  }

  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}
