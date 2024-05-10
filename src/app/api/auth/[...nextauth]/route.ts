import NextAuth from 'next-auth';
import CognitoProvider from 'next-auth/providers/cognito';

const handler = NextAuth({
  providers: [
    CognitoProvider({
      clientId: process.env.COGNITO_CLIENT_ID!,
      clientSecret: '',
      issuer: process.env.COGNITO_ISSUER,
      httpOptions: {
        timeout: 400000,
      },
      client: {
        token_endpoint_auth_method: 'none',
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

        if (!user) {
          return false;
        }

        return true;
      } catch (error) {
        console.log('Error in cognito signin', error);
        return false;
      }
    },
    async redirect({ url, baseUrl }) {
      console.log(url, baseUrl, 'redirect callback called');
      return url;
    },
    async jwt({ token, account }) {
      if (account) {
        token = Object.assign({}, token, {
          id_token: account.id_token,
        });
      }
      return token;
    },
    async session({ session, token }) {
      if (session) {
        session = Object.assign({}, session, {
          id_token: token.id_token,
          uuid: token.sub,
        });
        console.log(session, token, 'session callback');
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/auth',
  },
});

export { handler as GET, handler as POST };
