'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useOrders } from '@/hooks/useOrders';
import Link from 'next/link';
import { format } from 'date-fns';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronUpDownIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

type OrderStatus = 'PENDING' | 'CONFIRMED' | 'DISPATCHED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';

const statusColors: Record<OrderStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-[#94c120] text-white',
  DISPATCHED: 'bg-purple-100 text-purple-800',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

const statusIcons: Record<OrderStatus, typeof CheckCircleIcon> = {
  PENDING: ClockIcon,
  CONFIRMED: CheckCircleIcon,
  DISPATCHED: TruckIcon,
  OUT_FOR_DELIVERY: TruckIcon,
  DELIVERED: CheckCircleIcon,
  CANCELLED: XCircleIcon,
};

type OrderItem = {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product: {
    name: string;
    description: string;
    image?: string;
  };
};

type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  deliveryCode?: string;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
};

export default function OrdersPage() {
  const { data: session } = useSession();
  const { orders, loading, fetchOrders, cancelOrder } = useOrders();
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'cancelled'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = orders
    .filter((order: Order) => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.deliveryAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.deliveryCode?.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (activeTab === 'active') {
        return !['DELIVERED', 'CANCELLED'].includes(order.status) && matchesSearch;
      } else if (activeTab === 'completed') {
        return order.status === 'DELIVERED' && matchesSearch;
      } else {
        return order.status === 'CANCELLED' && matchesSearch;
      }
    })
    .sort((a: Order, b: Order) => {
      if (sortBy === 'date') {
        return sortOrder === 'asc'
          ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return sortOrder === 'asc'
          ? a.totalAmount - b.totalAmount
          : b.totalAmount - a.totalAmount;
      }
    });

  const handleCancelOrder = async (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await cancelOrder(orderId);
      } catch (error) {
        // Error is already handled in the hook
      }
    }
  };

  const toggleSort = (type: 'date' | 'amount') => {
    if (sortBy === type) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(type);
      setSortOrder('desc');
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage your LPG orders.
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
            placeholder="Search orders by ID, address, or delivery code..."
          />
        </div>
        <div className="flex items-center gap-2">
          <FunnelIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
          <select
            value={sortBy}
            onChange={(e) => toggleSort(e.target.value as 'date' | 'amount')}
            className="rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#94c120] sm:text-sm sm:leading-6"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
          </select>
          <button
            onClick={() => toggleSort(sortBy)}
            className="rounded-md p-1.5 text-gray-400 hover:text-gray-500"
          >
            <ChevronUpDownIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Order Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('active')}
            className={`
              whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium
              ${
                activeTab === 'active'
                  ? 'border-[#94c120] text-[#94c120]'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }
            `}
          >
            Active Orders
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`
              whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium
              ${
                activeTab === 'completed'
                  ? 'border-[#94c120] text-[#94c120]'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }
            `}
          >
            Completed
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`
              whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium
              ${
                activeTab === 'cancelled'
                  ? 'border-[#94c120] text-[#94c120]'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              }
            `}
          >
            Cancelled
          </button>
        </nav>
      </div>

      {/* Orders List */}
      <div className="mt-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94c120] mx-auto"></div>
            <p className="mt-4 text-sm text-gray-500">Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="p-6">
              <div className="text-center text-sm text-gray-500">
                {activeTab === 'active' ? (
                  <div>
                    <p>No active orders found.</p>
                    <Link
                      href="/dashboard/shop"
                      className="mt-2 inline-block text-[#94c120] hover:text-[#83a91d]"
                    >
                      Start shopping
                    </Link>
                  </div>
                ) : (
                  <p>No {activeTab} orders found.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden bg-white shadow sm:rounded-md">
            <ul role="list" className="divide-y divide-gray-200">
              {filteredOrders.map((order: Order) => {
                const StatusIcon = statusIcons[order.status];
                return (
                  <li key={order.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <StatusIcon className="h-5 w-5 text-gray-400 mr-2" aria-hidden="true" />
                          <p className="truncate text-sm font-medium text-[#94c120]">
                            Order #{order.id.slice(-6)}
                          </p>
                          <span
                            className={`ml-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              statusColors[order.status]
                            }`}
                          >
                            {order.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="ml-2 flex flex-shrink-0">
                          <p className="text-sm font-medium text-gray-900">
                            ₦{order.totalAmount.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                          </p>
                          <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                            {order.deliveryAddress}
                          </p>
                          {order.deliveryCode && (
                            <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                              Delivery Code: {order.deliveryCode}
                            </p>
                          )}
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>
                            Placed on{' '}
                            {format(new Date(order.createdAt), 'MMM d, yyyy h:mm a')}
                          </p>
                        </div>
                      </div>
                      {order.status === 'PENDING' && (
                        <div className="mt-4">
                          <button
                            onClick={() => handleCancelOrder(order.id)}
                            className="text-sm font-medium text-red-600 hover:text-red-500"
                          >
                            Cancel Order
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Order Status Guide */}
      <div className="mt-8">
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Order Status Guide</h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <ClockIcon className="absolute left-0 top-1 h-5 w-5 text-yellow-400" aria-hidden="true" />
                  Pending
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order has been received and is being processed.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <CheckCircleIcon className="absolute left-0 top-1 h-5 w-5 text-[#94c120]" aria-hidden="true" />
                  Confirmed
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order has been confirmed and is being prepared for delivery.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <TruckIcon className="absolute left-0 top-1 h-5 w-5 text-purple-400" aria-hidden="true" />
                  Dispatched
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order has been dispatched and is on its way.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <TruckIcon className="absolute left-0 top-1 h-5 w-5 text-indigo-400" aria-hidden="true" />
                  Out for Delivery
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order is out for delivery. Please be ready to receive it.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <CheckCircleIcon className="absolute left-0 top-1 h-5 w-5 text-green-400" aria-hidden="true" />
                  Delivered
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order has been delivered successfully.
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <XCircleIcon className="absolute left-0 top-1 h-5 w-5 text-red-400" aria-hidden="true" />
                  Cancelled
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Your order has been cancelled.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
} 