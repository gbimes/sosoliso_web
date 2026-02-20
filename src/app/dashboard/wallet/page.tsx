'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useWallet } from '@/hooks/useWallet';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  ChevronUpDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowPathIcon,
  BanknotesIcon,
  XMarkIcon,
  CreditCardIcon,
  BuildingLibraryIcon,
} from '@heroicons/react/24/outline';

type TransactionType = 'CREDIT' | 'DEBIT' | 'REFUND';

type Transaction = {
  id: string;
  walletId: string;
  type: TransactionType;
  amount: number;
  description: string;
  reference: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
  updatedAt: string;
};

type PaymentMethod = 'PAYPAL' | 'MONIEPOINT' | 'BANK_TRANSFER' | 'PAYSTACK' | 'FLUTTERWAVE' | 'OPAY' | 'PAGA' | 'QUICKTELLER' | null;

export default function WalletPage() {
  const { data: session } = useSession();
  const { wallet, transactions, loading, fetchWallet, fetchTransactions } = useWallet();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterType, setFilterType] = useState<TransactionType | 'ALL'>('ALL');
  const [topUpAmount, setTopUpAmount] = useState<string>('');
  const [isTopUpLoading, setIsTopUpLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>(null);

  useEffect(() => {
    fetchWallet();
    fetchTransactions();
  }, [fetchWallet, fetchTransactions]);

  const handleTopUpClick = () => {
    const amount = parseFloat(topUpAmount);
    if (isNaN(amount) || amount < 1000) {
      toast.error('Minimum top-up amount is ₦1,000');
      return;
    }
    setShowPaymentModal(true);
  };

  const handleCloseModal = () => {
    setShowPaymentModal(false);
    setSelectedPaymentMethod(null);
  };

  const handlePaymentMethodSelect = (method: PaymentMethod) => {
    setSelectedPaymentMethod(method);
  };

  const handlePaymentSubmit = async (paymentData: any) => {
    setIsTopUpLoading(true);
    try {
      const amount = parseFloat(topUpAmount);
      const response = await fetch('/api/wallet/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount,
          paymentMethod: selectedPaymentMethod,
          paymentData 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to process top-up');
      }

      toast.success('Payment initiated successfully!');
      setTopUpAmount('');
      handleCloseModal();
      fetchWallet();
      fetchTransactions();
    } catch (error: any) {
      console.error('Payment error:', error);
      toast.error(error.message || 'Failed to process payment. Please try again.');
    } finally {
      setIsTopUpLoading(false);
    }
  };

  const filteredTransactions = transactions
    .filter((transaction: Transaction) => {
      const matchesSearch = 
        transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.reference.toLowerCase().includes(searchQuery.toLowerCase());
      
      return (filterType === 'ALL' || transaction.type === filterType) && matchesSearch;
    })
    .sort((a: Transaction, b: Transaction) => {
      if (sortBy === 'date') {
        return sortOrder === 'asc'
          ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return sortOrder === 'asc'
          ? a.amount - b.amount
          : b.amount - a.amount;
      }
    });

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
        <h1 className="text-2xl font-semibold text-gray-900">Wallet</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your Soso Credits and view transaction history.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Balance Card */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Current Soso Credits</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-[#94c120]">
              ₦{wallet?.balance.toLocaleString() ?? '0.00'}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {wallet?.balance.toLocaleString() ?? '0'} Soso Credits
            </p>
          </div>
        </div>

        {/* Top Up Card */}
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Top Up Soso Credits</h2>
            <div className="mt-4">
              <div>
                <label htmlFor="topUpAmount" className="block text-sm font-medium text-gray-700">
                  Amount (₦)
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="topUpAmount"
                    id="topUpAmount"
                    value={topUpAmount}
                    onChange={(e) => setTopUpAmount(e.target.value)}
                    min="1000"
                    step="100"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                    placeholder="Enter amount (min. ₦1,000)"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Minimum top-up amount is ₦1,000
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleTopUpClick}
                  disabled={isTopUpLoading || !topUpAmount || parseFloat(topUpAmount) < 1000}
                  className="w-full rounded-md bg-[#94c120] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#83a91d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94c120] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Top Up Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mt-8 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#94c120] sm:text-sm sm:leading-6"
            placeholder="Search transactions by ID, description, or reference..."
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FunnelIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as TransactionType | 'ALL')}
              className="rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-[#94c120] sm:text-sm sm:leading-6"
            >
              <option value="ALL">All Types</option>
              <option value="CREDIT">Credits</option>
              <option value="DEBIT">Debits</option>
              <option value="REFUND">Refunds</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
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
      </div>

      {/* Transactions List */}
      <div className="overflow-hidden bg-white shadow sm:rounded-md">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#94c120] mx-auto"></div>
            <p className="mt-4 text-sm text-gray-500">Loading transactions...</p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="p-6 text-center text-sm text-gray-500">
            No transactions found.
          </div>
        ) : (
          <ul role="list" className="divide-y divide-gray-200">
            {filteredTransactions.map((transaction: Transaction) => (
              <li key={transaction.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      {transaction.type === 'CREDIT' ? (
                        <ArrowUpIcon className="h-5 w-5 text-green-400 mr-2" aria-hidden="true" />
                      ) : transaction.type === 'DEBIT' ? (
                        <ArrowDownIcon className="h-5 w-5 text-red-400 mr-2" aria-hidden="true" />
                      ) : (
                        <ArrowPathIcon className="h-5 w-5 text-blue-400 mr-2" aria-hidden="true" />
                      )}
                      <p className="truncate text-sm font-medium text-[#94c120]">
                        {transaction.description}
                      </p>
                      <span
                        className={`ml-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          transaction.status === 'COMPLETED'
                            ? 'bg-green-100 text-green-800'
                            : transaction.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </div>
                    <div className="ml-2 flex flex-shrink-0">
                      <p
                        className={`text-sm font-medium ${
                          transaction.type === 'CREDIT'
                            ? 'text-green-600'
                            : transaction.type === 'DEBIT'
                            ? 'text-red-600'
                            : 'text-blue-600'
                        }`}
                      >
                        {transaction.type === 'CREDIT' ? '+' : transaction.type === 'DEBIT' ? '-' : '±'}
                        ₦{transaction.amount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        Reference: {transaction.reference}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <p>
                        {format(new Date(transaction.createdAt), 'MMM d, yyyy h:mm a')}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Transaction Types Guide */}
      <div className="mt-8">
        <div className="overflow-hidden rounded-lg bg-white shadow">
          <div className="p-6">
            <h2 className="text-base font-semibold leading-6 text-gray-900">Transaction Types</h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <ArrowUpIcon className="absolute left-0 top-1 h-5 w-5 text-green-400" aria-hidden="true" />
                  Credit
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Money added to your wallet (e.g., deposits, refunds).
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <ArrowDownIcon className="absolute left-0 top-1 h-5 w-5 text-red-400" aria-hidden="true" />
                  Debit
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Money deducted from your wallet (e.g., purchases, withdrawals).
                </dd>
              </div>
              <div className="relative pl-9">
                <dt className="inline-flex items-center text-sm font-medium text-gray-500">
                  <ArrowPathIcon className="absolute left-0 top-1 h-5 w-5 text-blue-400" aria-hidden="true" />
                  Refund
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  Money returned to your wallet after a cancelled transaction.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          amount={topUpAmount}
          onClose={handleCloseModal}
          onPaymentMethodSelect={handlePaymentMethodSelect}
          selectedPaymentMethod={selectedPaymentMethod}
          onSubmit={handlePaymentSubmit}
          isLoading={isTopUpLoading}
        />
      )}
    </div>
  );
}

// Payment Modal Component
function PaymentModal({
  amount,
  onClose,
  onPaymentMethodSelect,
  selectedPaymentMethod,
  onSubmit,
  isLoading,
}: {
  amount: string;
  onClose: () => void;
  onPaymentMethodSelect: (method: PaymentMethod) => void;
  selectedPaymentMethod: PaymentMethod;
  onSubmit: (paymentData: any) => void;
  isLoading: boolean;
}) {
  const paymentMethods = [
    { id: 'PAYPAL', name: 'PayPal', icon: '💳', description: 'Pay with PayPal account' },
    { id: 'MONIEPOINT', name: 'Moniepoint', icon: '🏦', description: 'Pay with Moniepoint' },
    { id: 'BANK_TRANSFER', name: 'Bank Transfer', icon: '🏛️', description: 'Direct bank transfer' },
    { id: 'PAYSTACK', name: 'Paystack', icon: '💳', description: 'Pay with Paystack' },
    { id: 'FLUTTERWAVE', name: 'Flutterwave', icon: '🌊', description: 'Pay with Flutterwave' },
    { id: 'OPAY', name: 'OPay', icon: '📱', description: 'Pay with OPay' },
    { id: 'PAGA', name: 'Paga', icon: '💼', description: 'Pay with Paga' },
    { id: 'QUICKTELLER', name: 'Quickteller', icon: '⚡', description: 'Pay with Quickteller' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-lg bg-white shadow-xl transition-all">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Select Payment Method
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Amount Display */}
          <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
            <p className="text-sm text-gray-600">Top-up Amount</p>
            <p className="text-2xl font-bold text-[#94c120]">₦{parseFloat(amount).toLocaleString()}</p>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            {!selectedPaymentMethod ? (
              // Payment Method Selection
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => onPaymentMethodSelect(method.id as PaymentMethod)}
                    className="flex items-center space-x-4 rounded-lg border-2 border-gray-200 p-4 text-left transition-all hover:border-[#94c120] hover:bg-green-50"
                  >
                    <span className="text-3xl">{method.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              // Payment Form
              <PaymentForm
                method={selectedPaymentMethod}
                amount={amount}
                onBack={() => onPaymentMethodSelect(null)}
                onSubmit={onSubmit}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Payment Form Component
function PaymentForm({
  method,
  amount,
  onBack,
  onSubmit,
  isLoading,
}: {
  method: PaymentMethod;
  amount: string;
  onBack: () => void;
  onSubmit: (paymentData: any) => void;
  isLoading: boolean;
}) {
  const [formData, setFormData] = useState<any>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const renderForm = () => {
    switch (method) {
      case 'PAYPAL':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">PayPal Email</label>
              <input
                type="email"
                required
                value={formData.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PayPal Password</label>
              <input
                type="password"
                required
                value={formData.password || ''}
                onChange={(e) => handleChange('password', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter your PayPal password"
              />
            </div>
            <p className="text-xs text-gray-500">
              You will be redirected to PayPal to complete the payment securely.
            </p>
          </div>
        );

      case 'MONIEPOINT':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="08012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PIN</label>
              <input
                type="password"
                required
                maxLength={4}
                value={formData.pin || ''}
                onChange={(e) => handleChange('pin', e.target.value.replace(/\D/g, ''))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter 4-digit PIN"
              />
            </div>
            <p className="text-xs text-gray-500">
              Enter your Moniepoint registered phone number and PIN to authorize payment.
            </p>
          </div>
        );

      case 'BANK_TRANSFER':
        return (
          <div className="space-y-4">
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900 mb-2">Bank Details:</p>
              <div className="space-y-1 text-sm text-blue-800">
                <p><strong>Bank:</strong> Sosoliso Energy Bank</p>
                <p><strong>Account Number:</strong> 1234567890</p>
                <p><strong>Account Name:</strong> Sosoliso Energy Limited</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Your Bank Name</label>
              <select
                required
                value={formData.bankName || ''}
                onChange={(e) => handleChange('bankName', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
              >
                <option value="">Select your bank</option>
                <option value="Access Bank">Access Bank</option>
                <option value="GTBank">GTBank</option>
                <option value="First Bank">First Bank</option>
                <option value="Zenith Bank">Zenith Bank</option>
                <option value="UBA">UBA</option>
                <option value="Fidelity Bank">Fidelity Bank</option>
                <option value="Stanbic IBTC">Stanbic IBTC</option>
                <option value="Union Bank">Union Bank</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Transaction Reference</label>
              <input
                type="text"
                required
                value={formData.reference || ''}
                onChange={(e) => handleChange('reference', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter transaction reference from your bank"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Transfer Date</label>
              <input
                type="date"
                required
                value={formData.transferDate || ''}
                onChange={(e) => handleChange('transferDate', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
              />
            </div>
            <p className="text-xs text-gray-500">
              After transferring, your wallet will be credited within 24 hours after verification.
            </p>
          </div>
        );

      case 'PAYSTACK':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                required
                value={formData.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Card Number</label>
              <input
                type="text"
                required
                maxLength={19}
                value={formData.cardNumber || ''}
                onChange={(e) => handleChange('cardNumber', e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="1234 5678 9012 3456"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                <input
                  type="text"
                  required
                  maxLength={5}
                  value={formData.expiry || ''}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    const formatted = value.length >= 2 ? `${value.slice(0, 2)}/${value.slice(2, 4)}` : value;
                    handleChange('expiry', formatted);
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">CVV</label>
                <input
                  type="password"
                  required
                  maxLength={4}
                  value={formData.cvv || ''}
                  onChange={(e) => handleChange('cvv', e.target.value.replace(/\D/g, ''))}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                  placeholder="123"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Your payment will be processed securely through Paystack.
            </p>
          </div>
        );

      case 'FLUTTERWAVE':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                required
                value={formData.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="08012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
              <select
                required
                value={formData.paymentType || ''}
                onChange={(e) => handleChange('paymentType', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
              >
                <option value="">Select payment method</option>
                <option value="card">Debit/Credit Card</option>
                <option value="bank">Bank Account</option>
                <option value="ussd">USSD</option>
                <option value="mobilemoney">Mobile Money</option>
              </select>
            </div>
            <p className="text-xs text-gray-500">
              You will be redirected to Flutterwave to complete your payment.
            </p>
          </div>
        );

      case 'OPAY':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">OPay Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="08012345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PIN</label>
              <input
                type="password"
                required
                maxLength={4}
                value={formData.pin || ''}
                onChange={(e) => handleChange('pin', e.target.value.replace(/\D/g, ''))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter 4-digit PIN"
              />
            </div>
            <p className="text-xs text-gray-500">
              Enter your OPay registered phone number and PIN to authorize payment.
            </p>
          </div>
        );

      case 'PAGA':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Paga Account Number</label>
              <input
                type="text"
                required
                value={formData.accountNumber || ''}
                onChange={(e) => handleChange('accountNumber', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter your Paga account number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PIN</label>
              <input
                type="password"
                required
                maxLength={4}
                value={formData.pin || ''}
                onChange={(e) => handleChange('pin', e.target.value.replace(/\D/g, ''))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter 4-digit PIN"
              />
            </div>
            <p className="text-xs text-gray-500">
              Enter your Paga account number and PIN to authorize payment.
            </p>
          </div>
        );

      case 'QUICKTELLER':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Bank</label>
              <select
                required
                value={formData.bank || ''}
                onChange={(e) => handleChange('bank', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
              >
                <option value="">Select your bank</option>
                <option value="Access Bank">Access Bank</option>
                <option value="GTBank">GTBank</option>
                <option value="First Bank">First Bank</option>
                <option value="Zenith Bank">Zenith Bank</option>
                <option value="UBA">UBA</option>
                <option value="Fidelity Bank">Fidelity Bank</option>
                <option value="Stanbic IBTC">Stanbic IBTC</option>
                <option value="Union Bank">Union Bank</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Account Number</label>
              <input
                type="text"
                required
                value={formData.accountNumber || ''}
                onChange={(e) => handleChange('accountNumber', e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter your account number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PIN</label>
              <input
                type="password"
                required
                maxLength={4}
                value={formData.pin || ''}
                onChange={(e) => handleChange('pin', e.target.value.replace(/\D/g, ''))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#94c120] focus:ring-[#94c120] sm:text-sm"
                placeholder="Enter 4-digit PIN"
              />
            </div>
            <p className="text-xs text-gray-500">
              Enter your bank account details and PIN to authorize payment via Quickteller.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-gray-900">
          {method === 'PAYPAL' && 'PayPal Payment'}
          {method === 'MONIEPOINT' && 'Moniepoint Payment'}
          {method === 'BANK_TRANSFER' && 'Bank Transfer'}
          {method === 'PAYSTACK' && 'Paystack Payment'}
          {method === 'FLUTTERWAVE' && 'Flutterwave Payment'}
          {method === 'OPAY' && 'OPay Payment'}
          {method === 'PAGA' && 'Paga Payment'}
          {method === 'QUICKTELLER' && 'Quickteller Payment'}
        </h4>
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-gray-600 hover:text-gray-900"
        >
          ← Back
        </button>
      </div>

      {renderForm()}

      <div className="flex space-x-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 rounded-md bg-[#94c120] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#83a91d] focus:outline-none focus:ring-2 focus:ring-[#94c120] disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : `Pay ₦${parseFloat(amount).toLocaleString()}`}
        </button>
      </div>
    </form>
  );
} 