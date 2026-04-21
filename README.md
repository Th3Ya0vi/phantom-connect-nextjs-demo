# Phantom Connect + Next.js Demo

A minimal Next.js App Router example using [@phantom/react-sdk](https://www.npmjs.com/package/@phantom/react-sdk) v2.

Supports Google, Apple, Phantom wallet, and browser extension login across Solana and Ethereum.

## What's included

- `PhantomProvider` setup with multi-chain config
- `<ConnectButton>` on the home page
- `<ConnectBox>` on the OAuth callback page (`/auth/callback`)
- Post-connect dashboard showing addresses and sign-message for both chains

## Quick start

```bash
git clone https://github.com/phantom/phantom-connect-nextjs-demo
cd phantom-connect-nextjs-demo
npm install
cp .env.local.example .env.local
```

Edit `.env.local` and add your App ID from the [Phantom Portal](https://phantom.app/portal):

```
NEXT_PUBLIC_PHANTOM_APP_ID=your-app-id-here
```

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key files

```
app/
  layout.tsx              # Wraps the app in <Providers>
  page.tsx                # Home page with <ConnectButton>
  providers.tsx           # PhantomProvider config
  auth/
    callback/
      page.tsx            # OAuth callback page with <ConnectBox>
components/
  WalletDashboard.tsx     # Post-connect UI
```

## Important: the callback page must be a Client Component

In Next.js App Router, components are Server Components by default. The `<ConnectBox />` component reads from `localStorage` to complete the OAuth handshake, which is not available server-side. Without `"use client"`, the auth flow will fail with a 400 from Phantom's auth server.

```tsx
// app/auth/callback/page.tsx
"use client";                        // required

import { ConnectBox } from "@phantom/react-sdk";

export default function AuthCallbackPage() {
  return <ConnectBox />;
}
```

## Portal setup

1. Go to [phantom.app/portal](https://phantom.app/portal) and create an app
2. Set your domain (no trailing slash): `http://localhost:3000`
3. Set your callback URL: `http://localhost:3000/auth/callback`
4. Copy the App ID into `.env.local`

For production, replace `localhost:3000` with your deployed domain.

## Docs

Full SDK reference: [docs.phantom.com](https://docs.phantom.com)
