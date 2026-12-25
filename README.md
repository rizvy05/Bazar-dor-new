# Bazar-Dor

A Next.js app that shows daily market prices in Bangladesh, with authentication (email/password, Google, GitHub) powered by [Better Auth](https://better-auth.com) and MongoDB.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Description |
   | --- | --- |
   | `BETTER_AUTH_URL` | Public URL of the app, e.g. `http://localhost:3000` |
   | `BETTER_AUTH_SECRET` | Random secret (`npx better-auth secret`) |
   | `MONGODB_URL` | MongoDB Atlas connection string |
   | `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
   | `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth credentials |

3. Run the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## OAuth Setup

Better Auth handles OAuth callbacks at `/api/auth/callback/<provider>`. The callback URL must match the value configured in each provider's console exactly.

### Google

Google Cloud Console -> APIs & Services -> Credentials -> OAuth 2.0 Client ID (Web application):

- Authorized JavaScript origins: `http://localhost:3000`
- Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`

For production, add the deployed URL too:

- Authorized JavaScript origins: `https://your-domain.com`
- Authorized redirect URIs: `https://your-domain.com/api/auth/callback/google`

### GitHub

GitHub -> Settings -> Developer settings -> OAuth Apps:

- Homepage URL: `http://localhost:3000`
- Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

GitHub OAuth Apps only allow one callback URL, so create a separate OAuth App for production with `https://your-domain.com/api/auth/callback/github`.

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint
