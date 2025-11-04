"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

// ====================== TYPES ======================
type TransactionType = "Receive" | "Send" | "Swap";
type TransactionStatus = "Success" | "Waiting" | "Failure";

interface Transaction {
  wallet: string;
  time: string;
  type: TransactionType;
  value: string;
  status: TransactionStatus;
}

// ====================== MOCK DATA ======================
const mockTransactions: Transaction[] = [
  {
    wallet: "0x7d2a8f3b4c5e6d7a8b9c0d1e2f3a4b5c6d7e8f3b",
    time: "5 minutes ago",
    type: "Receive",
    value: "0.5 ETH",
    status: "Success",
  },
  {
    wallet: "0x9a4c2e8d5f6a7b8c9d0e1f2a3b4c5d6e7f8a2e8d",
    time: "12 minutes ago",
    type: "Send",
    value: "1.2 ETH",
    status: "Waiting",
  },
  {
    wallet: "0x3f7b9c2a8d4e5f6a7b8c9d0e1f2a3b4c5d6e9c2a",
    time: "1 hour ago",
    type: "Swap",
    value: "0.8 ETH",
    status: "Success",
  },
  {
    wallet: "0x6e1d4f6c7a8b9c0d1e2f3a4b5c6d7e8f9a0b4f6c",
    time: "2 hours ago",
    type: "Send",
    value: "2.1 ETH",
    status: "Failure",
  },
  {
    wallet: "0x8c9a7b3e5d6f7a8b9c0d1e2f3a4b5c6d7e8f7b3e",
    time: "3 hours ago",
    type: "Receive",
    value: "0.3 ETH",
    status: "Success",
  },
  {
    wallet: "0xa17b2f4d8c9e0f1a2b3c4d5e6f7a8b9c0d1e2f4d",
    time: "4 hours ago",
    type: "Swap",
    value: "1.0 ETH",
    status: "Success",
  },
  {
    wallet: "0x9d2b1a7c5e6f7a8b9c0d1e2f3a4b5c6d7e8f1a7c",
    time: "5 hours ago",
    type: "Send",
    value: "0.7 ETH",
    status: "Waiting",
  },
  {
    wallet: "0x2f6a9b4e7c8d9e0f1a2b3c4d5e6f7a8b9c0d9b4e",
    time: "6 hours ago",
    type: "Receive",
    value: "0.9 ETH",
    status: "Failure",
  },
];

const statusColor: Record<TransactionStatus, { dot: string; text: string; shadow: string }> = {
  Success: { 
    dot: "bg-green-500", 
    text: "text-green-400",
    shadow: "shadow-[0px_4px_6px_0px_#4ADE8080]"
  },
  Waiting: { 
    dot: "bg-yellow-500", 
    text: "text-yellow-400",
    shadow: "shadow-[0px_4px_6px_0px_#EAB30880]"
  },
  Failure: { 
    dot: "bg-red-500", 
    text: "text-red-400",
    shadow: "shadow-[0px_4px_6px_0px_#EF444480]"
  },
};

const typeColor: Record<TransactionType, string> = {
  Receive: "bg-green-600/20 text-green-400 border border-green-500/30",
  Send: "bg-orange-600/20 text-orange-400 border border-orange-500/30",
  Swap: "bg-blue-600/20 text-blue-400 border border-blue-500/30",
};

