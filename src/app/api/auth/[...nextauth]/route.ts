import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { sign } from "jsonwebtoken";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          },
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            firstName: true,
            lastName: true,
            phoneNumber: true,
            address: true,
            avatarUrl: true,
            referralCode: true,
            points: true,
            password: true,
            createdAt: true,
            lastLoginAt: true,
            wallet: {
              select: {
                id: true,
                balance: true,
              },
            },
          },
        });

        if (!user || !user?.password) {
          throw new Error("Invalid credentials");
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Invalid credentials");
        }

        const now = new Date();
        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: now },
        });

        const customJwtToken = sign(
          {
            id: user.id,
            email: user.email,
            role: user.role,
          },
          process.env.NEXTAUTH_SECRET || 'your-secret-key',
          { expiresIn: '7d' }
        );

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          phoneNumber: user.phoneNumber,
          address: user.address,
          avatarUrl: user.avatarUrl,
          referralCode: user.referralCode,
          points: user.points,
          wallet: user.wallet,
          createdAt: user.createdAt,
          lastLoginAt: now,
          accessToken: customJwtToken,
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.wallet = user.wallet;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.phoneNumber = user.phoneNumber ?? '';
        token.address = user.address || null;
        token.avatarUrl = user.avatarUrl || null;
        token.referralCode = user.referralCode;
        token.points = user.points;
        token.createdAt = user.createdAt ? new Date(user.createdAt).toISOString() : undefined;
        token.lastLoginAt = user.lastLoginAt ? new Date(user.lastLoginAt).toISOString() : null;
        const accessToken = (user as unknown as { accessToken?: string }).accessToken;
        if (accessToken) token.accessToken = accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.wallet = token.wallet;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.phoneNumber = token.phoneNumber;
        session.user.address = token.address;
        session.user.avatarUrl = token.avatarUrl;
        session.user.referralCode = token.referralCode;
        session.user.points = token.points;
        session.user.createdAt = token.createdAt;
        session.user.lastLoginAt = token.lastLoginAt;
        session.accessToken = token.accessToken;
      }
      return session;
    },
  },
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
});

export { handler as GET, handler as POST }; 