const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');
  
  const products = [
    {
      name: '12.5kg LPG Cylinder (Empty)',
      description: 'High-quality, empty 12.5kg LPG cylinder, perfect for refilling.',
      price: 2500000, // Price in kobo (25,000 NGN)
      image: '/images/12_5kg_empty.png',
      category: 'CYLINDER',
      stock: 50,
      isActive: true,
    },
    {
      name: '6kg LPG Cylinder (Empty)',
      description: 'Compact and durable 6kg empty LPG cylinder, ideal for small households.',
      price: 1500000, // Price in kobo (15,000 NGN)
      image: '/images/6kg_empty.png',
      category: 'CYLINDER',
      stock: 75,
      isActive: true,
    },
    {
      name: '12.5kg LPG Refill',
      description: 'Refill for 12.5kg LPG cylinders. Get full value for your money.',
      price: 1200000, // Price in kobo (12,000 NGN)
      image: '/images/12_5kg_refill.png',
      category: 'REFILL',
      stock: 200,
      isActive: true,
    },
    {
      name: '6kg LPG Refill',
      description: 'Refill for 6kg LPG cylinders. Convenient and affordable.',
      price: 600000, // Price in kobo (6,000 NGN)
      image: '/images/6kg_refill.png',
      category: 'REFILL',
      stock: 300,
      isActive: true,
    },
    {
      name: 'LPG Regulator',
      description: 'Standard LPG gas regulator with a high-pressure hose.',
      price: 450000, // Price in kobo (4,500 NGN)
      image: '/images/lpg_regulator.png',
      category: 'ACCESSORY',
      stock: 150,
      isActive: true,
    },
    {
      name: 'LPG Hose (2 Meters)',
      description: 'Durable 2-meter LPG hose, essential for safe gas connections.',
      price: 150000, // Price in kobo (1,500 NGN)
      image: '/images/lpg_hose.png',
      category: 'ACCESSORY',
      stock: 100,
      isActive: true,
    },
  ];

  console.log('Attempting to create products...');
  for (const productData of products) {
    try {
      console.log(`Creating product: ${productData.name}`);
      const product = await prisma.product.create({
        data: productData,
      });
      console.log(`Successfully created product: ${product.name} with ID: ${product.id}`);
    } catch (error) {
      console.error(`Error creating product ${productData.name}:`, error);
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 