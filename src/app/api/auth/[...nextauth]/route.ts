import NextAuth from 'next-auth';
import CognitoProvider from 'next-auth/providers/cognito';

async function refreshAccessToken(token: any) {
  try {
    const refreshedTokensResponse = await fetch(
      'https://cognito-idp.us-west-2.amazonaws.com',
      {
        headers: {
          'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth',
          'Content-Type': 'application/x-amz-json-1.1',
        },
        method: 'POST',
        body: JSON.stringify({
          AuthFlow: 'REFRESH_TOKEN_AUTH',
          ClientId: process.env.COGNITO_CLIENT_ID,
          UserPoolId: process.env.COGNITO_USER_POOL_ID,
          AuthParameters: {
            REFRESH_TOKEN: token.refreshToken,
            SECRET_HASH: process.env.COGNITO_CLIENT_SECRET,
          },
        }),
      }
    );

    const refreshedTokens = await refreshedTokensResponse.json();

    if (!refreshedTokensResponse.ok) {
      throw refreshedTokens;
    }

    return {
      ...token,
      accessToken: refreshedTokens.AuthenticationResult.AccessToken,
      id_token: refreshedTokens.AuthenticationResult.IdToken,
      accessTokenExpires:
        Date.now() + refreshedTokens.AuthenticationResult.ExpiresIn * 1000,
      refreshToken:
        refreshedTokens.AuthenticationResult.RefreshToken ?? token.refreshToken, // Fall back to old refresh token
    };
  } catch (error) {
    return {
      ...token,
      error: 'RefreshAccessTokenError',
    };
  }
}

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
    async jwt({ token, account, user }) {
      if (account) {
        token = Object.assign({}, token, {
          id_token: account.id_token,
        });
      }
      // return token;
      if (account && user) {
        if (account['provider'] === 'cognito') {
          token.accessToken = account?.access_token;
          const tokenParsed = JSON.parse(
            Buffer.from(account?.id_token.split('.')[1], 'base64').toString()
          );
          token.username = tokenParsed['cognito:username'];
          token.refreshToken = account?.refresh_token;
          token.accessTokenExpires = account.expires_at * 1000;
        }
      }
      // Return previous token if the access token has not expired yet
      if (Date.now() < ((token.accessTokenExpires as number) ?? 0)) {
        return token;
      }

      // Access token has expired, try to update it
      return refreshAccessToken(token);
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
