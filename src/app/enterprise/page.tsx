'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import {
  BuildingOfficeIcon,
  UserGroupIcon,
  ChartBarIcon,
  CreditCardIcon,
  TruckIcon,
  ShieldCheckIcon,
  CogIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  CheckIcon,
  StarIcon,
} from '@heroicons/react/24/outline';

interface EnterprisePlan {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  recommended?: boolean;
  color: string;
}

interface ContactForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  monthlySpend: string;
  employeeCount: string;
  businessType: string;
  message: string;
}

const enterprisePlans: EnterprisePlan[] = [
  {
    id: 'starter',
    name: 'Starter Business',
    description: 'Perfect for small businesses and startups',
    price: '₦50K - ₦200K',
    color: 'bg-blue-500',
    features: [
      '5% volume discount on all purchases',
      'Basic usage analytics and reporting',
      'Email support',
      'Standard delivery (24-48 hours)',
      'Up to 10 employee accounts',
      'Monthly billing',
      'Basic inventory tracking',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Business',
    description: 'Ideal for growing companies with higher demands',
    price: '₦200K - ₦500K',
    color: 'bg-green-500',
    features: [
      '10% volume discount on all purchases',
      'Advanced analytics and custom reports',
      'Priority phone and email support',
      'Express delivery (12-24 hours)',
      'Up to 50 employee accounts',
      'Flexible billing options',
      'Advanced inventory management',
      'Dedicated account manager',
      'Custom credit allocation rules',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations with complex needs',
    price: '₦500K+',
    color: 'bg-purple-500',
    recommended: true,
    features: [
      '15% volume discount on all purchases',
      'Real-time analytics and predictive insights',
      '24/7 dedicated support team',
      'Same-day delivery available',
      'Unlimited employee accounts',
      'Custom billing and payment terms',
      'Full inventory and supply chain integration',
      'Dedicated enterprise manager',
      'Custom API integration',
      'White-label solutions available',
      'On-site training and setup',
      'Priority access to new features',
    ],
  },
];

const businessTypes = [
  'Restaurant & Food Service',
  'Hotel & Hospitality',
  'Manufacturing',
  'Healthcare',
  'Education',
  'Retail',
  'Construction',
  'Transportation',
  'Other',
];

const monthlySpendRanges = [
  '₦50K - ₦100K',
  '₦100K - ₦200K',
  '₦200K - ₦500K',
  '₦500K - ₦1M',
  '₦1M+',
];

const employeeCountRanges = [
  '1-10 employees',
  '11-50 employees',
  '51-100 employees',
  '101-500 employees',
  '500+ employees',
];

export default function EnterprisePage() {
  const { data: session } = useSession();
  const [selectedPlan, setSelectedPlan] = useState<string>('growth');
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState<ContactForm>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    monthlySpend: '',
    employeeCount: '',
    businessType: '',
    message: '',
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Enterprise contact form submitted:', contactForm);
    
    // Reset form
    setContactForm({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      monthlySpend: '',
      employeeCount: '',
      businessType: '',
      message: '',
    });
    setShowContactForm(false);
    
    // Show success message (you can implement toast notification here)
    alert('Thank you for your interest! Our sales team will contact you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#94c120]/10 to-white">
      {/* Header */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Enterprise Solutions
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Power your business with reliable LPG supply, bulk purchasing benefits, and comprehensive management tools designed for organizations of all sizes.
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              Transform Your Business with Smart Energy Management
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our enterprise program provides everything you need to manage LPG supply efficiently, 
              reduce costs, and ensure reliable energy for your operations.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center">
                <BuildingOfficeIcon className="h-8 w-8 text-[#94c120] mr-3" />
                <div>
                  <h3 className="font-semibold text-gray-900">Bulk Purchasing</h3>
                  <p className="text-sm text-gray-600">Volume discounts up to 15%</p>
                </div>
              </div>
              <div className="flex items-center">
                <UserGroupIcon className="h-8 w-8 text-[#94c120] mr-3" />
                <div>
                  <h3 className="font-semibold text-gray-900">Employee Management</h3>
                  <p className="text-sm text-gray-600">Unlimited user accounts</p>
                </div>
              </div>
              <div className="flex items-center">
                <ChartBarIcon className="h-8 w-8 text-[#94c120] mr-3" />
                <div>
                  <h3 className="font-semibold text-gray-900">Advanced Analytics</h3>
                  <p className="text-sm text-gray-600">Real-time insights & reporting</p>
                </div>
              </div>
              <div className="flex items-center">
                <TruckIcon className="h-8 w-8 text-[#94c120] mr-3" />
                <div>
                  <h3 className="font-semibold text-gray-900">Priority Delivery</h3>
                  <p className="text-sm text-gray-600">Same-day delivery available</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowContactForm(true)}
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-[#94c120] hover:bg-[#83a91d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#94c120]"
            >
              Get Started Today
            </button>
          </div>

          <div className="relative">
            <div className="bg-white rounded-lg shadow-xl p-8 border border-gray-200">
              <div className="text-center mb-6">
                <BuildingOfficeIcon className="h-16 w-16 text-[#94c120] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Why Choose Sosoliso Enterprise?</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-[#94c120] mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Cost Savings</h4>
                    <p className="text-sm text-gray-600">Save up to 15% with volume discounts and bulk purchasing</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-[#94c120] mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Reliable Supply</h4>
                    <p className="text-sm text-gray-600">Never run out of gas with our guaranteed supply chain</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-[#94c120] mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Dedicated Support</h4>
                    <p className="text-sm text-gray-600">24/7 support with dedicated account managers</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckIcon className="h-6 w-6 text-[#94c120] mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Advanced Analytics</h4>
                    <p className="text-sm text-gray-600">Track usage, optimize spending, and plan better</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your Enterprise Plan
            </h2>
            <p className="text-lg text-gray-600">
              Select the plan that best fits your business needs and scale as you grow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {enterprisePlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-lg shadow-lg border-2 ${
                  plan.recommended ? 'border-[#94c120]' : 'border-gray-200'
                } p-8`}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-medium bg-[#94c120] text-white">
                      <StarIcon className="h-4 w-4 mr-1" />
                      Recommended
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="text-3xl font-bold text-[#94c120] mb-2">{plan.price}</div>
                  <p className="text-sm text-gray-500">monthly spend</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-[#94c120] mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setShowContactForm(true);
                  }}
                  className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                    plan.recommended
                      ? 'bg-[#94c120] text-white hover:bg-[#83a91d]'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600">
            Contact our sales team to discuss your business needs and get a custom quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <PhoneIcon className="h-6 w-6 text-[#94c120] mr-4" />
                <div>
                  <h4 className="font-medium text-gray-900">Phone</h4>
                  <p className="text-gray-600">+234 800 SOSOLISO</p>
                  <p className="text-sm text-gray-500">Mon-Fri 8AM-6PM</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <EnvelopeIcon className="h-6 w-6 text-[#94c120] mr-4" />
                <div>
                  <h4 className="font-medium text-gray-900">Email</h4>
                  <p className="text-gray-600">enterprise@sosoliso.com</p>
                  <p className="text-sm text-gray-500">24/7 response</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <MapPinIcon className="h-6 w-6 text-[#94c120] mr-4" />
                <div>
                  <h4 className="font-medium text-gray-900">Office</h4>
                  <p className="text-gray-600">Lagos, Nigeria</p>
                  <p className="text-sm text-gray-500">Visit by appointment</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-3">What to Expect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Free consultation and needs assessment</li>
                <li>• Custom pricing based on your requirements</li>
                <li>• Dedicated account setup and training</li>
                <li>• Ongoing support and optimization</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Contact Form</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={contactForm.companyName}
                  onChange={(e) => setContactForm({ ...contactForm, companyName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Name *
                </label>
                <input
                  type="text"
                  value={contactForm.contactName}
                  onChange={(e) => setContactForm({ ...contactForm, contactName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly LPG Spend
                </label>
                <select
                  value={contactForm.monthlySpend}
                  onChange={(e) => setContactForm({ ...contactForm, monthlySpend: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                >
                  <option value="">Select range</option>
                  {monthlySpendRanges.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Number of Employees
                </label>
                <select
                  value={contactForm.employeeCount}
                  onChange={(e) => setContactForm({ ...contactForm, employeeCount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                >
                  <option value="">Select range</option>
                  {employeeCountRanges.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business Type
                </label>
                <select
                  value={contactForm.businessType}
                  onChange={(e) => setContactForm({ ...contactForm, businessType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                >
                  <option value="">Select business type</option>
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  placeholder="Tell us about your specific needs..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#94c120] text-white rounded-md font-medium hover:bg-[#83a91d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#94c120]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Contact Sales Team</h3>
                <button
                  onClick={() => setShowContactForm(false)}
                  className="text-gray-400 hover:text-gray-600 text-xl font-bold"
                >
                  ×
                </button>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={contactForm.companyName}
                      onChange={(e) => setContactForm({ ...contactForm, companyName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      value={contactForm.contactName}
                      onChange={(e) => setContactForm({ ...contactForm, contactName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Monthly Spend
                    </label>
                    <select
                      value={contactForm.monthlySpend}
                      onChange={(e) => setContactForm({ ...contactForm, monthlySpend: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    >
                      <option value="">Select range</option>
                      {monthlySpendRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Employees
                    </label>
                    <select
                      value={contactForm.employeeCount}
                      onChange={(e) => setContactForm({ ...contactForm, employeeCount: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    >
                      <option value="">Select range</option>
                      {employeeCountRanges.map((range) => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Business Type
                    </label>
                    <select
                      value={contactForm.businessType}
                      onChange={(e) => setContactForm({ ...contactForm, businessType: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    >
                      <option value="">Select type</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    placeholder="Tell us about your specific needs and requirements..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 text-sm font-medium text-white bg-[#94c120] border border-transparent rounded-md hover:bg-[#83a91d]"
                  >
                    Send Message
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