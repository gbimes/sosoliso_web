'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import {
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  PlusIcon,
  DocumentTextIcon,
  TruckIcon,
  CreditCardIcon,
  UserIcon,
  CogIcon,
} from '@heroicons/react/24/outline';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: string;
  updatedAt: string;
}

interface SupportCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  faqCount: number;
}

const supportCategories: SupportCategory[] = [
  {
    id: 'account',
    name: 'Account & Profile',
    description: 'Help with account management and profile settings',
    icon: UserIcon,
    color: 'bg-blue-500',
    faqCount: 8,
  },
  {
    id: 'delivery',
    name: 'Delivery & Orders',
    description: 'Track orders and resolve delivery issues',
    icon: TruckIcon,
    color: 'bg-green-500',
    faqCount: 12,
  },
  {
    id: 'payment',
    name: 'Payment & Billing',
    description: 'Soso Credits, wallet, and payment issues',
    icon: CreditCardIcon,
    color: 'bg-purple-500',
    faqCount: 10,
  },
  {
    id: 'technical',
    name: 'Technical Support',
    description: 'App issues and technical problems',
    icon: CogIcon,
    color: 'bg-orange-500',
    faqCount: 6,
  },
];

const faqData: FAQItem[] = [
  // Account & Profile
  {
    id: '1',
    question: 'How do I update my profile information?',
    answer: 'Go to your Profile page in the dashboard and click "Edit Profile" to update your personal information, address, and contact details.',
    category: 'account',
  },
  {
    id: '2',
    question: 'How do I change my password?',
    answer: 'You can change your password by going to Profile > Security Settings. You\'ll need to enter your current password and then set a new one.',
    category: 'account',
  },
  {
    id: '3',
    question: 'How do I upload a profile picture?',
    answer: 'On your Profile page, choose a file and click "Upload Avatar". Supported formats are JPEG, JPG and PNG only, up to 5MB.',
    category: 'account',
  },
  
  // Delivery & Orders
  {
    id: '4',
    question: 'How do I track my order?',
    answer: 'Go to Orders in your dashboard to see all your orders. Click on any order to view detailed tracking information and delivery status.',
    category: 'delivery',
  },
  {
    id: '5',
    question: 'What if my delivery is delayed?',
    answer: 'If your delivery is delayed, you\'ll receive SMS notifications. You can also contact our support team for real-time updates on your order.',
    category: 'delivery',
  },
  {
    id: '6',
    question: 'How do I report a delivery issue?',
    answer: 'Use the "Report Issue" button on your order details page, or create a support ticket in the Support section. Include your order number for faster resolution.',
    category: 'delivery',
  },
  
  // Payment & Billing
  {
    id: '7',
    question: 'How do I add credits to my wallet?',
    answer: 'Go to Wallet > Top Up and select your preferred amount. You can pay using bank transfer, card payment, or mobile money.',
    category: 'payment',
  },
  {
    id: '8',
    question: 'What payment methods are accepted?',
    answer: 'We accept bank transfers, debit/credit cards, and mobile money payments. All payments are processed securely through our payment partners.',
    category: 'payment',
  },
  {
    id: '9',
    question: 'How do I get a refund?',
    answer: 'To request a refund, create a support ticket with your order details. Refunds are processed within 3-5 business days to your original payment method.',
    category: 'payment',
  },
  
  // Technical Support
  {
    id: '10',
    question: 'The app is not loading properly',
    answer: 'Try refreshing the page or clearing your browser cache. If the issue persists, check your internet connection or try accessing from a different device.',
    category: 'technical',
  },
  {
    id: '11',
    question: 'I can\'t log into my account',
    answer: 'First, try resetting your password. If that doesn\'t work, contact our support team with your email address for assistance.',
    category: 'technical',
  },
];

const mockTickets: SupportTicket[] = [
  {
    id: '1',
    title: 'Delivery not received',
    description: 'Order #12345 was supposed to be delivered yesterday but I haven\'t received it yet.',
    category: 'delivery',
    status: 'open',
    priority: 'high',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    title: 'Wallet top-up failed',
    description: 'I tried to top up ₦10,000 but the transaction failed. Money was deducted from my account.',
    category: 'payment',
    status: 'in-progress',
    priority: 'urgent',
    createdAt: '2024-01-14T15:45:00Z',
    updatedAt: '2024-01-15T09:20:00Z',
  },
];

