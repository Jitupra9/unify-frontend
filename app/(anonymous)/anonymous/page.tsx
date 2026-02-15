"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  Link2,
  Copy,
  Check,
  Shield,
  MessageCircle,
  RotateCw,
  Settings,
  Sparkles,
  Smile,
  Send,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Clock,
  Moon,
  Sun,
  Menu,
  X,
  LogIn,
  Link as LinkIcon,
  Users,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";

// Types
interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
  type: "text" | "emoji";
}

const AnonymousVideoChat: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [roomLink, setRoomLink] = useState("");
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [enteredLink, setEnteredLink] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [activeLinks, setActiveLinks] = useState<string[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<
    "excellent" | "good" | "poor"
  >("good");
  const [callDuration, setCallDuration] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  // Anonymous user names
  const anonymousNames = [
    "Anonymous User",
    "Stranger",
    "Guest",
    "Traveler",
    "Visitor",
  ];

  const [currentUser] = useState({
    id: "user-" + Math.random().toString(36).substring(2, 8),
    name: anonymousNames[Math.floor(Math.random() * anonymousNames.length)],
  });

  const [matchedUser] = useState({
    id: "stranger-" + Math.random().toString(36).substring(2, 8),
    name: anonymousNames[Math.floor(Math.random() * anonymousNames.length)],
  });

  // Call duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  // Format duration
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Initialize local video
  useEffect(() => {
    const initLocalVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing media devices:", err);
      }
    };
    initLocalVideo();
  }, []);

  // Generate one-time link
  const generateOneTimeLink = () => {
    const id = Math.random().toString(36).substring(2, 10);
    const link = `${window.location.origin}/call/${id}`;
    setRoomLink(link);
    setRoomId(id);
    setActiveLinks((prev) => [...prev, link]);
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addSystemMessage(`✨ One-time link created: ${link}`);
    addSystemMessage("Share this link with someone to connect");
  };

  // Join via link
  const joinViaLink = () => {
    if (!enteredLink.trim()) return;

    setIsJoining(true);
    setIsConnecting(true);

    // Extract room ID from link
    const match = enteredLink.match(/\/call\/([a-z0-9]+)/);
    const extractedId = match ? match[1] : enteredLink;

    setRoomId(extractedId);

    // Simulate connection
    setTimeout(() => {
      setIsJoining(false);
      setIsConnecting(false);
      setIsConnected(true);
      setCallDuration(0);
      setShowLinkInput(false);
      setEnteredLink("");
      addSystemMessage(`🔗 Connected via link`);
      addSystemMessage("💬 You are now in an anonymous chat");
    }, 2000);
  };

  // Find random match
  const findRandomMatch = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setCallDuration(0);
      addSystemMessage(`🔗 Connected with a random stranger`);
      addSystemMessage("💬 Say hello and start chatting!");

      // Simulate typing
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }, 2000);
    }, 2000);
  };

  // Add system message
  const addSystemMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      userId: "system",
      userName: "System",
      content,
      timestamp: new Date(),
      type: "text",
    };
    setMessages((prev) => [...prev, message]);
  };

  // Send message
  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const message: Message = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      content: newMessage,
      timestamp: new Date(),
      type: "text",
    };
    setMessages((prev) => [...prev, message]);
    setNewMessage("");
  };

  // Send emoji
  const sendEmoji = (emoji: string) => {
    const message: Message = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      content: emoji,
      timestamp: new Date(),
      type: "emoji",
    };
    setMessages((prev) => [...prev, message]);
    setShowEmojiPicker(false);
  };
  const handleReturn = () => {
    document.cookie =
      "isAnonymous=false; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

    router.push("/");
  };
  return (
    <div className={`h-screen flex ${isDarkMode ? "dark" : ""}`}>
      {/* Main Call Area */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-900 to-gray-800">
        {/* Top Bar */}
        <div className="bg-black/30 backdrop-blur-lg border-b border-white/10 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-white font-bold text-lg">
                    Anonymous Chat
                  </h1>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`flex items-center gap-1 ${
                        connectionQuality === "excellent"
                          ? "text-green-400"
                          : connectionQuality === "good"
                            ? "text-yellow-400"
                            : "text-red-400"
                      }`}
                    >
                      {connectionQuality === "excellent" && (
                        <Wifi className="w-3 h-3" />
                      )}
                      {connectionQuality === "good" && (
                        <Wifi className="w-3 h-3" />
                      )}
                      {connectionQuality === "poor" && (
                        <WifiOff className="w-3 h-3" />
                      )}
                      {connectionQuality}
                    </span>
                    {isConnected && (
                      <>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDuration(callDuration)}
                        </span>
                      </>
                    )}
                    {roomId && !isConnected && (
                      <>
                        <span className="text-gray-400">•</span>
                        <span className="text-blue-400 flex items-center gap-1">
                          <LinkIcon className="w-3 h-3" />
                          Room: {roomId}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Active Links Counter */}
              {activeLinks.length > 0 && !isConnected && (
                <div className="hidden md:flex items-center gap-2 ml-4 px-3 py-1.5 bg-green-500/20 rounded-lg">
                  <Users className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-green-400">
                    {activeLinks.length} active link(s)
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleReturn}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
                <span className="hidden sm:inline text-white text-sm">
                  Return
                </span>
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-white" />
                ) : (
                  <Moon className="w-5 h-5 text-white" />
                )}
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors lg:hidden"
              >
                <Menu className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="flex-1 p-6 flex gap-4">
          {/* Remote Video (Main) */}
          <div className="flex-1 relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-3xl"></div>
            {isConnected ? (
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover rounded-3xl ring-2 ring-white/10"
              />
            ) : (
              <div className="w-full h-full rounded-3xl bg-black/50 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center max-w-md px-6">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center animate-pulse">
                    <Video className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    Anonymous Video Chat
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Choose how you want to connect:
                  </p>

                  {/* Link Input Field */}
                  {showLinkInput && (
                    <div className="mt-4 p-4 bg-white/10 rounded-xl">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={enteredLink}
                          onChange={(e) => setEnteredLink(e.target.value)}
                          placeholder="Paste link here..."
                          className="flex-1 px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          onClick={joinViaLink}
                          disabled={isJoining || !enteredLink}
                          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-medium flex items-center gap-2 disabled:opacity-50"
                        >
                          {isJoining ? (
                            <>Joining...</>
                          ) : (
                            <>
                              <LogIn className="w-4 h-4" />
                              Join
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Active Links Display */}
                  {activeLinks.length > 0 && (
                    <div className="mt-4 p-3 bg-white/5 rounded-xl">
                      <p className="text-sm text-gray-300 mb-2">
                        Your active links:
                      </p>
                      <div className="space-y-2">
                        {activeLinks.map((link, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-gray-400 truncate">
                              {link}
                            </span>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(link);
                                setCopied(true);
                                setTimeout(() => setCopied(false), 2000);
                              }}
                              className="p-1 hover:bg-white/10 rounded"
                            >
                              {copied ? (
                                <Check className="w-3 h-3 text-green-400" />
                              ) : (
                                <Copy className="w-3 h-3 text-gray-400" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Anonymous User Indicator */}
            {isConnected && (
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md rounded-xl px-4 py-2 border border-white/10">
                <p className="text-white text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Connected to Stranger
                  {roomId && (
                    <span className="text-xs text-gray-400">
                      (Room: {roomId})
                    </span>
                  )}
                </p>
              </div>
            )}

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-4 rounded-xl transition-all ${
                  isMuted
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                {isMuted ? (
                  <MicOff className="w-5 h-5 text-white" />
                ) : (
                  <Mic className="w-5 h-5 text-white" />
                )}
              </button>
              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`p-4 rounded-xl transition-all ${
                  isVideoOff
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-white/20 hover:bg-white/30"
                }`}
              >
                {isVideoOff ? (
                  <VideoOff className="w-5 h-5 text-white" />
                ) : (
                  <Video className="w-5 h-5 text-white" />
                )}
              </button>
              <button className="p-4 bg-white/20 hover:bg-white/30 rounded-xl transition-all">
                <Volume2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Local Video (Picture-in-Picture) */}
          <div className="w-64 relative group">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover rounded-2xl ring-2 ring-white/20"
            />
            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-white flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              You (Anonymous)
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="bg-black/30 backdrop-blur-lg border-t border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {!isConnected ? (
                <>
                  <button
                    onClick={findRandomMatch}
                    disabled={isConnecting}
                    className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-medium text-white hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-105 disabled:opacity-50 flex items-center gap-2"
                  >
                    <Sparkles className="w-5 h-5" />
                    {isConnecting ? "Finding..." : "Random Match"}
                  </button>
                  <button
                    onClick={() => setShowLinkInput(!showLinkInput)}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium text-white transition-all flex items-center gap-2"
                  >
                    <Link2 className="w-5 h-5" />
                    Join with Link
                  </button>
                  <button
                    onClick={generateOneTimeLink}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium text-white transition-all flex items-center gap-2 relative"
                  >
                    <Copy className="w-5 h-5" />
                    Create Link
                    {copied && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        Copied!
                      </span>
                    )}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsConnected(false)}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-medium text-white transition-all flex items-center gap-2"
                >
                  <PhoneOff className="w-5 h-5" />
                  End Call
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all">
                <Shield className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      {showSidebar && (
        <div className="w-80 bg-gray-900 border-l border-white/10 flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-400" />
                Anonymous Chat
              </h2>
              <button
                onClick={() => setShowSidebar(false)}
                className="p-1 hover:bg-white/10 rounded-lg lg:hidden"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              All messages are anonymous
            </p>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.userId === currentUser.id ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-3 ${
                    message.userId === "system"
                      ? "bg-white/5 text-gray-300 text-sm italic"
                      : message.userId === currentUser.id
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        : "bg-white/10 text-white"
                  }`}
                >
                  {message.type === "emoji" ? (
                    <span className="text-3xl">{message.content}</span>
                  ) : (
                    <>
                      {message.userId !== "system" &&
                        message.userId !== currentUser.id && (
                          <p className="text-xs font-medium mb-1 text-gray-300">
                            Stranger
                          </p>
                        )}
                      {message.userId === currentUser.id && (
                        <p className="text-xs font-medium mb-1 text-white/80">
                          You
                        </p>
                      )}
                      <p className="text-sm">{message.content}</p>
                    </>
                  )}
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 rounded-2xl p-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></span>
                    <span
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-white/10">
            {showEmojiPicker && (
              <div className="absolute bottom-20 right-4 z-50">
                <div className="bg-gray-800 rounded-xl p-2 border border-white/10">
                  <div className="grid grid-cols-6 gap-1">
                    {[
                      "😊",
                      "😂",
                      "❤️",
                      "👍",
                      "🎉",
                      "😢",
                      "😍",
                      "🔥",
                      "✨",
                      "🌟",
                      "💯",
                      "🤔",
                    ].map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => sendEmoji(emoji)}
                        className="p-2 hover:bg-white/10 rounded-lg text-xl"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 bg-white/10 rounded-xl px-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Type anonymously..."
                  className="flex-1 py-3 bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none"
                />
                <button
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Smile className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <button
                onClick={sendMessage}
                className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnonymousVideoChat;
