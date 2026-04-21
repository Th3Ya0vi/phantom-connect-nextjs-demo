"use client";

import { PhantomProvider, darkTheme } from "@phantom/react-sdk";
import { AddressType } from "@phantom/browser-sdk";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PhantomProvider
      config={{
        providers: ["google", "apple", "phantom", "injected", "deeplink"],
        appId: process.env.NEXT_PUBLIC_PHANTOM_APP_ID!,
        addressTypes: [AddressType.solana, AddressType.ethereum],
        authOptions: {
          redirectUrl:
            typeof window !== "undefined"
              ? `${window.location.origin}/auth/callback`
              : "http://localhost:3000/auth/callback",
        },
      }}
      theme={darkTheme}
      appName="Phantom Connect Demo"
    >
      {children}
    </PhantomProvider>
  );
}
