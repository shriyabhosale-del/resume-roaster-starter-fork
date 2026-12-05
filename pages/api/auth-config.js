export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  return res.status(200).json({
    googleClientIdConfigured: Boolean(process.env.GOOGLE_CLIENT_ID || process.env.AUTH_GOOGLE_ID),
    googleClientSecretConfigured: Boolean(process.env.GOOGLE_CLIENT_SECRET || process.env.AUTH_GOOGLE_SECRET),
    nextAuthSecretConfigured: Boolean(process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET),
    nextAuthUrl: process.env.NEXTAUTH_URL || null,
    vercelUrl: process.env.VERCEL_URL || null
  });
}
