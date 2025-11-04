'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useAppKit } from '@reown/appkit/react'
import { useAccount, useDisconnect, useBalance, useEnsName } from 'wagmi'

export function ConnectWallet() {
  const { open } = useAppKit()
  const { address, isConnected, chain } = useAccount()
  const { disconnect } = useDisconnect()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const { data: ensName } = useEnsName({ address })
  const { data: balance } = useBalance({ address })

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleConnect = () => {
    open()
  }

  const handleDisconnect = () => {
    disconnect()
    setIsDropdownOpen(false)
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  const formatBalance = (bal: string) => {
    const num = parseFloat(bal)
    return num > 0.0001 ? num.toFixed(4) : '0.0000'
  }

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address)
      // Optional: Add toast notification here
    }
  }

  if (!isConnected || !address) {
    return (
      <button
        onClick={handleConnect}
        className="group relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 whitespace-nowrap overflow-hidden"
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
        <span className="relative z-10 flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:from-cyan-500 group-hover:via-blue-600 group-hover:to-purple-700 transition-all duration-300 font-bold">
          <span>Connect Wallet</span>
        </span>

        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10" />
      </button>
    )
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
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

        {/* Dropdown Arrow */}
        <svg 
          className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-64 sm:w-72 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fadeIn">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-lg font-bold border-2 border-white/30">
                {ensName?.[0]?.toUpperCase() || address.slice(2, 4).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">
                  {ensName || formatAddress(address)}
                </p>
                <p className="text-xs opacity-90">
                  {chain?.name || 'Ethereum'}
                </p>
              </div>
            </div>
          </div>

          {/* Balance Info */}
          {balance && (
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Balance</p>
              <p className="text-lg font-bold text-gray-800">
                {formatBalance(balance.formatted)} {balance.symbol}
              </p>
            </div>
          )}

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={copyAddress}
              className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-800">Copy Address</p>
                <p className="text-xs text-gray-500">{formatAddress(address)}</p>
              </div>
            </button>

            <button
              onClick={() => {
                open({ view: 'Account' })
                setIsDropdownOpen(false)
              }}
              className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-800">View Profile</p>
                <p className="text-xs text-gray-500">Account details</p>
              </div>
            </button>

            <button
              onClick={() => {
                open({ view: 'Networks' })
                setIsDropdownOpen(false)
              }}
              className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-800">Switch Network</p>
                <p className="text-xs text-gray-500">Change blockchain</p>
              </div>
            </button>
          </div>

          {/* Disconnect Button */}
          <div className="border-t border-gray-200 p-3">
            <button
              onClick={handleDisconnect}
              className="w-full px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Disconnect Wallet
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
