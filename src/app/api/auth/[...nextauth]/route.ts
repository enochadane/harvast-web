import NextAuth from 'next-auth';
import CognitoProvider from 'next-auth/providers/cognito';

const handler = NextAuth({
  providers: [
    CognitoProvider({
      clientId: process.env.COGNITO_CLIENT_ID!,
      clientSecret: process.env.COGNITO_CLIENT_SECRET!,
      issuer: process.env.COGNITO_ISSUER,
      httpOptions: {
        timeout: 400000,
      },
    }),
  ],
  callbacks: {
    async signIn({
      user,
      account,
      profile,
      email,
      credentials,
    }): Promise<boolean> {
      try {
        console.log(
          user,
          account,
          profile,
          email,
          credentials,
          'signin callback called'
        );
      } catch (error) {
        console.log('Error in cognito signin', error);
        return false;
      }

      if (!user) {
        return false;
      }
      return true;
    },
    async redirect({ url, baseUrl }) {
      console.log(url, baseUrl, 'redirect callback called');
      return baseUrl;
    },
    async session({ session, token }) {
      if (token.accessToken) {
        session.accessToken = token.accessToken as string;
      }
      console.log(session, token, 'session callback called');
      return session;
    },
    async jwt({ token, user, account }) {
      token.accessToken = account?.access_token;
      console.log(user, 'jwt callback called');
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/auth',
  },
});

export { handler as GET, handler as POST };
