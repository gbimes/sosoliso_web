import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        isActive: true
      }
    });

    // Ensure all image paths are local
    const productsWithLocalImages = products.map(product => ({
      ...product,
      image: product.image?.startsWith('http') ? '/images/placeholder.png' : product.image
    }));

    return NextResponse.json(productsWithLocalImages);
  } catch (error) {
    console.error('Error fetching products:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
} 