"use client";

import React, { useState, useRef, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Flag,
  Mail,
  MessageSquare,
  User,
  Clock,
  HelpCircle,
  Check,
  Users,
  X,
  Shield,
  FileText,
  Link as LinkIcon,
  Star,
  Zap,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Send,
  Image,
  Paperclip,
  Wifi,
  WifiOff,
  Camera,
  Video,
  Code,
  Bug,
  Server,
  Smartphone,
  Laptop,
  Tablet,
  Monitor,
  Globe,
  Copyright,
  FileCode,
  FileImage,
  FileVideo,
  FileAudio,
  Download,
  Upload,
  Trash2,
  Copy,
  CheckCircle,
  AlertCircle,
  Info,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  Clock3,
  Hourglass,
  Eye,
  EyeOff,
} from "lucide-react";

// Types
interface ReportItem {
  id: number;
  type: "Technical" | "Copyright" | "Content";
  status: "Resolved" | "In Progress" | "Pending";
  date: string;
  message: string;
  response: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  attachments: { name: string; size: string }[];
}

// Main Component
export default function ReportPage() {
  const [reportType, setReportType] = useState<
    "technical" | "copyright" | "content"
  >("technical");
  const [message, setMessage] = useState<string>("");
  const [department, setDepartment] = useState<string>("support");
  const [priority, setPriority] = useState<
    "low" | "medium" | "high" | "urgent"
  >("medium");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [expandedReport, setExpandedReport] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [reports, setReports] = useState<ReportItem[]>([
    {
      id: 1,
      type: "Content",
      status: "Resolved",
      date: "2024-02-15",
      message: "Inappropriate image in community post",
      response:
        "Thank you for your report. The content has been reviewed and removed as it violates our community guidelines.",
      priority: "High",
      attachments: [{ name: "screenshot-1.jpg", size: "2.4 MB" }],
    },
    {
      id: 2,
      type: "Technical",
      status: "In Progress",
      date: "2024-02-18",
      message: "Video playback not working on Android device",
      response:
        "Our technical team is investigating this issue. We'll update you soon.",
      priority: "Urgent",
      attachments: [],
    },
    {
      id: 3,
      type: "Copyright",
      status: "Pending",
      date: "2024-02-20",
      message: "My original photo is being used without permission",
      response: "",
      priority: "High",
      attachments: [{ name: "original-photo.jpg", size: "5.1 MB" }],
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Report type configurations
  const reportTypes = {
    technical: {
      title: "Technical Issue",
      icon: <WifiOff className="w-6 h-6" />,
      color: "blue",
      gradient: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50 dark:bg-blue-900/20",
      border: "border-blue-200 dark:border-blue-800",
      text: "text-blue-700 dark:text-blue-300",
      description: "Report bugs, crashes, or technical problems",
      placeholder: "Describe the technical issue you're experiencing...",
      fields: [
        {
          label: "Device",
          options: ["iPhone", "Android", "iPad", "Tablet", "Laptop", "Desktop"],
        },
        {
          label: "Browser/App Version",
          options: ["App v2.1.0", "App v2.0.5", "Chrome", "Safari", "Firefox"],
        },
      ],
    },
    copyright: {
      title: "Copyright Concern",
      icon: <Copyright className="w-6 h-6" />,
      color: "purple",
      gradient: "from-purple-500 to-pink-500",
      bg: "bg-purple-50 dark:bg-purple-900/20",
      border: "border-purple-200 dark:border-purple-800",
      text: "text-purple-700 dark:text-purple-300",
      description: "Report unauthorized use of your content",
      placeholder: "Describe the copyrighted work and how it's being used...",
      fields: [
        {
          label: "Type of Content",
          options: ["Photo", "Video", "Music", "Article", "Artwork", "Code"],
        },
        {
          label: "Your Relationship",
          options: ["I am the owner", "I represent the owner", "Other"],
        },
      ],
    },
    content: {
      title: "Content Report",
      icon: <Flag className="w-6 h-6" />,
      color: "red",
      gradient: "from-red-500 to-orange-500",
      bg: "bg-red-50 dark:bg-red-900/20",
      border: "border-red-200 dark:border-red-800",
      text: "text-red-700 dark:text-red-300",
      description: "Report inappropriate or harmful content",
      placeholder: "Describe the content and why it violates guidelines...",
      fields: [
        {
          label: "Content Type",
          options: ["Post", "Comment", "Image", "Video", "Message", "Profile"],
        },
        {
          label: "Violation",
          options: [
            "Harassment",
            "Hate speech",
            "Violence",
            "Nudity",
            "Spam",
            "Other",
          ],
        },
      ],
    },
  };

  const currentType = reportTypes[reportType];

  const handleSubmitReport = (e: FormEvent) => {
    e.preventDefault();
    const newReport: ReportItem = {
      id: reports.length + 1,
      type: (reportType.charAt(0).toUpperCase() + reportType.slice(1)) as any,
      status: "Pending",
      date: new Date().toISOString().split("T")[0],
      message: message,
      response: "",
      priority: (priority.charAt(0).toUpperCase() + priority.slice(1)) as any,
      attachments: attachments.map((file) => ({
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      })),
    };
    setReports([newReport, ...reports]);
    setMessage("");
    setAttachments([]);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleAttachmentChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments([...attachments, ...Array.from(e.target.files)]);
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const toggleExpandReport = (id: number) => {
    setExpandedReport(expandedReport === id ? null : id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "In Progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "High":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className="bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5" />
            <div>
              <p className="font-medium">Report Submitted!</p>
              <p className="text-sm opacity-90">
                We'll review it within 24 hours
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 pb-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="p-2 bg-white dark:bg-gray-900 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold bg-linear-to-r from-red-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Report Center
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Help us improve by reporting issues
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Report Type Selector */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  What would you like to report?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Technical Issue */}
                  <button
                    onClick={() => setReportType("technical")}
                    className={`relative p-5 rounded-xl border-2 transition-all hover:scale-[1.02] ${
                      reportType === "technical"
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-white dark:bg-gray-900"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white mb-3`}
                    >
                      <WifiOff className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      Technical Issue
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Bugs, crashes, loading problems
                    </p>
                  </button>

                  {/* Copyright Concern */}
                  <button
                    onClick={() => setReportType("copyright")}
                    className={`relative p-5 rounded-xl border-2 transition-all hover:scale-[1.02] ${
                      reportType === "copyright"
                        ? "border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-lg"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-white dark:bg-gray-900"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white mb-3`}
                    >
                      <Copyright className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      Copyright Concern
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Unauthorized use of your content
                    </p>
                  </button>

                  {/* Content Report */}
                  <button
                    onClick={() => setReportType("content")}
                    className={`relative p-5 rounded-xl border-2 transition-all hover:scale-[1.02] ${
                      reportType === "content"
                        ? "border-red-500 bg-red-50 dark:bg-red-900/20 shadow-lg"
                        : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 bg-white dark:bg-gray-900"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-linear-to-br from-red-500 to-orange-500 flex items-center justify-center text-white mb-3`}
                    >
                      <Flag className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      Content Report
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Inappropriate or harmful content
                    </p>
                  </button>
                </div>
              </div>

              {/* Report Form */}
              <div className={`border-t ${currentType.border} p-6`}>
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-3 rounded-xl bg-linear-to-br ${currentType.gradient} text-white`}
                  >
                    {currentType.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                      {currentType.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {currentType.description}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmitReport} className="space-y-5">
                  {/* Additional Fields based on report type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentType.fields.map((field, index) => (
                      <div key={index}>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          {field.label}
                        </label>
                        <select className="w-full p-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                          {field.options.map((opt, i) => (
                            <option key={i}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  {/* Priority Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Priority Level
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { value: "low", label: "Low", color: "blue" },
                        { value: "medium", label: "Medium", color: "yellow" },
                        { value: "high", label: "High", color: "orange" },
                        { value: "urgent", label: "Urgent", color: "red" },
                      ].map((p) => (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setPriority(p.value as any)}
                          className={`p-2.5 rounded-lg border-2 transition-all ${
                            priority === p.value
                              ? `border-${p.color}-500 bg-${p.color}-50 dark:bg-${p.color}-900/20`
                              : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
                          }`}
                        >
                          <span
                            className={`text-${p.color}-600 dark:text-${p.color}-400 text-sm font-medium`}
                          >
                            {p.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* URL/Link Field (for copyright and content) */}
                  {(reportType === "copyright" || reportType === "content") && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Link to the content (if applicable)
                      </label>
                      <div className="relative">
                        <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="url"
                          placeholder="https://..."
                          className="w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder={currentType.placeholder}
                      className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Attachments */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Attachments (Screenshots, files, etc.)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4">
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={handleAttachmentChange}
                        accept=".jpg,.jpeg,.png,.gif,.mp4,.pdf,.txt"
                      />

                      {attachments.length > 0 ? (
                        <div className="space-y-2">
                          {attachments.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                  {file.name}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {(file.size / 1024).toFixed(1)} KB
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeAttachment(index)}
                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                              >
                                <X className="w-4 h-4 text-gray-500" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-sm text-blue-600 hover:text-blue-700"
                          >
                            Add more files
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full py-4 flex flex-col items-center gap-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                        >
                          <Upload className="w-6 h-6" />
                          <span className="text-sm">Click to upload files</span>
                          <span className="text-xs">
                            PNG, JPG, MP4, PDF (max 10MB)
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-between pt-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      All reports are confidential
                    </p>
                    <button
                      type="submit"
                      className={`px-6 py-2.5 bg-linear-to-r ${currentType.gradient} text-white rounded-lg font-medium hover:opacity-90 transition-all shadow-lg flex items-center gap-2`}
                    >
                      <Send className="w-4 h-4" />
                      Submit Report
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Direct Support Message */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-500" />
                Contact Support Directly
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent to support!");
                }}
              >
                <div className="mb-4">
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="technical">Technical Support</option>
                    <option value="copyright">Copyright Team</option>
                    <option value="content">Content Moderation</option>
                    <option value="general">General Support</option>
                  </select>
                </div>
                <div className="mb-4">
                  <textarea
                    rows={3}
                    placeholder="Type your message here..."
                    className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-500" />
                Recent Reports
              </h2>
              <div className="space-y-3 max-h-125 overflow-y-auto pr-1">
                {reports.map((report) => (
                  <div
                    key={report.id}
                    className={`border rounded-xl p-3 cursor-pointer transition-all ${
                      expandedReport === report.id
                        ? "border-blue-300 dark:border-blue-700 bg-blue-50/30 dark:bg-blue-900/20"
                        : "hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                    onClick={() => toggleExpandReport(report.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${getStatusColor(report.status)}`}
                        >
                          {report.status}
                        </span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(report.priority)}`}
                        >
                          {report.priority}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {report.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {report.type === "Technical" && (
                        <WifiOff className="w-4 h-4 text-blue-500" />
                      )}
                      {report.type === "Copyright" && (
                        <Copyright className="w-4 h-4 text-purple-500" />
                      )}
                      {report.type === "Content" && (
                        <Flag className="w-4 h-4 text-red-500" />
                      )}
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {report.type} Report #{report.id}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                      {report.message}
                    </p>

                    {expandedReport === report.id && (
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                        {report.response ? (
                          <div className="text-sm">
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                              Response:{" "}
                            </span>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                              {report.response}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-yellow-600 dark:text-yellow-400">
                            Waiting for response...
                          </p>
                        )}
                        {report.attachments.length > 0 && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                            <Paperclip className="w-3 h-3" />
                            <span>
                              {report.attachments.length} attachment(s)
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-linear-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 shadow-xl text-white">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Quick Tips
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5" />
                  <span>Provide clear details about the issue</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5" />
                  <span>Include screenshots when possible</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5" />
                  <span>For copyright, prove your ownership</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5" />
                  <span>Check your report status regularly</span>
                </li>
              </ul>
            </div>

            {/* Response Times */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Hourglass className="w-5 h-5 text-orange-500" />
                Expected Response Times
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Urgent
                  </span>
                  <span className="font-medium text-red-600">&lt; 2 hours</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">High</span>
                  <span className="font-medium text-orange-600">
                    &lt; 6 hours
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Medium
                  </span>
                  <span className="font-medium text-yellow-600">
                    &lt; 24 hours
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Low</span>
                  <span className="font-medium text-blue-600">
                    &lt; 48 hours
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
