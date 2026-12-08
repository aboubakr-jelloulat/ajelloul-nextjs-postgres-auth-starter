import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcrypt-ts';
import { getUser } from 'app/db';
import { authConfig } from 'app/auth.config';

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize({ email, password }) {
        if (typeof email !== 'string' || typeof password !== 'string') return null;
        const [user] = await getUser(email);
        if (!user?.password || !(await compare(password, user.password))) return null;
        return { id: String(user.id), email: user.email, name: user.name };
      },
    }),
  ],
});
