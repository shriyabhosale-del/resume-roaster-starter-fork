import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

const prisma = require('../../../lib/db');

const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.AUTH_GOOGLE_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || process.env.AUTH_GOOGLE_SECRET;

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: googleClientId,
      clientSecret: googleClientSecret,
      authorization: {
        params: {
          prompt: 'select_account',
          access_type: 'offline',
          response_type: 'code'
        }
      }
    })
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  trustHost: true,
  debug: false,
  callbacks: {
    async signIn({ user, account }) {
      if (!user?.email) return false;
      if (account?.provider && account.provider !== 'google') return false;

      try {
        const dbUser = await prisma.user.upsert({
          where: { email: user.email },
          update: { name: user.name || null, image: user.image || null },
          create: { email: user.email, name: user.name || null, image: user.image || null }
        });

        if (account?.providerAccountId) {
          await prisma.account.upsert({
            where: {
              provider_providerAccountId: {
                provider: 'google',
                providerAccountId: account.providerAccountId
              }
            },
            update: {
              userId: dbUser.id,
              access_token: account.access_token || null,
              refresh_token: account.refresh_token || null,
              expires_at: account.expires_at || null,
              token_type: account.token_type || null,
              scope: account.scope || null,
              id_token: account.id_token || null,
              session_state: account.session_state || null
            },
            create: {
              userId: dbUser.id,
              type: account.type || 'oauth',
              provider: 'google',
              providerAccountId: account.providerAccountId,
              access_token: account.access_token || null,
              refresh_token: account.refresh_token || null,
              expires_at: account.expires_at || null,
              token_type: account.token_type || null,
              scope: account.scope || null,
              id_token: account.id_token || null,
              session_state: account.session_state || null
            }
          });
        }

        user.id = dbUser.id;
      } catch (error) {
        console.error('Google sign-in database persistence failed:', error?.message || error);
        user.id = user.id || `google:${account?.providerAccountId || 'unknown'}`;
      }

      return true;
    },
    async session({ session, token }) {
      if (session?.user) session.user.id = token.sub || token.id;
      return session;
    },
    async jwt({ token, user, account, profile }) {
      if (user?.id) token.id = user.id;
      if (account) token.provider = account.provider;
      if (profile?.email) token.email = profile.email;
      return token;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return `${baseUrl}/upload`;
    }
  },
  pages: {
    signIn: '/',
    error: '/auth/error'
  }
};

export default NextAuth(authOptions);
