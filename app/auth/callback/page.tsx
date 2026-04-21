"use client";

import { ConnectBox } from "@phantom/react-sdk";

export default function AuthCallbackPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <ConnectBox maxWidth="420px" />
    </div>
  );
}
