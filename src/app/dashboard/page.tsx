'use client';

import { useMemo } from 'react';
import { useSession } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import {
  CurrencyDollarIcon,
  ShoppingCartIcon,
  UserGroupIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

function getWelcomeMessage(
  isNewUser: boolean,
  lastLoginAt: string | null | undefined,
  createdAt: string | undefined
): string {
  if (isNewUser) {
    return "Welcome to Sosoliso! Your journey starts here—have a look around and see what’s waiting for you.";
  }
  if (lastLoginAt) {
    const last = new Date(lastLoginAt).getTime();
    if (Date.now() - last > THIRTY_DAYS_MS) {
      const lastDate = new Date(last);
      const dateStr = lastDate.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      return `Welcome back! You last visited on ${dateStr}. We've added some exciting new offerings—here's an overview of your account.`;
    }
  }
  return "Welcome back! Here's an overview of your account.";
}

const stats = [
  {
    name: 'Soso Credits Balance',
    value: '₦0',
    icon: CurrencyDollarIcon,
    change: '+0%',
    changeType: 'increase',
  },
  {
    name: 'Active Orders',
    value: '0',
    icon: ShoppingCartIcon,
    change: '0',
    changeType: 'neutral',
  },
  {
    name: 'Loyalty Points',
    value: '0',
    icon: UserGroupIcon,
    change: '+0',
    changeType: 'increase',
  },
  {
    name: 'Monthly Spend',
    value: '₦0',
    icon: ChartBarIcon,
    change: '0%',
    changeType: 'neutral',
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  const isNewUser = searchParams.get('new') === '1';

  const fullName = session?.user?.firstName && session?.user?.lastName
    ? `${session.user.firstName} ${session.user.lastName}`
    : 'Dashboard';

  const welcomeMessage = useMemo(
    () =>
      getWelcomeMessage(
        isNewUser,
        session?.user?.lastLoginAt,
        session?.user?.createdAt
      ),
    [isNewUser, session?.user?.lastLoginAt, session?.user?.createdAt]
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">{fullName}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {welcomeMessage}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
          >
            <dt>
              <div className="absolute rounded-md bg-[#94c120] p-3">
                <stat.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">{stat.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  stat.changeType === 'increase'
                    ? 'text-[#94c120]'
                    : stat.changeType === 'decrease'
                    ? 'text-red-600'
                    : 'text-gray-500'
                }`}
              >
                {stat.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Recent Orders</h2>
            <div className="mt-6">
              <div className="text-center text-sm text-gray-500">
                No orders found. Start shopping to see your orders here.
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Recent Transactions</h2>
            <div className="mt-6">
              <div className="text-center text-sm text-gray-500">
                No transactions found. Top up your wallet to see transactions here.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 