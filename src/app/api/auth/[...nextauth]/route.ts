import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

import { Amplify } from 'aws-amplify';
import {
  signIn,
  getCurrentUser,
  fetchAuthSession,
  signOut,
  AuthError,
} from 'aws-amplify/auth';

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

const checkSubscriptionStatus = async (
  phoneNumber: string,
  idToken: string
) => {
  const params = new URLSearchParams({
    phone: phoneNumber,
  });
  const response = await fetch(
    `${process.env.BACKEND_URL}/subscriptions?${params.toString()}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: idToken,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to verify subscription.');
  }

  const subscriptionData = await response.json();

  if (subscriptionData.subscription.paymentStatus !== 'paid') {
    throw new Error('Subscription not active. Please subscribe to continue.');
  }
};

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
          const session = await fetchAuthSession();
          if (session.tokens && session.userSub) {
            await signOut();
          }

          const { isSignedIn, nextStep } = await signIn({
            username: credentials?.phone!,
            password: credentials?.password,
          });

          if (isSignedIn && nextStep.signInStep === 'DONE') {
            const { userId, username } = await getCurrentUser();
            const session = await fetchAuthSession();

            await checkSubscriptionStatus(
              credentials?.phone as string,
              session.tokens?.idToken?.toString() as string
            );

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
          console.log(error instanceof AuthError, (error as AuthError).message);
          return { error: (error as AuthError).message || 'Sign in failed' };
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user }): Promise<boolean> {
      if (!user || user.error) {
        throw new Error(user.error);
      }

      return true;
    },
    async redirect({ url }) {
      return url;
    },
    async jwt({ token, user }) {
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
