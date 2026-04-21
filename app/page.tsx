"use client";

import { ConnectButton, usePhantom } from "@phantom/react-sdk";
import { AddressType } from "@phantom/browser-sdk";
import { WalletDashboard } from "@/components/WalletDashboard";

export default function Home() {
  const { isConnected } = usePhantom();

  return (
    <main className="flex flex-col items-center justify-start px-4 py-16 min-h-screen gap-12">
      <header className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 text-xs font-medium px-3 py-1 rounded-full border border-purple-500/30">
          @phantom/react-sdk v2
        </div>
        <h1 className="text-4xl font-bold tracking-tight">
          Phantom Connect Demo
        </h1>
        <p className="text-white/50 text-sm max-w-md">
          Connect with Google, Apple, Phantom wallet, or browser extension.
          Supports Solana and Ethereum.
        </p>
      </header>

      {!isConnected ? (
        <div className="flex flex-col items-center gap-4">
          <ConnectButton addressType={AddressType.solana} />
          <p className="text-xs text-white/30">
            Opens the Phantom connect modal
          </p>
        </div>
      ) : (
        <WalletDashboard />
      )}
    </main>
  );
}
