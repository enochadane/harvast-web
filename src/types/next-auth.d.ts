/* eslint-disable no-unused-vars */
import NextAuth from 'next-auth';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    id_token: string;
    uuid: string;
  }

  interface User {
    id_token: string;
    phone_number: string;
    error: string;
  }

  interface Profile {
    phone_number: string;
  }

  interface Account {
    id_token: string;
    expires_at: number;
  }

  interface Token {
    accessTokenExpires: number;
  }
}
