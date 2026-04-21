"use client";

import {
  usePhantom,
  useAccounts,
  useDisconnect,
  useSolana,
  useEthereum,
} from "@phantom/react-sdk";
import { AddressType } from "@phantom/browser-sdk";
import { useState } from "react";

export function WalletDashboard() {
  const { isConnected, isLoading } = usePhantom();
  const accounts = useAccounts();
  const { disconnect } = useDisconnect();
  const { solana } = useSolana();
  const { ethereum } = useEthereum();

  const [solanaSignature, setSolanaSignature] = useState<string | null>(null);
  const [ethSignature, setEthSignature] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="animate-pulse text-purple-400">Connecting...</div>
      </div>
    );
  }

  if (!isConnected || !accounts) return null;

  const solanaAccount = accounts.find(
    (a) => a.addressType === AddressType.solana
  );
  const ethAccount = accounts.find(
    (a) => a.addressType === AddressType.ethereum
  );

  async function handleSolanaSign() {
    if (!solana) return;
    setLoading(true);
    setError(null);
    try {
      const sig = await solana.signMessage("Hello from Phantom Connect!");
      setSolanaSignature(typeof sig === "string" ? sig : JSON.stringify(sig));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to sign");
    } finally {
      setLoading(false);
    }
  }

  async function handleEthSign() {
    if (!ethereum || !ethAccount) return;
    setLoading(true);
    setError(null);
    try {
      const sig = await ethereum.signPersonalMessage(
        "Hello from Phantom Connect!",
        ethAccount.address
      );
      setEthSignature(typeof sig === "string" ? sig : JSON.stringify(sig));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to sign");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 w-full max-w-2xl mx-auto">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-purple-300">
          Connected Accounts
        </h2>

        {solanaAccount && (
          <AddressRow label="Solana" address={solanaAccount.address} />
        )}
        {ethAccount && (
          <AddressRow label="Ethereum" address={ethAccount.address} />
        )}

        <button
          onClick={() => disconnect()}
          className="mt-2 text-sm text-red-400 hover:text-red-300 transition-colors"
        >
          Disconnect
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-purple-300">
          Sign a Message
        </h2>
        <p className="text-sm text-white/50">
          Signs the string{" "}
          <code className="bg-white/10 px-1 rounded">
            Hello from Phantom Connect!
          </code>
        </p>

        <div className="flex gap-3 flex-wrap">
          {solanaAccount && (
            <ActionButton
              onClick={handleSolanaSign}
              disabled={loading || !solana}
              label="Sign (Solana)"
            />
          )}
          {ethAccount && (
            <ActionButton
              onClick={handleEthSign}
              disabled={loading || !ethereum}
              label="Sign (Ethereum)"
            />
          )}
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-400/10 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {solanaSignature && (
          <SignatureBox label="Solana Signature" value={solanaSignature} />
        )}
        {ethSignature && (
          <SignatureBox label="Ethereum Signature" value={ethSignature} />
        )}
      </div>
    </div>
  );
}

function AddressRow({ label, address }: { label: string; address: string }) {
  return (
    <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
      <span className="text-xs font-medium text-white/40 w-16 shrink-0">
        {label}
      </span>
      <code className="text-sm text-white/80 truncate">{address}</code>
    </div>
  );
}

function ActionButton({
  onClick,
  disabled,
  label,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 text-sm font-medium rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      {label}
    </button>
  );
}

function SignatureBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-white/40">{label}</p>
      <code className="block text-xs text-green-400 bg-green-400/10 rounded-lg px-3 py-2 break-all">
        {value}
      </code>
    </div>
  );
}
