'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useAvatarUrl } from '@/contexts/AvatarUrlContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export default function ProfilePage() {
  const { user, isLoading, token } = useAuthContext();
  const { setLatestAvatarUrl, setFetchedAvatarUrl } = useAvatarUrl();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, isLoading, router]);

  // Load avatar from DB when profile page is shown so it persists after navigation/refresh
  useEffect(() => {
    if (!user?.id || !token) return;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        const url = data.user?.avatarUrl ?? null;
        setPreviewUrl(url);
        if (url) setFetchedAvatarUrl(url);
      })
      .catch(() => {});
  }, [user?.id, token, setFetchedAvatarUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Only JPEG, JPG and PNG images are allowed.');
      event.target.value = '';
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      toast.error('File size must be 5MB or less.');
      event.target.value = '';
      return;
    }

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile || !user?.id) {
      toast.error('Please select a file to upload.');
      return;
    }
    if (!token) {
      toast.error('Please log in again to upload.');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('avatar', selectedFile);

    try {
      const response = await fetch('/api/user/avatar', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to upload avatar');
      }

      const newAvatarUrl = data.avatarUrl as string;
      setPreviewUrl(newAvatarUrl);
      setLatestAvatarUrl(newAvatarUrl);
      setFetchedAvatarUrl(newAvatarUrl);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      toast.success('Avatar updated successfully!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error uploading avatar.');
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading profile...</div>;
  }

  if (!user) {
    return null; // Should be redirected by useEffect
  }

  return (
    <div className="min-h-full p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">User Profile</h1>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Avatar
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            JPEG, JPG or PNG only. Maximum size 5MB.
          </p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6 flex items-center space-x-6">
          <div className="flex-shrink-0 h-24 w-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center ring-2 ring-gray-200">
            {previewUrl ? (
              previewUrl.startsWith('blob:') ? (
                <img src={previewUrl} alt="Avatar preview" className="w-full h-full object-cover" />
              ) : (
                <Image src={previewUrl} alt="Avatar" width={96} height={96} className="object-cover" unoptimized />
              )
            ) : (
              <span className="text-gray-400 text-5xl">👤</span>
            )}
          </div>
          <div className="flex flex-col space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Select new avatar
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-[#94c120]/10 file:text-[#94c120]
                hover:file:bg-[#94c120]/20"
            />
            {selectedFile && (
              <button
                type="button"
                onClick={handleUpload}
                disabled={isUploading}
                className="inline-flex justify-center rounded-md border border-transparent bg-[#94c120] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#7a9a1a] focus:outline-none focus:ring-2 focus:ring-[#94c120] focus:ring-offset-2 disabled:opacity-50 mt-2"
              >
                {isUploading ? 'Uploading...' : 'Upload Avatar'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Personal Information
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Details about your account.
          </p>
        </div>
        <div className="border-t border-gray-200">
          <dl>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Full name</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.firstName} {user.lastName}
              </dd>
            </div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Email address</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.email}
              </dd>
            </div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Phone number</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.phoneNumber}
              </dd>
            </div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Address</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.address || 'N/A'}
              </dd>
            </div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Wallet Balance</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                ₦{user.wallet?.balance?.toLocaleString() || 0}
              </dd>
            </div>
            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Referral Code</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.referralCode || 'N/A'}
              </dd>
            </div>
            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Points</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
                {user.points || 0}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
} 