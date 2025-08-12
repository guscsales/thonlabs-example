# ThonLabs Authentication Example

A Next.js simple project application with authentication powered by **ThonLabs** - An authentication as a service solution that lets developers focus on what matters: their product.

## Features

- Next.js 15 with TypeScript
- ThonLabs authentication (login, signup, sessions)
- Protected admin routes

## Quick Start

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Setup environment**
   Create `.env.local`:

   ```env
   NEXT_PUBLIC_TL_ENV_ID=your_environment_id
   NEXT_PUBLIC_TL_PK=your_public_key
   NEXT_PUBLIC_TL_AUTH_DOMAIN=your_auth_domain
   ```

3. **Run the application**

   ```bash
   pnpm dev
   ```

## ThonLabs Integration

ThonLabs handles all authentication complexity so you can focus on building your product:

- ✅ Ready-to-use auth pages at `/auth/*`
- ✅ Protected routes with middleware
- ✅ Session management (server & client)

Create your account and start your projects at [thonlabs.io](https://thonlabs.io)

---

**Authentication made simple with ThonLabs.**
