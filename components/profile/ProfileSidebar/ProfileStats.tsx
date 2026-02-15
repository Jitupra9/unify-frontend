import React, { useState, memo } from "react";
import {
  BarChart2,
  ChevronDown,
  ChevronUp,
  Image,
  Video,
  MessageSquare,
  Eye,
  Users,
  UserPlus,
  FileText,
  Heart,
  MessageCircle,
} from "lucide-react";

interface StatItem {
  key: string;
  label: string;
  value: number;
  icon: React.ElementType;
  iconColor: string;
  description: string;
}

const ProfileStats: React.FC = memo(() => {
  const [showAll, setShowAll] = useState<boolean>(false);

  // Demo stats data
  const stats = {
    articles: 24,
    followers: 15234,
    following: 891,
    views: 125680,
    posts: 47,
    videos: 18,
    opinions: 32,
    likes: 4560,
    comments: 892,
    engagements: 12450,
  };

  const primaryStats: StatItem[] = [
    {
      key: "posts",
      label: "Posts",
      value: stats.posts,
      icon: Image,
      iconColor: "text-blue-500",
      description: "Image & video content",
    },
    {
      key: "videos",
      label: "Videos",
      value: stats.videos,
      icon: Video,
      iconColor: "text-red-500",
      description: "Short-form videos",
    },
    {
      key: "articles",
      label: "Articles",
      value: stats.articles,
      icon: FileText,
      iconColor: "text-green-500",
      description: "Long-form content",
    },
    {
      key: "opinions",
      label: "Opinions",
      value: stats.opinions,
      icon: MessageSquare,
      iconColor: "text-purple-500",
      description: "Quick thoughts & polls",
    },
  ];

  const secondaryStats: StatItem[] = [
    {
      key: "followers",
      label: "Followers",
      value: stats.followers,
      icon: Users,
      iconColor: "text-amber-500",
      description: "Your community",
    },
    {
      key: "following",
      label: "Following",
      value: stats.following,
      icon: UserPlus,
      iconColor: "text-cyan-500",
      description: "People you follow",
    },
    {
      key: "views",
      label: "Views",
      value: stats.views,
      icon: Eye,
      iconColor: "text-indigo-500",
      description: "Content impressions",
    },
    {
      key: "likes",
      label: "Likes",
      value: stats.likes,
      icon: Heart,
      iconColor: "text-pink-500",
      description: "Post reactions",
    },
    {
      key: "comments",
      label: "Comments",
      value: stats.comments,
      icon: MessageCircle,
      iconColor: "text-teal-500",
      description: "User interactions",
    },
    {
      key: "engagements",
      label: "Engagements",
      value: stats.engagements,
      icon: BarChart2,
      iconColor: "text-orange-500",
      description: "Total interactions",
    },
  ];

  const visibleStats = showAll
    ? [...primaryStats, ...secondaryStats]
    : primaryStats;

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow duration-300">
      <h3 className="flex items-center gap-3 font-semibold text-lg mb-6 text-gray-700 dark:text-gray-300">
        <div className="p-2 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg">
          <BarChart2 className="w-5 h-5 text-white" />
        </div>
        Your Stats
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {visibleStats.map((stat) => (
          <div
            key={stat.key}
            className="p-4 bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-md border border-gray-100 dark:border-gray-800 group"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                {stat.label}
              </p>
              <stat.icon
                className={`w-4 h-4 ${stat.iconColor} group-hover:scale-110 transition-transform`}
              />
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
              {stat.value.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {secondaryStats.length > 0 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-6 w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all bg-linear-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20 group"
        >
          {showAll ? (
            <>
              <ChevronUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              Show less
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              Show more stats
            </>
          )}
        </button>
      )}
    </div>
  );
});

ProfileStats.displayName = "ProfileStats";

export default ProfileStats;
