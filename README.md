# AI Resume Roaster

Production-ready Next.js application for PDF resume analysis using `pdf-parse`, Groq, Google OAuth, Prisma, and Supabase PostgreSQL.

## Supabase setup

1. Open the Supabase project dashboard and confirm the project is active.
2. Open **Project Settings > Database** and copy:
   - the direct connection string for `DIRECT_DATABASE_URL`
   - a pooled connection string for `DATABASE_URL`
3. For Prisma migrations, use the direct connection on port `5432`.
4. For application runtime, use the transaction pooler on port `6543`.
5. Add both URLs to `.env.local`.
6. Apply the included migration:

```powershell
npm run db:migrate:deploy
npm run dev
```

For development, `npm run db:push` may also be used.

## Supabase migrations

Set these in Vercel exactly for the same Supabase project:

- `DATABASE_URL`: Supabase pooler URL, port `6543`, for runtime.
- `DIRECT_DATABASE_URL`: Supabase pooler URL, port `5432`, for migrations.

The build runs `prisma migrate deploy`, so tables are created during deployment.

After deployment, verify database connectivity at:

`https://YOUR-DOMAIN/api/db-status`

For local migration:

```powershell
npm run db:migrate:deploy
npm run dev
```

## Environment

- `DATABASE_URL`: Supabase pooled PostgreSQL connection string.
- `DIRECT_DATABASE_URL`: Supabase direct PostgreSQL connection string used for migrations.
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`: NextAuth configuration.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`: Google OAuth credentials.
- `GROQ_API_KEY`: server-side Groq API key.
- `GROQ_MODEL`: defaults to `openai/gpt-oss-20b`.

## Flow

1. Authenticate with Google.
2. Upload a PDF up to 5 MB.
3. The server validates the signature and extracts text with `pdf-parse`.
4. Extracted text is sent to Groq using the configured chat model.
5. The validated JSON analysis is saved in Supabase PostgreSQL through Prisma.

## Vercel authentication setup

Set these variables on the Vercel project for both Preview and Production deployments:

- `NEXTAUTH_URL` — the exact HTTPS deployment or custom-domain origin
- `NEXTAUTH_SECRET` — a generated random secret
- `GOOGLE_CLIENT_ID` — the OAuth client ID
- `GOOGLE_CLIENT_SECRET` — the OAuth client secret

Redeploy after saving environment variables. Verify configuration without exposing secrets:

`https://your-domain.vercel.app/api/auth-config`

The callback must exactly match the Google OAuth authorized redirect URI:

`https://your-domain.vercel.app/api/auth/callback/google`

For local development use:

`NEXTAUTH_URL=http://localhost:3000`

and register:

`http://localhost:3000/api/auth/callback/google`
