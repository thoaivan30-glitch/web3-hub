'use client'

import { useAccount, useBalance, useChainId, useSwitchChain } from 'wagmi'
import { useAppKit } from '@reown/appkit/react'

export function useWeb3() {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()
  const { open, close } = useAppKit()
  
  const { data: balance } = useBalance({
    address: address,
  })

  return {
    // Account info
    address,
    isConnected,
    isConnecting,
    isDisconnected,
    
    // Chain info
    chainId,
    switchChain,
    
    // Balance
    balance,
    
    // Modal controls
    openModal: open,
    closeModal: close,
  }
}
