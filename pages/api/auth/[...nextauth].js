import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  ],
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, token }) {
      if (session?.user) session.user.id = token.sub || token.id;
      return session;
    },
    async jwt({ token, account, profile }) {
      if (account) token.provider = account.provider;
      if (profile?.email) token.email = profile.email;
      return token;
    }
  },
  pages: { signIn: '/' }
};

export default NextAuth(authOptions);
