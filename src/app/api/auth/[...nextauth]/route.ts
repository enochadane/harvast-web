import NextAuth from 'next-auth';
// import CognitoProvider from 'next-auth/providers/cognito';
import CredentialsProvider from 'next-auth/providers/credentials';

import { Amplify } from 'aws-amplify';
import { signIn, getCurrentUser, fetchAuthSession } from 'aws-amplify/auth';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.COGNITO_USER_POOL_ID!,
      userPoolClientId: process.env.COGNITO_USER_POOL_CLIENT_ID!,
      identityPoolId: '',
      loginWith: {
        phone: true,
      },
      signUpVerificationMethod: 'code',
      userAttributes: {
        phone_number: {
          required: true,
        },
      },
      allowGuestAccess: true,
      passwordFormat: {
        minLength: 8,
        requireLowercase: true,
        requireUppercase: true,
        requireNumbers: true,
        requireSpecialCharacters: true,
      },
    },
  },
});

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        phone: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          const { isSignedIn, nextStep } = await signIn({
            username: credentials?.phone!,
            password: credentials?.password,
          });

          console.log(isSignedIn, nextStep, 'isSignedIn and nextStep');

          if (isSignedIn && nextStep.signInStep === 'DONE') {
            const { userId, username } = await getCurrentUser();
            const session = await fetchAuthSession();
            console.log('session from next-auth route: ', session);
            return {
              userId,
              username,
              email: credentials?.phone,
              name: username,
              id_token: session.tokens?.idToken?.toString(),
            } as any;
          }

          return null;
        } catch (error) {
          console.error('Error fetching user data:', error);
          return null;
        }
      },
    }),
    // CognitoProvider({
    //   clientId: process.env.COGNITO_CLIENT_ID!,
    //   clientSecret: '',
    //   issuer: process.env.COGNITO_ISSUER,
    //   httpOptions: {
    //     timeout: 400000,
    //   },
    //   client: {
    //     token_endpoint_auth_method: 'none',
    //   },
    // }),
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
    async redirect({ url }) {
      return url;
    },
    async jwt({ token, account, user }) {
      console.log(token, account, user, 'jwt callback called');
      if (user) {
        token = Object.assign({}, token, {
          id_token: user.id_token,
        });
      }

      return token;
    },
    async session({ session, token }) {
      if (session) {
        session = Object.assign({}, session, {
          id_token: token.id_token,
          uuid: session.user?.name,
        });
        console.log(session, token, 'session callback');
      }
      console.log(session, token, 'session callback called');
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/auth',
  },
});

export { handler as GET, handler as POST };
