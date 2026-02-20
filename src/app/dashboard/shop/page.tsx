'use client';

import { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'react-hot-toast';

const PLACEHOLDER_IMAGE = '/images/placeholder.png';

function ProductImage({ src, alt, width = 240, height = 240, className }: { src: string | null | undefined; alt: string; width?: number; height?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  const usePlaceholder = !src || failed;
  if (usePlaceholder) {
    return (
      <div className={`flex h-full w-full items-center justify-center bg-gray-200 ${className ?? ''}`}>
        <Image
          src={PLACEHOLDER_IMAGE}
          alt={alt}
          width={width}
          height={height}
          className="h-full w-full object-cover object-center"
          unoptimized
        />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className ?? 'h-full w-full object-cover object-center'}
      onError={() => setFailed(true)}
      unoptimized
    />
  );
}

// Define types based on your Prisma schema (Product, OrderItem)
type ProductCategory = 'CYLINDER' | 'REFILL' | 'ACCESSORY';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string | null;
  category: ProductCategory;
  stock: number;
  createdAt: string;
  updatedAt: string;
};

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<ProductCategory | 'ALL'>('ALL');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        console.log('Attempting to fetch products...');
        const response = await fetch('/api/products');
        console.log('Response received:', response.status, response.statusText);
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Fetch error details:', errorText);
          throw new Error(`Failed to fetch products: ${response.statusText}`);
        }
        const data = await response.json();
        console.log('Products fetched successfully:', data);
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'ALL' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (productId: string) => {
    // TODO: Implement add to cart functionality
    toast.success(`Added product ${productId} to cart!`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Our Products</h1>
        <p className="mt-1 text-sm text-gray-500">
          Browse our selection of quality LPG products.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#94c120] sm:text-sm sm:leading-6"
            placeholder="Search products..."
          />
        </div>
        <div className="flex items-center gap-2">
          <FunnelIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as ProductCategory | 'ALL')}
            className="rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#94c120] sm:text-sm sm:leading-6"
          >
            <option value="ALL">All Categories</option>
            <option value="CYLINDER">Cylinders</option>
            <option value="REFILL">Refills</option>
            <option value="ACCESSORY">Accessories</option>
          </select>
        </div>
      </div>

      {/* Product List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94c120] mx-auto"></div>
          <p className="mt-4 text-sm text-gray-500">Loading products...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <div className="text-center text-sm text-gray-500">
              No products found matching your criteria.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-60">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  width={240}
                  height={240}
                  className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    <Link href={`/dashboard/shop/${product.id}`}>
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product.name}
                    </Link>
                  </h3>
                  <p className="text-md font-medium text-[#94c120]">₦{product.price.toLocaleString()}</p>
                </div>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-medium ${
                    product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-orange-600' : 'text-red-600'
                  }`}>
                    Stock: {product.stock > 0 ? product.stock : 'Out of Stock'}
                  </p>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={product.stock === 0}
                    className="relative z-10 inline-flex items-center rounded-md bg-[#94c120] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#83a91d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94c120] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 