import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

const prisma = require('../../../lib/db');

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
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
  secret: process.env.NEXTAUTH_SECRET,
  trustHost: true,
  debug: process.env.NODE_ENV === 'development',
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!user?.email || account?.provider !== 'google') return false;
      try {
        const dbUser = await prisma.user.upsert({
          where: { email: user.email },
          update: { name: user.name || null, image: user.image || null },
          create: { email: user.email, name: user.name || null, image: user.image || null }
        });
        await prisma.account.upsert({
          where: {
            provider_providerAccountId: {
              provider: account.provider,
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
            type: account.type,
            provider: account.provider,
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
        user.id = dbUser.id;
        return true;
      } catch (error) {
        console.error('Google sign-in database error:', error?.message || error);
        return false;
      }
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
