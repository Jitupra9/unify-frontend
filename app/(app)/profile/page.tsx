"use client";
import React, { memo, useState } from "react";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import Personalinfo from "@/components/profile/ProfileSections/Personalinfo";
import {
  User,
  BookOpen,
  MessageCircle,
  Video,
  Image as ImageIcon,
  Heart,
  MessageSquare,
  Share2,
  MoreHorizontal,
  Camera,
  Smile,
  ChevronDown,
  Play,
  Clock,
  Eye,
  Grid,
  List,
  X,
} from "lucide-react";
import Image from "next/image";

// Types
interface Comment {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
  replies: Reply[];
}

interface Reply {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

interface Post {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  images: string[];
  timestamp: string;
  likes: number;
  comments: Comment[];
  shares: number;
}

interface Reel {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  videoUrl: string;
  thumbnail: string;
  caption: string;
  likes: number;
  comments: Comment[];
  shares: number;
  views: number;
}

interface Opinion {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  shares: number;
}

interface Article {
  id: number;
  userId: string;
  userName: string;
  userAvatar: string;
  title: string;
  excerpt: string;
  thumbnail: string;
  readTime: string;
  reads: number;
  likes: number;
  comments: Comment[];
  shares: number;
  publishedDate: string;
  tags: string[];
}

function Profile() {
  const [isactive, setisactive] = useState("Posts");
  const [Isedit, setIsedit] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedMedia, setSelectedMedia] = useState<{
    url: string;
    type: "image" | "video";
  } | null>(null);

  const handleEdit = () => {
    setIsedit(true);
  };

