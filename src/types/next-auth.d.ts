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
    phone_number: string;
  }

  interface Profile {
    phone_number: string;
  }
}
