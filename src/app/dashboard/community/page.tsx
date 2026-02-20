'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import {
  ChatBubbleLeftRightIcon,
  FireIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  UserGroupIcon,
  HeartIcon,
  BookmarkIcon,
  ShareIcon,
  PlusIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

interface CommunityPost {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  category: string;
  likes: number;
  comments: number;
  createdAt: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

interface CommunityCategory {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  postCount: number;
}

const categories: CommunityCategory[] = [
  {
    id: 'safety-tips',
    name: 'Safety Tips',
    description: 'Share and learn about LPG safety practices',
    icon: ShieldCheckIcon,
    color: 'bg-red-500',
    postCount: 24,
  },
  {
    id: 'usage-advice',
    name: 'Usage Advice',
    description: 'Tips for efficient LPG usage and maintenance',
    icon: LightBulbIcon,
    color: 'bg-yellow-500',
    postCount: 18,
  },
  {
    id: 'troubleshooting',
    name: 'Troubleshooting',
    description: 'Help with common LPG issues and solutions',
    icon: FireIcon,
    color: 'bg-orange-500',
    postCount: 15,
  },
  {
    id: 'general',
    name: 'General Discussion',
    description: 'General topics about energy and community',
    icon: ChatBubbleLeftRightIcon,
    color: 'bg-blue-500',
    postCount: 32,
  },
];

const mockPosts: CommunityPost[] = [
  {
    id: '1',
    title: 'Essential Safety Checklist for LPG Usage',
    content: 'Here are the key safety measures every LPG user should follow...',
    author: { name: 'Sarah Johnson' },
    category: 'safety-tips',
    likes: 45,
    comments: 12,
    createdAt: '2 hours ago',
  },
  {
    id: '2',
    title: 'How to Check for Gas Leaks at Home',
    content: 'A simple soap and water solution can help you detect leaks...',
    author: { name: 'Mike Chen' },
    category: 'safety-tips',
    likes: 38,
    comments: 8,
    createdAt: '5 hours ago',
  },
  {
    id: '3',
    title: 'Best Practices for LPG Cylinder Storage',
    content: 'Proper storage can extend the life of your cylinders...',
    author: { name: 'Aisha Bello' },
    category: 'usage-advice',
    likes: 29,
    comments: 15,
    createdAt: '1 day ago',
  },
  {
    id: '4',
    title: 'Troubleshooting: Weak Flame Issues',
    content: 'If you\'re experiencing weak flames, try these solutions...',
    author: { name: 'David Wilson' },
    category: 'troubleshooting',
    likes: 22,
    comments: 6,
    createdAt: '2 days ago',
  },
  {
    id: '5',
    title: 'Community Meetup: Lagos Energy Forum',
    content: 'Join us for the monthly energy forum in Lagos...',
    author: { name: 'Community Admin' },
    category: 'general',
    likes: 67,
    comments: 23,
    createdAt: '3 days ago',
  },
];

export default function CommunityPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<CommunityPost[]>(mockPosts);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'general' });

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const handleBookmark = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const post: CommunityPost = {
      id: Date.now().toString(),
      title: newPost.title,
      content: newPost.content,
      author: { name: session?.user?.firstName + ' ' + session?.user?.lastName || 'Anonymous' },
      category: newPost.category,
      likes: 0,
      comments: 0,
      createdAt: 'Just now',
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', category: 'general' });
    setShowNewPostForm(false);
  };

  return (
    <div className="min-h-full p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Community</h1>
            <p className="mt-1 text-sm text-gray-500">
              Connect with fellow LPG users, share tips, and get help from the community.
            </p>
          </div>
          <button
            onClick={() => setShowNewPostForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#94c120] hover:bg-[#83a91d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#94c120]"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            New Post
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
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
              <UserGroupIcon className="h-6 w-6 text-[#94c120] mr-3" />
              <div className="text-left">
                <h3 className="font-medium text-gray-900">All Topics</h3>
                <p className="text-sm text-gray-500">Browse all discussions</p>
              </div>
            </div>
          </button>
          
          {categories.map((category) => (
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
                  <p className="text-sm text-gray-500">{category.postCount} posts</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
          />
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    post.category === 'safety-tips' ? 'bg-red-100 text-red-800' :
                    post.category === 'usage-advice' ? 'bg-yellow-100 text-yellow-800' :
                    post.category === 'troubleshooting' ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {categories.find(c => c.id === post.category)?.name}
                  </span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">{post.createdAt}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{post.content}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-1 text-sm ${
                        post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <HeartIcon className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
                      <ChatBubbleLeftRightIcon className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
                      <ShareIcon className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                  </div>
                  
                  <button
                    onClick={() => handleBookmark(post.id)}
                    className={`text-sm ${
                      post.isBookmarked ? 'text-[#94c120]' : 'text-gray-500 hover:text-[#94c120]'
                    }`}
                  >
                    <BookmarkIcon className={`h-4 w-4 ${post.isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Post Modal */}
      {showNewPostForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Post</h3>
              <form onSubmit={handleCreatePost}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    placeholder="Enter post title..."
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content
                  </label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-[#94c120] focus:border-[#94c120]"
                    placeholder="Share your thoughts..."
                    required
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowNewPostForm(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-[#94c120] border border-transparent rounded-md hover:bg-[#83a91d]"
                  >
                    Create Post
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