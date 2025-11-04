'use client'

import React from 'react'
import { useAppKit } from '@reown/appkit/react'
import { useAccount, useBalance, useEnsName } from 'wagmi'

export function ConnectWallet() {
  const { open } = useAppKit()
  const { address, isConnected, chain } = useAccount()

  const { data: ensName } = useEnsName({ address })
  const { data: balance } = useBalance({ address })

  const handleConnect = () => {
    open()
  }

  const handleOpenProfile = () => {
    open({ view: 'Account' })
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const formatBalance = (bal: string) => {
    const num = parseFloat(bal)
    return num > 0.0001 ? num.toFixed(4) : '0.0000'
  }

  if (!isConnected || !address) {
    return (
      <button
        onClick={handleConnect}
        className="group relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 whitespace-nowrap overflow-hidden bg-white dark:bg-gray-900"
      >
        {/* Gradient Border */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-100 group-hover:opacity-0 transition-opacity duration-300" style={{ padding: '1px' }}>
          <div className="h-full w-full bg-white dark:bg-gray-900 rounded-lg" />
        </div>
        
        {/* Hover Gradient Border */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift" style={{ padding: '1px' }}>
          <div className="h-full w-full bg-white dark:bg-gray-900 rounded-lg" />
        </div>

        {/* Content */}
        <span className="relative z-10 flex items-center gap-2 font-bold">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 group-hover:from-cyan-500 group-hover:via-blue-600 group-hover:to-purple-700 bg-clip-text text-transparent transition-all duration-300" style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text' }}>
            Connect Wallet
          </span>
        </span>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10" />
      </button>
    )
  }

  return (
    <button
      onClick={handleOpenProfile}
      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 border border-gray-300 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
    >
      {/* Chain Icon */}
      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-inner">
        {chain?.name?.[0] || 'E'}
      </div>

      {/* Address/ENS */}
      <div className="flex flex-col items-start">
        <span className="text-xs sm:text-sm font-semibold text-gray-800">
          {ensName || formatAddress(address)}
        </span>
        {balance && (
          <span className="text-[10px] sm:text-xs text-gray-500 font-medium">
            {formatBalance(balance.formatted)} {balance.symbol}
          </span>
        )}
      </div>

      {/* Arrow Icon */}
      <svg 
        className="w-4 h-4 text-gray-600"
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  )
}
