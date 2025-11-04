import { cookieStorage, createStorage } from '@wagmi/core'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { mainnet, arbitrum, polygon, bsc, avalanche, optimism, base } from '@reown/appkit/networks'

// Lấy projectId từ https://cloud.reown.com
export const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID!

if (!projectId) {
  throw new Error('NEXT_PUBLIC_REOWN_PROJECT_ID is not set')
}

// Cấu hình metadata cho ứng dụng
export const metadata = {
  name: 'Web3 Hub',
  description: 'Web3 Hub - Kết nối với blockchain',
  url: 'https://web3hub.com', // Thay đổi URL của bạn
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

// Danh sách các networks được hỗ trợ
export const networks = [mainnet, arbitrum, polygon, bsc, avalanche, optimism, base]

// Tạo Wagmi Adapter
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage
  }),
  ssr: true,
  projectId,
  networks
})

export const config = wagmiAdapter.wagmiConfig