  // Demo Posts Data (Facebook/Instagram style)
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content:
        "Beautiful sunset at the beach today! 🌅 The colors were absolutely magical. Who else loves watching the sunset?",
      images: [
        "https://images.unsplash.com/photo-1507525425510-1e2d6b4a4b7a?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1471922694850-1c0f6c9d9b3a?w=800&h=600&fit=crop",
      ],
      timestamp: "2 hours ago",
      likes: 234,
      shares: 12,
      comments: [
        {
          id: 101,
          userId: "sarah.wilson",
          userName: "Sarah Wilson",
          userAvatar: "https://i.pravatar.cc/150?img=2",
          content: "Beautiful shot! Where was this taken?",
          timestamp: "1 hour ago",
          likes: 15,
          replies: [
            {
              id: 1001,
              userId: "alex.chen",
              userName: "Alex Chen",
              userAvatar: "https://i.pravatar.cc/150?img=1",
              content: "Santa Monica Beach! The sunset was incredible today 🌅",
              timestamp: "45 min ago",
              likes: 8,
            },
          ],
        },
        {
          id: 102,
          userId: "mike.taylor",
          userName: "Mike Taylor",
          userAvatar: "https://i.pravatar.cc/150?img=3",
          content: "Amazing colors! 📸",
          timestamp: "30 min ago",
          likes: 7,
          replies: [],
        },
      ],
    },
    {
      id: 2,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content: "Weekend vibes with my camera! 📷 Who else loves photography?",
      images: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop",
      ],
      timestamp: "Yesterday",
      likes: 567,
      shares: 34,
      comments: [
        {
          id: 201,
          userId: "emma.davis",
          userName: "Emma Davis",
          userAvatar: "https://i.pravatar.cc/150?img=4",
          content: "Love your photography style! What camera do you use?",
          timestamp: "23 hours ago",
          likes: 23,
          replies: [
            {
              id: 2001,
              userId: "alex.chen",
              userName: "Alex Chen",
              userAvatar: "https://i.pravatar.cc/150?img=1",
              content: "Using a Sony A7III with a 50mm lens!",
              timestamp: "20 hours ago",
              likes: 12,
            },
          ],
        },
      ],
    },
    {
      id: 3,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content: "Morning coffee and editing session ☕️📸",
      images: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
      ],
      timestamp: "3 days ago",
      likes: 123,
      shares: 8,
      comments: [],
    },
  ]);

  // Demo Reels Data
  const [reels, setReels] = useState<Reel[]>([
    {
      id: 1,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      videoUrl: "#",
      thumbnail:
        "https://images.unsplash.com/photo-1536240474400-95dad987e3d8?w=500&h=889&fit=crop",
      caption: "Sunset vibes at the beach 🌅 #photography #sunset",
      likes: 1234,
      views: 5678,
      shares: 89,
      comments: [
        {
          id: 401,
          userId: "travel.with.me",
          userName: "Travel With Me",
          userAvatar: "https://i.pravatar.cc/150?img=7",
          content: "Beautiful! Where is this?",
          timestamp: "1 day ago",
          likes: 23,
          replies: [
            {
              id: 4001,
              userId: "alex.chen",
              userName: "Alex Chen",
              userAvatar: "https://i.pravatar.cc/150?img=1",
              content: "Santa Monica beach!",
              timestamp: "23 hours ago",
              likes: 12,
            },
          ],
        },
      ],
    },
    {
      id: 2,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      videoUrl: "#",
      thumbnail:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&h=889&fit=crop",
      caption: "Quick tip for better portraits! 📸",
      likes: 2345,
      views: 12345,
      shares: 156,
      comments: [],
    },
  ]);

  // Demo Opinions Data
  const [opinions, setOpinions] = useState<Opinion[]>([
    {
      id: 1,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content:
        "Just realized that the best camera is the one you have with you. Don't wait for the perfect moment, capture the moment! 📸 #photography #mindset",
      timestamp: "2 hours ago",
      likes: 234,
      shares: 12,
      comments: [
        {
          id: 101,
          userId: "sarah.wilson",
          userName: "Sarah Wilson",
          userAvatar: "https://i.pravatar.cc/150?img=2",
          content:
            "So true! I've taken some of my favorite photos with my phone",
          timestamp: "1 hour ago",
          likes: 15,
          replies: [],
        },
      ],
    },
    {
      id: 2,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content:
        "What's your favorite programming language and why? I'm loving TypeScript! 💙",
      timestamp: "Yesterday",
      likes: 567,
      shares: 34,
      comments: [
        {
          id: 201,
          userId: "emma.davis",
          userName: "Emma Davis",
          userAvatar: "https://i.pravatar.cc/150?img=4",
          content: "Python for data science! 🐍",
          timestamp: "23 hours ago",
          likes: 45,
          replies: [],
        },
      ],
    },
  ]);

  // Demo Articles Data
  const [articles, setArticles] = useState<Article[]>([
    {
      id: 1,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      title: "10 Tips for Better Mobile Photography",
      excerpt:
        "Learn how to capture stunning photos with just your smartphone. From composition to lighting, these tips will transform your mobile photography game.",
      thumbnail:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop",
      readTime: "5 min read",
      reads: 1234,
      likes: 345,
      shares: 67,
      publishedDate: "2 days ago",
      tags: ["photography", "mobile", "tips"],
      comments: [
        {
          id: 501,
          userId: "photo.daily",
          userName: "PhotoDaily",
          userAvatar: "https://i.pravatar.cc/150?img=8",
          content: "Great tips! Thanks for sharing",
          timestamp: "1 day ago",
          likes: 34,
          replies: [],
        },
      ],
    },
    {
      id: 2,
      userId: "alex.chen",
      userName: "Alex Chen",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      title: "Understanding React Server Components",
      excerpt:
        "Deep dive into the new React architecture and how it changes the game for web development.",
      thumbnail:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      readTime: "8 min read",
      reads: 2345,
      likes: 567,
      shares: 89,
      publishedDate: "1 week ago",
      tags: ["react", "javascript", "webdev"],
      comments: [],
    },
  ]);

  // Media Modal Component
  const MediaModal = ({
    media,
    onClose,
  }: {
    media: { url: string; type: "image" | "video" };
    onClose: () => void;
  }) => (
    <div
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl max-h-[90vh] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 p-2"
        >
          <X className="w-8 h-8" />
        </button>
        {media.type === "image" ? (
          <div className="relative w-full h-full">
            <Image
              src={media.url}
              alt="Full size"
              width={1200}
              height={800}
              className="w-full h-auto max-h-[90vh] object-contain"
              unoptimized
            />
          </div>
        ) : (
          <div className="aspect-[9/16] bg-black flex items-center justify-center">
            <video controls className="max-h-[90vh] w-auto">
              <source src={media.url} type="video/mp4" />
            </video>
          </div>
        )}
      </div>
    </div>
  );

  // Posts Section (Facebook/Instagram style)
  const PostsSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 bg-white dark:bg-gray-900 py-2 z-10">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-blue-500" />
          My Posts
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "grid"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 dark:bg-gray-800"
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "list"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 dark:bg-gray-800"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Create Post Input */}
      <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Image
          src="https://i.pravatar.cc/150?img=1"
          alt="User"
          width={40}
          height={40}
          className="rounded-full"
          unoptimized
        />
        <div className="flex-1">
          <input
            type="text"
            placeholder="What's on your mind?"
            className="w-full px-4 py-2 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-between mt-2">
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full">
                <Camera className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full">
                <Smile className="w-4 h-4" />
              </button>
            </div>
            <button className="px-4 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
              Post
            </button>
          </div>
        </div>
      </div>

      {/* Posts Grid/List View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {posts.map((post) => (
            <div key={post.id} className="relative group cursor-pointer">
              <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                {post.images[0] && (
                  <Image
                    src={post.images[0]}
                    alt="Post"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center gap-4">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <Heart className="w-5 h-5" /> {post.likes}
                </span>
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <MessageSquare className="w-5 h-5" /> {post.comments.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={post.userAvatar}
                    alt={post.userName}
                    width={40}
                    height={40}
                    className="rounded-full"
                    unoptimized
                  />
                  <div>
                    <p className="font-semibold">{post.userName}</p>
                    <p className="text-xs text-gray-500">{post.timestamp}</p>
                  </div>
                </div>
                <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>

              {/* Post Content */}
              <p className="text-gray-800 dark:text-gray-200 mb-3">
                {post.content}
              </p>

              {/* Post Images */}
              {post.images.length > 0 && (
                <div
                  className={`grid gap-1 mb-3 ${
                    post.images.length === 1
                      ? "grid-cols-1"
                      : post.images.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-3"
                  }`}
                >
                  {post.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square cursor-pointer"
                      onClick={() =>
                        setSelectedMedia({ url: img, type: "image" })
                      }
                    >
                      <Image
                        src={img}
                        alt={`Post image ${idx + 1}`}
                        fill
                        className="object-cover rounded-lg hover:opacity-90 transition-opacity"
                        unoptimized
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Engagement Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <button className="flex items-center gap-1 hover:text-red-500">
                  <Heart className="w-4 h-4" />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-blue-500">
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments.length}</span>
                </button>
                <button className="flex items-center gap-1 hover:text-green-500">
                  <Share2 className="w-4 h-4" />
                  <span>{post.shares}</span>
                </button>
              </div>

              {/* Comments Preview */}
              {post.comments.length > 0 && (
                <div className="mt-3 space-y-2">
                  {post.comments.slice(0, 2).map((comment) => (
                    <div key={comment.id} className="flex gap-2">
                      <Image
                        src={comment.userAvatar}
                        alt={comment.userName}
                        width={24}
                        height={24}
                        className="rounded-full"
                        unoptimized
                      />
                      <div className="flex-1">
                        <div className="bg-white dark:bg-gray-900 rounded-lg p-2">
                          <p className="font-medium text-xs">
                            {comment.userName}
                          </p>
                          <p className="text-sm">{comment.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {post.comments.length > 2 && (
                    <button className="text-sm text-blue-500 hover:text-blue-600">
                      View all {post.comments.length} comments
                    </button>
                  )}
                </div>
              )}

              {/* Comment Input */}
              <div className="flex gap-2 mt-3">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600">
                  Post
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Reels Section
  const ReelsSection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2 sticky top-0 bg-white dark:bg-gray-900 py-2 z-10">
        <Video className="w-5 h-5 text-red-500" />
        My Reels
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {reels.map((reel) => (
          <div
            key={reel.id}
            className="relative group cursor-pointer"
            onClick={() =>
              setSelectedMedia({ url: reel.thumbnail, type: "image" })
            }
          >
            <div className="aspect-[9/16] bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg overflow-hidden">
              <Image
                src={reel.thumbnail}
                alt={reel.caption}
                width={400}
                height={711}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-white text-xs font-medium truncate">
                  {reel.caption}
                </p>
                <div className="flex items-center gap-2 text-white text-xs mt-1">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {reel.views.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" /> {reel.likes.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="absolute top-2 right-2 bg-black bg-opacity-50 rounded-full p-1">
                <Play className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors flex items-center justify-center gap-2">
        <Camera className="w-5 h-5" />
        Upload New Reel
      </button>
    </div>
  );

  // Opinions Section
  const OpinionsSection = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold flex items-center gap-2 sticky top-0 bg-white dark:bg-gray-900 py-2 z-10">
        <MessageCircle className="w-5 h-5 text-blue-500" />
        My Opinions
      </h3>

      {/* Create Opinion Input */}
      <div className="flex gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Image
          src="https://i.pravatar.cc/150?img=1"
          alt="User"
          width={40}
          height={40}
          className="rounded-full"
          unoptimized
        />
        <div className="flex-1">
          <input
            type="text"
            placeholder="Share your thoughts..."
            className="w-full px-4 py-2 bg-white dark:bg-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-end mt-2">
            <button className="px-4 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
              Post
            </button>
          </div>
        </div>
      </div>

      {/* Opinions List */}
      {opinions.map((opinion) => (
        <div
          key={opinion.id}
          className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <Image
                src={opinion.userAvatar}
                alt={opinion.userName}
                width={40}
                height={40}
                className="rounded-full"
                unoptimized
              />
              <div>
                <p className="font-semibold">{opinion.userName}</p>
                <p className="text-xs text-gray-500">{opinion.timestamp}</p>
              </div>
            </div>
            <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <p className="text-gray-800 dark:text-gray-200 mb-3">
            {opinion.content}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <button className="flex items-center gap-1 hover:text-red-500">
              <Heart className="w-4 h-4" />
              <span>{opinion.likes}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-blue-500">
              <MessageSquare className="w-4 h-4" />
              <span>{opinion.comments.length}</span>
            </button>
            <button className="flex items-center gap-1 hover:text-green-500">
              <Share2 className="w-4 h-4" />
              <span>{opinion.shares}</span>
            </button>
          </div>

          {opinion.comments.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
              {opinion.comments.slice(0, 1).map((comment) => (
                <div key={comment.id} className="flex gap-2">
                  <Image
                    src={comment.userAvatar}
                    alt={comment.userName}
                    width={24}
                    height={24}
                    className="rounded-full"
                    unoptimized
                  />
                  <div className="flex-1">
                    <div className="bg-white dark:bg-gray-900 rounded-lg p-2">
                      <p className="font-medium text-xs">{comment.userName}</p>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}
              {opinion.comments.length > 1 && (
                <button className="text-sm text-blue-500 hover:text-blue-600 mt-2">
                  View all {opinion.comments.length} comments
                </button>
              )}
            </div>
          )}

          <div className="flex gap-2 mt-3">
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600">
              Post
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  // Articles Section
  const ArticlesSection = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2 sticky top-0 bg-white dark:bg-gray-900 py-2 z-10">
        <BookOpen className="w-5 h-5 text-green-500" />
        My Articles
      </h3>

      <div className="grid grid-cols-1 gap-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="flex flex-col sm:flex-row gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="sm:w-48 h-32 relative rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={article.thumbnail}
                alt={article.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                {article.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                {article.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-2">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {article.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" /> {article.reads.toLocaleString()}{" "}
                  reads
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3" /> {article.likes.toLocaleString()}
                </span>
              </div>

              <div className="flex gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 hover:border-green-500 hover:text-green-500 transition-colors flex items-center justify-center gap-2">
        <BookOpen className="w-5 h-5" />
        Write New Article
      </button>
    </div>
  );

  const components = (componentName: string) => {
    switch (componentName) {
      case "Personal":
        return <Personalinfo Isedit={Isedit} setIsedit={setIsedit} />;
      case "Posts":
        return <PostsSection />;
      case "Reels":
        return <ReelsSection />;
      case "Opinions":
        return <OpinionsSection />;
      case "Articles":
        return <ArticlesSection />;
      default:
        return <PostsSection />;
    }
  };

  return (
    <div className="font-semibold flex flex-col lg:flex-row justify-between text-gray-700 dark:text-gray-200 gap-5 pb-20 lg:pb-0">
      <div
        className="w-full lg:h-[calc(100vh-80px)] lg:overflow-y-scroll hidel_slide_roler lg:w-[68%] space-y-5 lg:rounded-xl"
        style={{ willChange: "transform" }}
      >
        <ProfileHeader setisactive={setisactive} handleEdit={handleEdit} />
        <div className="bg-white dark:bg-gray-900 p-3 sm:p-5 rounded-xl shadow-sm">
          <ul className="flex overflow-x-auto gap-1 pb-2 hidel_slide_roler">
            {[
              { name: "Personal", icon: User },
              { name: "Posts", icon: ImageIcon },
              { name: "Reels", icon: Video },
              { name: "Opinions", icon: MessageCircle },
              { name: "Articles", icon: BookOpen },
            ].map((item) => (
              <li
                key={item.name}
                onClick={() => setisactive(item.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer whitespace-nowrap transition-all ${
                  isactive === item.name
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                    : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </li>
            ))}
          </ul>
          <div className="mt-5 bg-white dark:bg-gray-900 rounded-xl py-4">
            {components(isactive)}
          </div>
        </div>
      </div>
      <ProfileSidebar />

      {selectedMedia && (
        <MediaModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </div>
  );
}

export default memo(Profile);