// ====================== COMPONENT ======================
const TransactionHistorySection = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [copiedWallet, setCopiedWallet] = useState<string | null>(null);
  const perPage = 4;

  // ---------- SHORTEN WALLET ADDRESS ----------
  const shortenAddress = (address: string) => {
    if (address.length <= 10) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // ---------- FILTER + SEARCH ----------
  const filteredData = useMemo(() => {
    return mockTransactions.filter((t) => {
      const matchSearch =
        t.wallet.toLowerCase().includes(search.toLowerCase()) ||
        t.time.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        statusFilter === "All" || t.status === statusFilter;
      const matchType = typeFilter === "All" || t.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [search, statusFilter, typeFilter]);

  const totalPages = Math.ceil(filteredData.length / perPage);
  const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);

  // ---------- COPY WALLET ----------
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedWallet(text);
    setTimeout(() => setCopiedWallet(null), 2000);
  };

  // ---------- EXPORT CSV ----------
  const handleExport = () => {
    const csv = [
      ["Wallet", "Time", "Type", "Value", "Status"].join(","),
      ...filteredData.map((t) =>
        [t.wallet, t.time, t.type, t.value, t.status].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <section className="relative w-screen overflow-hidden flex items-center min-h-[350px] sm:min-h-[450px] md:min-h-[600px] lg:min-h-0">
      {/* Background */}
      <div className="absolute inset-0 -z-10 hidden lg:block">
        <Image
          src="/image/home/Web3IntroSection.png"
          alt="Transaction History Background"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center" }}
        />
      </div>
      <div className="absolute inset-0 -z-10 lg:hidden bg-[#0a0f2c]" />

      <div className="relative z-10 mb-96 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div>
            <h1 className="text-white font-space-grotesk text-xl sm:text-2xl md:text-3xl mb-1 sm:mb-2">
              Transaction History
            </h1>
            <p className="text-[#FFFFFF99] font-space-grotesk text-xs sm:text-sm md:text-base">
              Monitor all your blockchain transactions
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-[#F3ACFF33] border border-[#F3ACFF80] hover:bg-[#F3ACFF4D] hover:border-[#F3ACFF] hover:shadow-[0_0_20px_rgba(243,172,255,0.3)] text-[#F3ACFF] rounded-lg transition-all duration-300 text-sm sm:text-base flex-1 sm:flex-initial"
            >
              <IconifyIcon icon="solar:download-linear" className="text-base sm:text-lg" />
              <span>Export</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-[#1E77B8] to-[#A029BE] border border-[#E5E7EB] hover:shadow-[0_0_20px_rgba(77,159,255,0.3)] text-white rounded-lg transition-all duration-300 text-sm sm:text-base flex-1 sm:flex-initial">
              <IconifyIcon icon="ic:round-plus" className="text-base sm:text-lg" />
              <span className="hidden xs:inline">New Transaction</span>
              <span className="xs:hidden">New</span>
            </button>
          </div>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col gap-3 sm:gap-4 mb-6 bg-[#0C1033CC]/60 backdrop-blur-sm border border-gray-800/50 rounded-xl p-3 sm:p-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search by wallet address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full font-space-grotesk px-3 sm:px-4 py-2.5 sm:py-3 pl-9 sm:pl-10 bg-[#171938] border border-[#F3ACFF4D] text-white text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-[#1a1f3a] transition-all rounded-lg"
            />
            <span className="absolute text-lg sm:text-xl left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-[#ADAEBC]">
              <IconifyIcon icon="gg:search" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none px-3 sm:px-4 py-2.5 sm:py-3 pr-9 sm:pr-10 bg-[#171938] border border-[#F3ACFF4D] rounded-lg text-[#ADAEBC] text-sm sm:text-base font-space-grotesk focus:outline-none focus:border-purple-500 transition-all cursor-pointer"
              >
                <option>All</option>
                <option>Success</option>
                <option>Waiting</option>
                <option>Failure</option>
              </select>
              <span className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-[#ADAEBC] pointer-events-none">
                <IconifyIcon icon="iconamoon:arrow-down-2" className="text-xl sm:text-2xl" />
              </span>
            </div>

            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full appearance-none px-3 sm:px-4 py-2.5 sm:py-3 pr-9 sm:pr-10 bg-[#171938] border border-[#F3ACFF4D] rounded-lg text-[#ADAEBC] text-sm sm:text-base font-space-grotesk focus:outline-none focus:border-purple-500 transition-all cursor-pointer"
              >
                <option>All</option>
                <option>Receive</option>
                <option>Send</option>
                <option>Swap</option>
              </select>
              <span className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-[#ADAEBC] pointer-events-none">
                <IconifyIcon icon="iconamoon:arrow-down-2" className="text-xl sm:text-2xl" />
              </span>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-[#0C1033CC] backdrop-blur-sm border border-gray-800 rounded-lg overflow-hidden">
          {/* Desktop Table - Hidden on mobile */}
          <div className="hidden md:block">
            {/* Header */}
            <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-[#0C1033CC] border-b border-gray-800 text-gray-400 text-sm font-medium font-space-grotesk">
              <div>Wallet Address</div>
              <div>Time</div>
              <div>TYPE</div>
              <div>VALUE</div>
              <div>STATUS</div>
              <div>ACT</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-gray-800">
              {paginatedData.map((tx, i) => (
                <div
                  key={i}
                  className="grid grid-cols-6 gap-4 px-6 py-4 font-space-grotesk hover:bg-[#1a1f3a]/50 transition-colors"
                >
                  <div className="flex items-center gap-2 text-[#F3ACFF]">
                    <span>{shortenAddress(tx.wallet)}</span>
                    <button
                      onClick={() => handleCopy(tx.wallet)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      <IconifyIcon 
                        icon={copiedWallet === tx.wallet ? "ix:success-multiple-filled" : "bx:bxs-copy"} 
                        className={`text-sm ${copiedWallet === tx.wallet ? "text-gray-400" : ""}`}
                      />
                    </button>
                  </div>
                  <div className="text-gray-400">{tx.time}</div>
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${typeColor[tx.type]}`}
                    >
                      {tx.type}
                    </span>
                  </div>
                  <div className="text-white">{tx.value}</div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${statusColor[tx.status].dot} ${statusColor[tx.status].shadow}`}
                    ></span>
                    <span className={`${statusColor[tx.status].text}`}>
                      {tx.status}
                    </span>
                  </div>
                  <div>
                    <button className="text-gray-400 hover:text-white">
                      <IconifyIcon icon="ri:share-box-fill" className="text-xl" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Card View - Visible on mobile and tablet */}
          <div className="md:hidden divide-y divide-gray-800">
            {paginatedData.map((tx, i) => (
              <div
                key={i}
                className="p-4 font-space-grotesk hover:bg-[#1a1f3a]/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2 text-[#F3ACFF] text-sm">
                    <span>{shortenAddress(tx.wallet)}</span>
                    <button
                      onClick={() => handleCopy(tx.wallet)}
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      <IconifyIcon 
                        icon={copiedWallet === tx.wallet ? "ix:success-multiple-filled" : "bx:bxs-copy"} 
                        className={`text-sm ${copiedWallet === tx.wallet ? "text-gray-400" : ""}`}
                      />
                    </button>
                  </div>
                  <button className="text-gray-400 hover:text-white">
                    <IconifyIcon icon="ri:share-box-fill" className="text-lg" />
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs mb-1">Time</div>
                    <div className="text-gray-400">{tx.time}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs mb-1">Value</div>
                    <div className="text-white">{tx.value}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs mb-1">Type</div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs ${typeColor[tx.type]}`}
                    >
                      {tx.type}
                    </span>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs mb-1">Status</div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${statusColor[tx.status].dot} ${statusColor[tx.status].shadow}`}
                      ></span>
                      <span className={`text-xs ${statusColor[tx.status].text}`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mt-6">
          <p className="text-gray-400 font-space-grotesk text-xs sm:text-sm order-2 sm:order-1">
            Hiển thị 1-10 trong tổng số 247 giao dịch
          </p>
          <div className="flex gap-1.5 sm:gap-2 font-space-grotesk order-1 sm:order-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-transparent border border-[#F3ACFF4D] rounded-lg text-[#ADAEBC] hover:text-white hover:border-[#F3ACFF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              ‹
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg transition-all text-sm sm:text-base ${
                  num === page
                    ? "bg-[#F3ACFF] border-[#F3ACFF] text-[#0C1033] font-medium"
                    : "bg-transparent border-[#F3ACFF4D] text-[#ADAEBC] hover:text-white hover:border-[#F3ACFF] hover:bg-[#F3ACFF]/10"
                }`}
              >
                {num}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 sm:px-3 py-1.5 sm:py-2 bg-transparent border border-[#F3ACFF4D] rounded-lg text-[#ADAEBC] hover:text-white hover:border-[#F3ACFF] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              ›
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default TransactionHistorySection;
