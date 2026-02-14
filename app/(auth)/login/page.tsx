"use client";
import { useState, useEffect, FormEvent } from "react";
import {
  Mail,
  Lock,
  Heart,
  MessageCircle,
  Users,
  Camera,
  UserPlus,
  Sparkles,
  Send,
} from "lucide-react";
import Link from "next/link";

// Define types
type LiveMessage = {
  user: string;
  text: string;
  color: string;
  id: number;
  position?: { x: number; y: number };
};

type SocialFeature = {
  icon: any;
  label: string;
  color: string;
};

type Activity = {
  user: string;
  action: string;
  time: string;
  emoji: string;
};

type Profile = {
  color: string;
  online: boolean;
};

type ChatBubbleProps = {
  position: { x: number; y: number };
  delay: number;
  children: React.ReactNode;
};

export default function CompactSocialLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [liveMessages, setLiveMessages] = useState<LiveMessage[]>([]);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [randomChats, setRandomChats] = useState<LiveMessage[]>([]);

  // Generate initial random chat positions
  useEffect(() => {
    const initialMessages: LiveMessage[] = [
      { id: 1, user: "Alex", text: "Anyone up for a chat? 😊", color: "from-blue-400 to-cyan-400" },
      { id: 2, user: "Sarah", text: "Just posted new photos! 📸", color: "from-pink-400 to-rose-400" },
      { id: 3, user: "Mike", text: "This platform is amazing!", color: "from-green-400 to-emerald-400" },
      { id: 4, user: "Emma", text: "Who's online right now?", color: "from-purple-400 to-violet-400" },
      { id: 5, user: "Jordan", text: "Love the new features! ❤️", color: "from-orange-400 to-amber-400" },
    ];
    
    setLiveMessages(initialMessages);
    
    // Generate 30+ random chat messages with positions
    const chatMessages: LiveMessage[] = [
      { id: 6, user: "TechGuru", text: "Just launched my new app! 🚀", color: "from-blue-400 to-indigo-400" },
      { id: 7, user: "PhotoPro", text: "Sunset photos from today 🌅", color: "from-orange-400 to-red-400" },
      { id: 8, user: "MusicLover", text: "Listening to some great tunes 🎵", color: "from-purple-400 to-pink-400" },
      { id: 9, user: "TravelBug", text: "Just booked my next trip! ✈️", color: "from-teal-400 to-cyan-400" },
      { id: 10, user: "Foodie", text: "Tried an amazing restaurant today 🍕", color: "from-red-400 to-orange-400" },
      { id: 11, user: "Gamer", text: "Hit a new high score! 🎮", color: "from-green-400 to-lime-400" },
      { id: 12, user: "Bookworm", text: "Just finished an amazing book 📚", color: "from-yellow-400 to-amber-400" },
      { id: 13, user: "Fitness", text: "Completed a 10k run! 🏃‍♂️", color: "from-blue-400 to-teal-400" },
      { id: 14, user: "Artist", text: "Working on my latest painting 🎨", color: "from-pink-400 to-rose-400" },
      { id: 15, user: "Coder", text: "Just fixed that tricky bug! 🐛", color: "from-gray-400 to-slate-400" },
      { id: 16, user: "NatureLover", text: "Beautiful hike today 🏞️", color: "from-green-400 to-emerald-400" },
      { id: 17, user: "MovieBuff", text: "Watched an amazing film 🎬", color: "from-purple-400 to-violet-400" },
      { id: 18, user: "Fashionista", text: "New outfit alert! 👗", color: "from-pink-400 to-purple-400" },
      { id: 19, user: "Entrepreneur", text: "Big meeting tomorrow! 💼", color: "from-blue-400 to-cyan-400" },
      { id: 20, user: "YogaMaster", text: "Morning yoga session complete 🧘‍♀️", color: "from-teal-400 to-green-400" },
      { id: 21, user: "PetLover", text: "My dog learned a new trick 🐕", color: "from-amber-400 to-yellow-400" },
      { id: 22, user: "Gardener", text: "My flowers are blooming! 🌸", color: "from-pink-400 to-rose-400" },
      { id: 23, user: "Chef", text: "Trying a new recipe tonight 👨‍🍳", color: "from-red-400 to-orange-400" },
      { id: 24, user: "Volunteer", text: "Helping out at the shelter today ❤️", color: "from-red-400 to-pink-400" },
      { id: 25, user: "Student", text: "Just aced my exam! 📝", color: "from-green-400 to-emerald-400" },
      { id: 26, user: "Photographer", text: "Golden hour photos 📷", color: "from-amber-400 to-orange-400" },
      { id: 27, user: "Musician", text: "Working on a new track 🎹", color: "from-purple-400 to-indigo-400" },
      { id: 28, user: "Writer", text: "Hit my daily word count! ✍️", color: "from-blue-400 to-sky-400" },
    ];

    // Generate random positions for each chat
    const chatsWithPositions = chatMessages.map(chat => ({
      ...chat,
      position: {
        x: Math.random() * 85 + 5, // 5% to 90%
        y: Math.random() * 85 + 10, // 10% to 95%
      }
    }));

    setRandomChats(chatsWithPositions);
    
    // Add random typing indicators
    const typingInterval = setInterval(() => {
      const randomUsers = chatMessages
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 5) + 1)
        .map(msg => msg.user);
      setTypingUsers(randomUsers);
      
      setTimeout(() => {
        setTypingUsers([]);
      }, 2000);
    }, 3000);
    
    // Move chats around randomly
    const moveChatsInterval = setInterval(() => {
      setRandomChats(prev => 
        prev.map(chat => ({
          ...chat,
          position: {
            x: Math.min(90, Math.max(5, chat.position!.x + (Math.random() * 10 - 5))),
            y: Math.min(95, Math.max(10, chat.position!.y + (Math.random() * 10 - 5))),
          }
        }))
      );
    }, 5000);
    
    return () => {
      clearInterval(typingInterval);
      clearInterval(moveChatsInterval);
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const form = e.currentTarget;
    form.classList.add("animate-form-submit");
    
    setTimeout(() => {
      console.log("Login attempt:", { email, password });
      setIsLoading(false);
      form.classList.remove("animate-form-submit");
    }, 1500);
  };

  const socialFeatures: SocialFeature[] = [
    { icon: Camera, label: "Share Photos", color: "text-pink-500" },
    { icon: MessageCircle, label: "Chat", color: "text-blue-500" },
    { icon: Users, label: "Groups", color: "text-green-500" },
    { icon: Heart, label: "Like & React", color: "text-red-500" },
  ];

  // Random chat bubbles generator with floating animation
  const RandomChatBubble = ({ chat }: { chat: LiveMessage }) => (
    <div
      className="absolute bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-gray-200/50 max-w-xs animate-chat-float cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300"
      style={{
        left: `${chat.position?.x}%`,
        top: `${chat.position?.y}%`,
        animationDelay: `${chat.id * 0.1}s`,
        animationDuration: `${Math.random() * 10 + 15}s`,
        zIndex: 1,
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-6 h-6 rounded-full bg-linear-to-br ${chat.color}`} />
        <div className="text-xs font-medium">{chat.user}</div>
        <div className="text-xs text-gray-500 ml-auto">{Math.floor(Math.random() * 30) + 1}m ago</div>
      </div>
      <div className="text-xs text-gray-700">{chat.text}</div>
      <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
        <span>❤️ {Math.floor(Math.random() * 100) + 1}</span>
        <span>💬 {Math.floor(Math.random() * 30) + 1}</span>
      </div>
    </div>
  );

  const activities: Activity[] = [
    { user: "Jordan", action: "liked your post", time: "just now", emoji: "❤️" },
    { user: "Mike", action: "commented on photo", time: "1m ago", emoji: "💬" },
    { user: "Emma", action: "started following", time: "2m ago", emoji: "👤" },
    { user: "Alex", action: "shared your story", time: "3m ago", emoji: "📤" },
    { user: "Sarah", action: "joined group", time: "4m ago", emoji: "👥" },
  ];

  const profiles = [
    { color: "from-blue-400 to-cyan-400", online: true },
    { color: "from-pink-400 to-rose-400", online: true },
    { color: "from-purple-400 to-violet-400", online: false },
    { color: "from-green-400 to-emerald-400", online: true },
    { color: "from-orange-400 to-amber-400", online: true },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-float opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${Math.random() * 5 + 10}s`,
            }}
          >
            {["❤️", "✨", "💬", "👥", "📸", "🎯", "🚀", "🎉", "🔥", "⭐"][i % 10]}
          </div>
        ))}
        
        {randomChats.slice(0, 35).map((chat) => (
          <RandomChatBubble key={chat.id} chat={chat} />
        ))}

        <div className="absolute left-1/2 top-20 -translate-x-1/2 w-96 z-10">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-white/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <div className="text-sm font-medium text-gray-700">
                  Live Group Chat
                </div>
              </div>
              <div className="text-xs text-green-600 bg-green-100/80 px-2 py-1 rounded-full backdrop-blur-sm">
                🔴 45 online
              </div>
            </div>

            <div className="space-y-3 max-h-40 overflow-y-auto">
              {liveMessages.map((msg, idx) => (
                <div key={msg.id} className="flex items-start gap-2 animate-message-in">
                  <div className={`w-6 h-6 rounded-full bg-linear-to-br ${msg.color}`} />
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-medium">{msg.user}</span>
                      <span className="text-xs text-gray-500">{idx === 0 ? "just now" : `${idx}m ago`}</span>
                    </div>
                    <p className="text-xs text-gray-700 mt-0.5">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {typingUsers.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-2 bg-gray-50/50 p-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="text-xs">
                    {typingUsers.slice(0, 3).join(', ')} {typingUsers.length > 1 ? 'are' : 'is'} typing...
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 text-xs px-3 py-2 bg-gray-50/80 rounded-full border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 backdrop-blur-sm"
                disabled
              />
              <button className="p-2 bg-linear-to-r from-blue-500 to-cyan-500 text-white rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg shadow-blue-500/30">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 z-10">
          <div className="bg-linear-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-4 backdrop-blur-sm border border-white/20 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-medium text-blue-800/70">
                Live Activity Feed
              </div>
              <div className="text-xs text-green-600/70 bg-green-100/50 px-2 py-1 rounded-full">
                🔴 156 online
              </div>
            </div>

            <div className="space-y-2">
              {activities.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs text-gray-700/70 animate-activity-slide bg-white/30 p-2 rounded-lg"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <span className="text-lg">{activity.emoji}</span>
                  <div className="flex-1">
                    <span className="font-medium">{activity.user}</span>
                    <span> {activity.action}</span>
                  </div>
                  <span className="text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute top-4 left-1/2 -translate-x-1/2 blur-sm opacity-90">
          <div className="flex -space-x-3">
            {profiles.map((profile, idx) => (
              <div key={idx} className="relative">
                <div
                  className={`w-10 h-10 rounded-full bg-linear-to-br ${profile.color} border-2 border-white/30 animate-avatar-float`}
                  style={{ animationDelay: `${idx * 0.2}s` }}
                />
                {profile.online && (
                  <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border border-white animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-20 w-full max-w-4xl">
        <div className="flex flex-col md:flex-row bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-white/40">
          <div className="md:w-2/5 bg-linear-to-br from-blue-500 to-purple-600 text-white p-6 md:p-8 flex flex-col justify-between">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center animate-bounce-gentle">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300 animate-spin-slow" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">ConnectHub</h1>
                  <p className="text-blue-100 text-sm">Social together</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {socialFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-3 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in cursor-pointer group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-2 bg-white/20 rounded-lg ${feature.color} group-hover:scale-110 transition-transform`}
                      >
                        <feature.icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium">
                        {feature.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="transform hover:scale-105 transition-transform">
                  <div className="text-lg font-bold animate-counter">50M+</div>
                  <div className="text-xs text-blue-200">Users</div>
                </div>
                <div className="transform hover:scale-105 transition-transform">
                  <div className="text-lg font-bold animate-counter">1B+</div>
                  <div className="text-xs text-blue-200">Posts</div>
                </div>
                <div className="transform hover:scale-105 transition-transform">
                  <div className="text-lg font-bold animate-counter">10M+</div>
                  <div className="text-xs text-blue-200">Groups</div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-3/5 p-6 md:p-8 bg-white">
            <div className="h-full flex flex-col justify-center">
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <h2 className="text-2xl font-bold text-gray-800 mb-1 animate-slide-in relative z-10">
                    Welcome Back!
                  </h2>
                </div>
                <p className="text-gray-600 text-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  Sign in to continue connecting
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 animate-form-in">
                <div className="animate-field-in" style={{ animationDelay: '0.3s' }}>
                  <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-linear-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="relative w-full pl-10 pr-3 py-2.5 bg-gray-50/80 backdrop-blur-sm border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-blue-300"
                      required
                    />
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                </div>

                <div className="animate-field-in" style={{ animationDelay: '0.4s' }}>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs text-blue-600 hover:text-blue-700 transition-colors hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-linear-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="relative w-full pl-10 pr-3 py-2.5 bg-gray-50/80 backdrop-blur-sm border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 group-hover:border-purple-300"
                      required
                    />
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="animate-field-in" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center space-x-2 group cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        id="remember"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 opacity-0 absolute"
                      />
                      <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all duration-300 group-hover:border-blue-500 ${rememberMe ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
                        {rememberMe && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer select-none group-hover:text-gray-900 transition-colors">
                      Remember me for 30 days
                    </label>
                  </div>
                </div>

                {/* Login Button */}
                <div className="animate-field-in" style={{ animationDelay: '0.6s' }}>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 px-4 bg-linear-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative">
                      {isLoading ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Signing in...</span>
                        </div>
                      ) : (
                        "Sign In to ConnectHub"
                      )}
                    </span>
                  </button>
                </div>
              </form>

              <div className="relative my-4 animate-field-in" style={{ animationDelay: '0.7s' }}>
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white text-gray-500 text-xs">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4 animate-field-in" style={{ animationDelay: '0.8s' }}>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 p-2 bg-blue-50/80 backdrop-blur-sm hover:bg-blue-100 border border-blue-200 rounded-lg transition-all duration-300 hover:scale-[1.02] group"
                >
                  <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                    f
                  </div>
                  <span className="text-sm text-gray-700">Facebook</span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 p-2 bg-red-50/80 backdrop-blur-sm hover:bg-red-100 border border-red-200 rounded-lg transition-all duration-300 hover:scale-[1.02] group"
                >
                  <div className="w-5 h-5 bg-linear-to-br from-red-500 to-orange-500 rounded flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                    G
                  </div>
                  <span className="text-sm text-gray-700">Google</span>
                </button>
              </div>

              <div className="text-center animate-field-in" style={{ animationDelay: '0.9s' }}>
                <p className="text-gray-600 text-sm">
                  New here?
                  <Link
                    href="/register"
                    className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-1 group"
                  >
                    <span className="relative">
                      Create account
                      <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                    </span>
                    <UserPlus className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </p>
              </div>

              {/* Terms */}
              <div className="text-center mt-2 animate-field-in" style={{ animationDelay: '1s' }}>
                <p className="text-gray-500 text-xs">
                  By continuing, you agree to our{" "}
                  <Link href="/terms" className="text-blue-600 hover:text-blue-700 hover:underline transition-all">
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-blue-600 hover:text-blue-700 hover:underline transition-all"
                  >
                    Privacy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-white/40 shadow-lg animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-8 h-8 bg-linear-to-br from-pink-400 to-orange-400 rounded-full animate-pulse"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-ping-slow"></div>
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-600">Join the conversation!</div>
                <div className="text-xs text-gray-500">
                  People are reacting now • Live updates
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              {["❤️", "👍", "😊", "🎉", "🔥", "💬", "👏"].map((emoji, idx) => (
                <div
                  key={idx}
                  className="text-lg animate-emoji-bounce hover:scale-125 transition-transform cursor-pointer"
                  style={{ 
                    animationDelay: `${idx * 0.2}s`,
                    animationDuration: `${Math.random() * 2 + 1}s`
                  }}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated CSS */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }

        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slide-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes pulse-gentle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        @keyframes chat-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(5px, -5px) scale(1.02); }
          50% { transform: translate(-3px, 3px) scale(1.01); }
          75% { transform: translate(-5px, -3px) scale(1.02); }
        }

        @keyframes message-in {
          from { 
            opacity: 0;
            transform: translateY(10px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes activity-slide {
          from { 
            opacity: 0;
            transform: translateX(-10px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes avatar-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-5px) rotate(5deg); }
          66% { transform: translateY(5px) rotate(-5deg); }
        }

        @keyframes emoji-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes width-pulse {
          0%, 100% { transform: scaleX(1); }
          50% { transform: scaleX(1.1); }
        }

        @keyframes counter {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes form-in {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes field-in {
          from { 
            opacity: 0;
            transform: translateX(-10px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes form-submit {
          0% { transform: scale(1); }
          50% { transform: scale(0.99); }
          100% { transform: scale(1); }
        }

        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }

        .animate-float { animation: float ease-in-out infinite; }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-slide-in { animation: slide-in 0.5s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.5s ease-out forwards; }
        .animate-slide-in-left { animation: slide-in-left 0.5s ease-out forwards; }
        .animate-slide-in-right { animation: slide-in-right 0.5s ease-out forwards; }
        .animate-pulse-gentle { animation: pulse-gentle 2s ease-in-out infinite; }
        .animate-bounce { animation: bounce-gentle 0.6s ease infinite alternate; }
        .animate-chat-float { animation: chat-float ease-in-out infinite; }
        .animate-message-in { animation: message-in 0.3s ease-out forwards; }
        .animate-activity-slide { animation: activity-slide 0.5s ease-out forwards; }
        .animate-avatar-float { animation: avatar-float 3s ease-in-out infinite; }
        .animate-emoji-bounce { animation: emoji-bounce 0.5s ease-in-out infinite alternate; }
        .animate-width-pulse { animation: width-pulse 2s ease-in-out infinite; }
        .animate-counter { animation: counter 0.5s ease-out forwards; }
        .animate-form-in { animation: form-in 0.6s ease-out forwards; }
        .animate-field-in { animation: field-in 0.4s ease-out forwards; }
        .animate-ping-slow { animation: ping-slow 2s ease-out infinite; }
        
        .animate-form-submit {
          animation: form-submit 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}