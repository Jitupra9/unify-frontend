"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  Search,
  Compass,
  Users,
  Bell,
  MessageCircle,
  User,
  Settings,
  HelpCircle,
  TrendingUp,
  Sparkles,
  Smile,
  Globe,
  Camera,
  Heart,
  Share2,
  Twitter,
  Instagram,
  Facebook,
  Github,
  ChevronRight,
  RefreshCw,
  Star,
  Activity,
} from "lucide-react";

interface SuggestionItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  color?: string;
}

const SuggestionItem: React.FC<SuggestionItemProps> = ({
  icon,
  label,
  href,
  color = "text-blue-600 dark:text-blue-400",
}) => {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
    >
      <div className={`${color}`}>{icon}</div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100">
        {label}
      </span>
      <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
    </Link>
  );
};

interface TrendingTopicProps {
  category: string;
  topic: string;
  posts: string;
}

const TrendingTopic: React.FC<TrendingTopicProps> = ({
  category,
  topic,
  posts,
}) => {
  return (
    <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors cursor-pointer">
      <p className="text-xs text-gray-500 dark:text-gray-400">{category}</p>
      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mt-1">
        {topic}
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {posts} posts
      </p>
    </div>
  );
};

interface FunFactProps {
  icon: React.ReactNode;
  text: string;
}

const FunFact: React.FC<FunFactProps> = ({ icon, text }) => {
  return (
    <div className="flex items-start gap-3 p-3 bg-linear-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
      <div className="text-purple-600 dark:text-purple-400">{icon}</div>
      <p className="text-sm text-gray-700 dark:text-gray-300">{text}</p>
    </div>
  );
};

export default function NotFound() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFunFact, setShowFunFact] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Show fun fact after 3 seconds
    const funFactTimer = setTimeout(() => {
      setShowFunFact(true);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(funFactTimer);
    };
  }, []);

  const funFacts = [
    {
      icon: <Smile className="w-5 h-5" />,
      text: "The first ever post on this platform was about a cute cat! 🐱",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Users from over 190 countries use our app every day! 🌍",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      text: "Over 1 million likes are given every hour on our platform! ❤️",
    },
    {
      icon: <Camera className="w-5 h-5" />,
      text: "The most liked photo of all time is a sunset at the beach! 🌅",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      text: "The longest conversation thread has over 10,000 replies! 💬",
    },
  ];

  const randomFunFact = funFacts[Math.floor(Math.random() * funFacts.length)];

  const suggestions = [
    {
      icon: <Home className="w-5 h-5" />,
      label: "Go to Homepage",
      href: "/",
      color: "text-blue-600",
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Explore Feed",
      href: "/feed",
      color: "text-green-600",
    },
    {
      icon: <Compass className="w-5 h-5" />,
      label: "Discover People",
      href: "/discover",
      color: "text-purple-600",
    },
    {
      icon: <Bell className="w-5 h-5" />,
      label: "Notifications",
      href: "/notifications",
      color: "text-yellow-600",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "Messages",
      href: "/messages",
      color: "text-pink-600",
    },
    {
      icon: <User className="w-5 h-5" />,
      label: "Your Profile",
      href: "/profile",
      color: "text-indigo-600",
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: "Settings",
      href: "/settings",
      color: "text-gray-600",
    },
    {
      icon: <HelpCircle className="w-5 h-5" />,
      label: "Help Center",
      href: "/help",
      color: "text-orange-600",
    },
  ];

  const trendingTopics = [
    { category: "Trending", topic: "#ThrowbackThursday", posts: "125K" },
    { category: "Music", topic: "New Album Release", posts: "89K" },
    { category: "Tech", topic: "AI Revolution", posts: "67K" },
    { category: "Travel", topic: "Summer Destinations", posts: "45K" },
    { category: "Food", topic: "Viral Recipes", posts: "32K" },
  ];

  const popularCreators = [
    { name: "TravelWithAnna", followers: "2.5M", category: "Travel" },
    { name: "TechGuru", followers: "1.8M", category: "Technology" },
    { name: "FoodieLife", followers: "1.2M", category: "Food" },
    { name: "FitnessFreak", followers: "985K", category: "Fitness" },
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 dark:from-gray-950 dark:to-gray-900">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 dark:bg-purple-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-200 dark:bg-pink-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-white dark:bg-gray-900 rounded-2xl shadow-sm mb-6">
            <div className="px-4 py-2 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold">
              404
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Oops!
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Looks like you've ventured into uncharted territory. The page you're
            looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for posts, people, or topics..."
              className="w-full px-6 py-4 pl-14 pr-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
            />
            <Search className="w-5 h-5 absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
              Search
            </button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 text-center">
            Try searching for what you're looking for
          </p>
        </div>

        {showFunFact && (
          <div className="max-w-2xl mx-auto mb-12 animate-fade-in">
            <FunFact icon={randomFunFact.icon} text={randomFunFact.text} />
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 SocialApp. All rights reserved. |
            <Link
              href="/"
              className="text-blue-600 dark:text-blue-400 hover:underline ml-1"
            >
              Return to Homepage
            </Link>
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            Error Code: 404 | Page Not Found
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