export default function SupportPage() {
  const { data: session } = useSession();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: '',
    description: '',
    category: 'account',
    priority: 'medium' as const,
  });

  const filteredFAQ = faqData.filter(faq => 
    selectedCategory === 'all' || faq.category === selectedCategory
  );

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicket.title.trim() || !newTicket.description.trim()) return;

    // Here you would typically send the ticket to your backend
    console.log('Creating ticket:', newTicket);
    
    // Reset form
    setNewTicket({
      title: '',
      description: '',
      category: 'account',
      priority: 'medium',
    });
    setShowTicketForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-full p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Support Center</h1>
        <p className="mt-1 text-sm text-gray-500">
          Get help with your account, orders, payments, and technical issues.
        </p>
      </div>

      {/* Quick Contact */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <PhoneIcon className="h-8 w-8 text-[#94c120] mr-4" />
            <div>
              <h3 className="font-semibold text-gray-900">Phone Support</h3>
              <p className="text-sm text-gray-500">+234 800 SOSOLISO</p>
              <p className="text-xs text-gray-400">Mon-Fri 8AM-6PM</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <EnvelopeIcon className="h-8 w-8 text-[#94c120] mr-4" />
            <div>
              <h3 className="font-semibold text-gray-900">Email Support</h3>
              <p className="text-sm text-gray-500">support@sosoliso.com</p>
              <p className="text-xs text-gray-400">24/7 response</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <ChatBubbleLeftRightIcon className="h-8 w-8 text-[#94c120] mr-4" />
            <div>
              <h3 className="font-semibold text-gray-900">Live Chat</h3>
              <p className="text-sm text-gray-500">Available now</p>
              <p className="text-xs text-gray-400">Instant help</p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Categories */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">How can we help?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`p-4 rounded-lg border-2 transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#94c120] bg-[#94c120]/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <QuestionMarkCircleIcon className="h-6 w-6 text-[#94c120] mr-3" />
              <div className="text-left">
                <h3 className="font-medium text-gray-900">All Topics</h3>
                <p className="text-sm text-gray-500">Browse all help articles</p>
              </div>
            </div>
          </button>
          
          {supportCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-lg border-2 transition-colors ${
                selectedCategory === category.id
                  ? 'border-[#94c120] bg-[#94c120]/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <category.icon className={`h-6 w-6 ${category.color.replace('bg-', 'text-')} mr-3`} />
                <div className="text-left">
                  <h3 className="font-medium text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.faqCount} articles</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h2>
          <button
            onClick={() => setShowTicketForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#94c120] hover:bg-[#83a91d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#94c120]"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Ticket
          </button>
        </div>
        
        <div className="space-y-2">
          {filteredFAQ.map((faq) => (
            <div key={faq.id} className="bg-white rounded-lg shadow-sm border border-gray-200">
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                {expandedFAQ === faq.id ? (
                  <ChevronUpIcon className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                )}
              </button>
              {expandedFAQ === faq.id && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Support Tickets */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">My Support Tickets</h2>
        {mockTickets.length > 0 ? (
          <div className="space-y-4">
            {mockTickets.map((ticket) => (
              <div key={ticket.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                        {ticket.status.replace('-', ' ')}
                      </span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{ticket.title}</h3>
                    <p className="text-gray-600 mb-4">{ticket.description}</p>
                    
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500">
                        Ticket #{ticket.id}
                      </span>
                      <span className="text-sm text-gray-500">
                        Updated {new Date(ticket.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No support tickets yet</h3>
            <p className="text-gray-500 mb-4">
              If you need help, create a new support ticket and we'll get back to you as soon as possible.
            </p>
            <button
              onClick={() => setShowTicketForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#94c120] hover:bg-[#83a91d]"
            >
              Create Your First Ticket
            </button>
          </div>
        )}
      </div>

      {/* Create Ticket Modal */}
      {showTicketForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create Support Ticket</h3>
              <form onSubmit={handleCreateTicket}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={newTicket.title}
                    onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    placeholder="Brief description of your issue..."
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={newTicket.category}
                    onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  >
                    {supportCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    value={newTicket.priority}
                    onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newTicket.description}
                    onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    placeholder="Please provide detailed information about your issue..."
                    required
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowTicketForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-[#94c120] border border-transparent rounded-md hover:bg-[#83a91d]"
                  >
                    Create Ticket
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 