'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [showCreditsDropdown, setShowCreditsDropdown] = useState(false);
  const [showDeliveryDropdown, setShowDeliveryDropdown] = useState(false);
  const [showEnterpriseDropdown, setShowEnterpriseDropdown] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#94c120]/10 to-white relative overflow-hidden">
      {/* Logo */}
      <div className="absolute top-8 left-8 z-20">
        <img
          src="/s-logo.png"
          alt="S Logo"
          width={60}
          height={60}
          className="transition-transform duration-300 hover:scale-110 hover:rotate-3 rounded-lg shadow-lg border-2 border-white opacity-85 animate-bounce"
          style={{
            filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3)) drop-shadow(0 0 10px #ff0000)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            backdropFilter: 'blur(8px)',
            background: 'rgba(255,255,255,0.2)'
          }}
        />
      </div>

      {/* Decorative ribbon */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#94c120', stopOpacity: 0.8 }} />
              <stop offset="50%" style={{ stopColor: '#94c120', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#94c120', stopOpacity: 0.8 }} />
            </linearGradient>
            <filter id="ribbonShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
              <feOffset dx="2" dy="2" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M-120,700 C200,650 400,600 600,650 C800,700 1000,750 1200,700 C1500,650 1560,600 1560,600"
            stroke="url(#ribbonGradient)"
            strokeWidth="80"
            strokeLinecap="round"
            filter="url(#ribbonShadow)"
            className="animate-float"
          />
          <path
            d="M-120,700 C200,650 400,600 600,650 C800,700 1000,750 1200,700 C1500,650 1560,600 1560,600"
            stroke="url(#ribbonGradient)"
            strokeWidth="70"
            strokeLinecap="round"
            className="animate-float"
            style={{ filter: 'blur(2px)' }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Welcome to Sosoliso Energy
          </h1>
          <p className="text-xl text-white mb-8">
            Your trusted platform for LPG sales and distribution across Nigeria
          </p>
          <div className="space-x-4">
            <Link
              href="/auth/register"
              className="bg-[#94c120] text-white px-6 py-3 rounded-lg hover:bg-[#83a91d] transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/auth/login"
              className="bg-white text-[#94c120] px-6 py-3 rounded-lg border border-[#94c120] hover:bg-[#94c120]/10 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Soso Credits Card */}
          <div className="relative h-64 perspective-1000">
            <div 
              className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
                showCreditsDropdown ? 'rotate-y-180' : ''
              }`}
              onClick={() => {
                setShowCreditsDropdown(!showCreditsDropdown);
                setShowDeliveryDropdown(false);
                setShowEnterpriseDropdown(false);
              }}
            >
              {/* Front Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-semibold mb-4 text-[#94c120]">Soso Credits</h2>
                <p className="text-gray-600">
                  Secure wallet system, Buy credits and manage your spending easily.
                </p>
                <div className="mt-2 text-[#94c120] text-sm font-medium">
                  Click to learn more →
                </div>
              </div>
              
              {/* Back Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-4 rounded-lg shadow-xl border border-gray-200 rotate-y-180 overflow-y-auto scrollbar-hide">
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-[#94c120]">Soso Credits System</h3>
                </div>
                
                <div className="space-y-3 pb-2">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">💰 How It Works</h4>
                    <p className="text-gray-600 text-sm">
                      Soso Credits is a digital wallet system that allows you to pre-load funds for seamless LPG purchases. 
                      Credits are stored securely and can be used for any product in our catalog.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">🎁 Benefits</h4>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Instant purchases without payment delays</li>
                      <li>• Secure digital wallet with encryption</li>
                      <li>• Transaction history and spending tracking</li>
                      <li>• Loyalty rewards and bonus credits</li>
                      <li>• Family sharing and gift options</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">💳 Credit Packages</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">₦5,000</div>
                        <div className="text-gray-600">+ 5% bonus</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">₦10,000</div>
                        <div className="text-gray-600">+ 10% bonus</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">₦25,000</div>
                        <div className="text-gray-600">+ 15% bonus</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">₦50,000</div>
                        <div className="text-gray-600">+ 20% bonus</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">🔒 Security Features</h4>
                    <p className="text-gray-600 text-sm">
                      Your credits are protected with bank-level security, including two-factor authentication, 
                      transaction notifications, and fraud protection. Credits never expire and can be refunded.
                    </p>
                  </div>
                  
                  <div className="pt-2">
                    <Link
                      href="/auth/register"
                      className="inline-block bg-[#94c120] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#83a91d] transition-colors"
                    >
                      Get Started with Credits
                    </Link>
                  </div>
                </div>
                
                {/* Scroll indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
          
          {/* Safe Delivery Card */}
          <div className="relative h-64 perspective-1000">
            <div 
              className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
                showDeliveryDropdown ? 'rotate-y-180' : ''
              }`}
              onClick={() => {
                setShowDeliveryDropdown(!showDeliveryDropdown);
                setShowCreditsDropdown(false);
                setShowEnterpriseDropdown(false);
              }}
            >
              {/* Front Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-semibold mb-4 text-[#94c120]">Safe Delivery</h2>
                <p className="text-gray-600">
                  Secure delivery with unique codes. Track your order and confirm delivery safely.
                </p>
                <div className="mt-2 text-[#94c120] text-sm font-medium">
                  Click to learn more →
                </div>
              </div>
              
              {/* Back Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-4 rounded-lg shadow-xl border border-gray-200 rotate-y-180 overflow-y-auto scrollbar-hide">
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-[#94c120]">Safe Delivery System</h3>
                </div>
                
                <div className="space-y-3 pb-2">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">🚚 How It Works</h4>
                    <p className="text-gray-600 text-sm">
                      Our safe delivery system uses unique verification codes to ensure your LPG reaches you securely. 
                      Every delivery is tracked and requires confirmation before completion.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">✅ Safety Features</h4>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Unique delivery codes for each order</li>
                      <li>• Real-time GPS tracking of delivery vehicles</li>
                      <li>• Photo confirmation of delivery location</li>
                      <li>• SMS notifications at each delivery stage</li>
                      <li>• Secure handover with code verification</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">📱 Delivery Process</h4>
                    <div className="space-y-2 text-sm">
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">1. Order Confirmation</div>
                        <div className="text-gray-600">Receive unique delivery code via SMS</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">2. Vehicle Dispatch</div>
                        <div className="text-gray-600">Track delivery vehicle in real-time</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">3. Arrival Notification</div>
                        <div className="text-gray-600">SMS alert when driver arrives</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">4. Code Verification</div>
                        <div className="text-gray-600">Verify delivery code with driver</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">🛡️ Security Measures</h4>
                    <p className="text-gray-600 text-sm">
                      All deliveries are insured and monitored. Our drivers are verified professionals with 
                      background checks. Delivery codes expire after use and cannot be reused.
                    </p>
                  </div>
                  
                  <div className="pt-2">
                    <Link
                      href="/auth/register"
                      className="inline-block bg-[#94c120] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#83a91d] transition-colors"
                    >
                      Experience Safe Delivery
                    </Link>
                  </div>
                </div>
                
                {/* Scroll indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
          
          {/* Enterprise Solutions Card */}
          <div className="relative h-64 perspective-1000">
            <div 
              className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
                showEnterpriseDropdown ? 'rotate-y-180' : ''
              }`}
              onClick={() => {
                setShowEnterpriseDropdown(!showEnterpriseDropdown);
                setShowCreditsDropdown(false);
                setShowDeliveryDropdown(false);
              }}
            >
              {/* Front Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h2 className="text-xl font-semibold mb-4 text-[#94c120]">Enterprise Solutions</h2>
                <p className="text-gray-600">
                  Special programs for businesses. Manage bulk purchases and employee allocations.
                </p>
                <div className="mt-2 text-[#94c120] text-sm font-medium">
                  Click to learn more →
                </div>
              </div>
              
              {/* Back Face */}
              <div className="absolute inset-0 w-full h-full backface-hidden bg-white p-4 rounded-lg shadow-xl border border-gray-200 rotate-y-180 overflow-y-auto scrollbar-hide">
                <div className="mb-3">
                  <h3 className="text-lg font-bold text-[#94c120]">Enterprise Solutions</h3>
                </div>
                
                <div className="space-y-3 pb-2">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">🏢 Business Solutions</h4>
                    <p className="text-gray-600 text-sm">
                      Our enterprise program is designed for businesses, hotels, restaurants, and organizations 
                      that need reliable LPG supply with bulk purchasing benefits and employee management tools.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">💼 Key Features</h4>
                    <ul className="text-gray-600 text-sm space-y-1">
                      <li>• Bulk purchasing with volume discounts</li>
                      <li>• Employee credit allocation system</li>
                      <li>• Detailed usage analytics and reporting</li>
                      <li>• Dedicated account management</li>
                      <li>• Priority delivery and support</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">📊 Business Plans</h4>
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">Starter Business</div>
                        <div className="text-gray-600">₦50K-200K monthly • 5% discount • Basic reporting</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">Growth Business</div>
                        <div className="text-gray-600">₦200K-500K monthly • 10% discount • Advanced analytics</div>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <div className="font-medium text-[#94c120]">Enterprise</div>
                        <div className="text-gray-600">₦500K+ monthly • 15% discount • Dedicated manager</div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">👥 Employee Management</h4>
                    <p className="text-gray-600 text-sm">
                      Allocate credits to employees, set spending limits, and track usage patterns. 
                      Generate reports for expense management and budget planning.
                    </p>
                  </div>
                  
                  <div className="pt-2">
                    <Link
                      href="/enterprise"
                      className="inline-block bg-[#94c120] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#83a91d] transition-colors"
                    >
                      Contact Sales Team
                    </Link>
                  </div>
                </div>
                
                {/* Scroll indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
