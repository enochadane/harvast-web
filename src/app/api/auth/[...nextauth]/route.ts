import NextAuth from 'next-auth';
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

          if (isSignedIn && nextStep.signInStep === 'DONE') {
            const { userId, username } = await getCurrentUser();
            const session = await fetchAuthSession();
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
  ],
  callbacks: {
    async signIn({ user }): Promise<boolean> {
      try {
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
    async jwt({ token, user }) {
      const session = await fetchAuthSession({ forceRefresh: true });
      if (user) {
        token = Object.assign({}, token, {
          id_token: session.tokens?.idToken?.toString(),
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
