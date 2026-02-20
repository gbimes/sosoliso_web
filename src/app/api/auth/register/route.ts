import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function POST(req: Request) {
  try {
    console.log('Starting registration process...');
    const body = await req.json();
    console.log('Received request body:', { ...body, password: '[REDACTED]' });
    
    const { name, email, phone, password } = registerSchema.parse(body);
    console.log('Schema validation passed');

    // Split name into firstName and lastName
    const [firstName, ...lastNameParts] = name.split(' ');
    const lastName = lastNameParts.join(' ') || firstName;
    console.log('Name split:', { firstName, lastName });

    // Check if user already exists
    console.log('Checking for existing user...');
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { phoneNumber: phone },
        ],
      },
    });

    if (existingUser) {
      console.log('User already exists:', { email, phone });
      return NextResponse.json(
        { message: 'User with this email or phone already exists' },
        { status: 400 }
      );
    }

    // Generate referral code
    const referralCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    console.log('Generated referral code:', referralCode);

    // Hash password
    console.log('Hashing password...');
    const hashedPassword = await hash(password, 12);

    // Create user and wallet in a transaction
    console.log('Starting database transaction...');
    const user = await prisma.$transaction(async (tx) => {
      console.log('Creating user...');
      const newUser = await tx.user.create({
        data: {
          name,
          firstName,
          lastName,
          email,
          phoneNumber: phone,
          password: hashedPassword,
          referralCode,
          role: 'USER',
        },
      });
      console.log('User created:', { id: newUser.id, email: newUser.email });

      console.log('Creating wallet...');
      await tx.wallet.create({
        data: {
          userId: newUser.id,
          balance: 0,
        },
      });
      console.log('Wallet created for user:', newUser.id);

      return newUser;
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    console.log('Registration completed successfully');

    return NextResponse.json(
      { message: 'User registered successfully', user: userWithoutPassword },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error details:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      code: error instanceof PrismaClientKnownRequestError ? error.code : undefined,
    });

    if (error instanceof z.ZodError) {
      console.log('Validation error:', error.errors);
      return NextResponse.json(
        { message: 'Invalid input data', details: error.errors },
        { status: 400 }
      );
    }

    // Handle Prisma unique constraint violation
    if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
      console.log('Unique constraint violation:', error);
      return NextResponse.json(
        { message: 'A user with this email or phone already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'Something went wrong during registration', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
} 