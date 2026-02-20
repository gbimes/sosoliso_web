import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { amount, paymentMethod, paymentData } = await req.json();

    if (typeof amount !== 'number' || amount <= 0) {
      return new NextResponse('Invalid amount', { status: 400 });
    }

    if (!paymentMethod) {
      return new NextResponse('Payment method is required', { status: 400 });
    }

    // TODO: Integrate with actual payment gateways based on paymentMethod
    // For now, we'll simulate payment processing
    // In production, you would:
    // 1. Call the payment gateway API (Paystack, Flutterwave, etc.)
    // 2. Verify the payment
    // 3. Only then update the wallet balance
    
    console.log('Payment Method:', paymentMethod);
    console.log('Payment Data:', { ...paymentData, sensitive: '[REDACTED]' });

    // Start a Prisma transaction to ensure atomicity
    const result = await prisma.$transaction(async (tx) => {
      // Find the user's wallet
      const wallet = await tx.wallet.findUnique({
        where: {
          userId: session.user.id,
        },
      });

      if (!wallet) {
        throw new Error('Wallet not found');
      }

      // Update wallet balance
      const updatedWallet = await tx.wallet.update({
        where: {
          id: wallet.id,
        },
        data: {
          balance: {
            increment: amount,
          },
        },
      });

      // Generate reference based on payment method
      const reference = `${paymentMethod}-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      
      // Create a new transaction record
      const transaction = await tx.transaction.create({
        data: {
          walletId: updatedWallet.id,
          type: 'CREDIT',
          amount: amount,
          userId: session.user.id,
          reference: reference,
          status: 'PENDING', // Set to PENDING initially, update to COMPLETED after payment verification
        },
      });

      return { updatedWallet, transaction };
    });

    return NextResponse.json({
      message: 'Top-up successful',
      wallet: result.updatedWallet,
      transaction: result.transaction,
    });
  } catch (error: any) {
    console.error('Error processing top-up:', error);
    return new NextResponse(error.message || 'Internal Server Error', { status: 500 });
  }
} 