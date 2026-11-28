import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).refine((value) => Buffer.byteLength(value) <= 72),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, password: { type: "password" } },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        const email = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
        const passwordHash = process.env.BISHOPRIC_PASSWORD_HASH;

        if (!parsed.success || !email || !passwordHash) return null;

        const passwordMatches = await compare(parsed.data.password, passwordHash);
        if (!passwordMatches || parsed.data.email !== email) return null;

        return { id: "bishopric", name: "Bishopric", email };
      },
    }),
  ],
});
