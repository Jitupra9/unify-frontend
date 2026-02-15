"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  User,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Bell,
  Trash2,
  Download,
  Clock,
  Globe,
  MessageSquare,
  Users,
  Shield,
  Video,
  Activity,
  ChevronRight,
  AlertCircle,
  Filter,
  ShieldAlert,
  Palette,
  Smartphone,
  HelpCircle,
  Flag,
  BellOff,
  Monitor,
  Search,
  LogOut,
  ArrowLeft,
  RefreshCw,
  Save,
  UserPlus,
  Phone,
  History,
  Tablet,
  X,
  Check,
  Copy,
  QrCode,
  Ban,
  VolumeX,
  AtSign,
  Key,
  Database,
  Archive,
  Share2,
  Twitter,
  Instagram,
  Facebook,
  Github,
  Sun,
  Moon,
  Volume2,
} from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={onClose} />
        <div className="relative bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full shadow-xl">
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
};
interface SectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

interface SettingRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string | React.ReactNode;
  description?: string;
  onClick?: () => void;
  badge?: string;
  badgeColor?: "blue" | "green" | "red" | "yellow" | "gray";
  href?: string;
}

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

interface SelectProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const Section: React.FC<SectionProps> = ({ title, icon, children }) => (
  <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
      <div className="flex items-center gap-2">
        <div className="text-blue-600 dark:text-blue-400">{icon}</div>
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
      </div>
    </div>
    <div className="divide-y divide-gray-100 dark:divide-gray-800">
      {children}
    </div>
  </div>
);

const SettingRow: React.FC<SettingRowProps> = ({
  icon,
  label,
  value,
  description,
  onClick,
  badge,
  badgeColor = "gray",
  href,
}) => {
  const colors = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    green:
      "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    red: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    yellow:
      "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    gray: "bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
  };

  const content = (
    <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="text-gray-400 dark:text-gray-500 shrink-0">{icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {label}
            </span>
            {badge && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${colors[badgeColor]}`}
              >
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-4">
        {typeof value === "string" ? (
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {value}
          </span>
        ) : (
          value
        )}
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return <div onClick={onClick}>{content}</div>;
};

const Switch: React.FC<SwitchProps> = ({ checked, onChange, label }) => (
  <button
    onClick={() => onChange(!checked)}
    className="flex items-center gap-2 group"
  >
    <div className="relative">
      <div
        className={`w-10 h-6 rounded-full transition-colors ${
          checked ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
        }`}
      />
      <div
        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </div>
    {label && (
      <span className="text-sm text-gray-600 dark:text-gray-300">{label}</span>
    )}
  </button>
);

const Select: React.FC<SelectProps> = ({ value, options, onChange }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="text-sm bg-transparent border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>
);

const Badge: React.FC<{
  children: React.ReactNode;
  color?: "green" | "red" | "yellow" | "blue";
}> = ({ children, color = "blue" }) => {
  const colors = {
    green:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    red: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    yellow:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  };

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
};

// Main Component
export default function SettingsPage() {
  const [modals, setModals] = useState({
    password: false,
    twoFactor: false,
    email: false,
    phone: false,
    privacy: false,
    notifications: false,
    content: false,
    appearance: false,
    language: false,
    blocked: false,
    muted: false,
    sessions: false,
    devices: false,
    data: false,
    delete: false,
    logout: false,
    backupCodes: false,
    restricted: false,
    filters: false,
    theme: false,
    storage: false,
    social: false,
  });

  const [settings, setSettings] = useState({
    twoFactorAuth: false,
    darkMode: true,
    autoPlayVideos: false,
    restrictedMode: true,
    emailNotifications: true,
    pushNotifications: true,
    messageAlerts: true,
    weeklyDigest: false,
    batterySaver: false,
    dataSaver: false,
    autoBackup: true,
    audioDescriptions: false,
    keyboardShortcuts: true,
    voiceControl: false,
    emailVerified: true,
    phoneVerified: false,
    privateAccount: false,
    activityStatus: true,
    readReceipts: true,
    allowTagging: true,
    allowMentions: true,
    allowMessages: "everyone" as "everyone" | "followers" | "none",
    commentFilter: "moderate" as "strict" | "moderate" | "off",
    loginAlerts: true,
    saveLoginHistory: true,
    showOnlineStatus: true,
    marketingEmails: false,
    smsNotifications: false,
    highQualityImages: true,
    soundEffects: true,
    vibration: true,
  });

  const [language, setLanguage] = useState("English (US)");
  const [theme, setTheme] = useState("Dark");
  const [postPrivacy, setPostPrivacy] = useState("Friends");
  const [contentFilter, setContentFilter] = useState("Moderate");

  const [backupCodes, setBackupCodes] = useState([
    "ABCD-1234-EFGH-5678",
    "IJKL-9012-MNOP-3456",
    "QRST-7890-UVWX-1234",
    "YZAB-3456-CDEF-7890",
    "GHIJ-1234-KLMN-5678",
  ]);

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const openModal = (modal: keyof typeof modals) => {
    setModals((prev) => ({ ...prev, [modal]: true }));
  };

  const closeModal = (modal: keyof typeof modals) => {
    setModals((prev) => ({ ...prev, [modal]: false }));
  };

  const stats = [
    {
      label: "Account Age",
      value: "2 years",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      label: "Posts",
      value: "147",
      icon: <MessageSquare className="w-4 h-4" />,
    },
    { label: "Followers", value: "2.3k", icon: <Users className="w-4 h-4" /> },
    {
      label: "Following",
      value: "456",
      icon: <UserPlus className="w-4 h-4" />,
    },
  ];

  const devices = [
    {
      name: "iPhone 14 Pro",
      type: "Mobile",
      lastActive: "Active now",
      location: "San Francisco, CA",
    },
    {
      name: "MacBook Air",
      type: "Desktop",
      lastActive: "2 hours ago",
      location: "San Francisco, CA",
    },
    {
      name: "iPad Pro",
      type: "Tablet",
      lastActive: "Yesterday",
      location: "San Francisco, CA",
    },
  ];

  const sessions = [
    {
      location: "San Francisco, CA",
      device: "Chrome on macOS",
      time: "Active now",
      isCurrent: true,
    },
    {
      location: "New York, NY",
      device: "Safari on iOS",
      time: "2 hours ago",
      isCurrent: false,
    },
    {
      location: "London, UK",
      device: "Firefox on Windows",
      time: "3 days ago",
      isCurrent: false,
    },
  ];

  const quickActions = [
    {
      icon: <Download className="w-4 h-4" />,
      label: "Export Data",
      color: "text-blue-600",
      onClick: () => openModal("data"),
    },
    {
      icon: <RefreshCw className="w-4 h-4" />,
      label: "Sync Now",
      color: "text-green-600",
      onClick: () => {},
    },
    {
      icon: <Shield className="w-4 h-4" />,
      label: "Security Check",
      color: "text-purple-600",
      onClick: () => openModal("sessions"),
    },
    {
      icon: <HelpCircle className="w-4 h-4" />,
      label: "Help Center",
      color: "text-gray-600",
      onClick: () => window.open("/help", "_blank"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link
                href="/profile"
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  Settings
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Manage your account preferences
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                <Search className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Security Alert - Show if any security issues */}
        {!settings.twoFactorAuth && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 dark:border-yellow-500 p-4 mb-6 rounded-r-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-500 dark:text-yellow-400 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-medium text-yellow-800 dark:text-yellow-200">
                Security Recommendation
              </h3>
              <p className="text-yellow-700 dark:text-yellow-300 text-sm mt-1">
                Enable two-factor authentication to add an extra layer of
                security to your account.
              </p>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800"
            >
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-2">
                {stat.icon}
                <span className="text-xs">{stat.label}</span>
              </div>
              <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Account Section */}
            <Section title="Account" icon={<User className="w-5 h-5" />}>
              <SettingRow
                icon={<Lock />}
                label="Password"
                description="Change your password"
                value="Last changed 3 months ago"
                onClick={() => openModal("password")}
              />
              <SettingRow
                icon={<Shield />}
                label="Two-Factor Authentication"
                description="Add an extra layer of security"
                value={
                  <Switch
                    checked={settings.twoFactorAuth}
                    onChange={() => toggleSetting("twoFactorAuth")}
                  />
                }
                onClick={() => openModal("twoFactor")}
              />
              <SettingRow
                icon={<Mail />}
                label="Email Address"
                description="john.doe@example.com"
                value="Verified"
                badge="Verified"
                badgeColor="green"
                onClick={() => openModal("email")}
              />
              <SettingRow
                icon={<Phone />}
                label="Phone Number"
                description="+1 (555) 123-4567"
                value={settings.phoneVerified ? "Verified" : "Add"}
                badge={settings.phoneVerified ? "Verified" : "Add"}
                badgeColor={settings.phoneVerified ? "green" : "blue"}
                onClick={() => openModal("phone")}
              />
              <SettingRow
                icon={<Key />}
                label="Backup Codes"
                description="Recovery codes for account access"
                value="5 codes"
                onClick={() => openModal("backupCodes")}
              />
            </Section>

            {/* Security Section */}
            <Section title="Security" icon={<Shield className="w-5 h-5" />}>
              <SettingRow
                icon={<ShieldAlert />}
                label="Login Alerts"
                description="Get notified of new sign-ins"
                value={
                  <Switch
                    checked={settings.loginAlerts}
                    onChange={() => toggleSetting("loginAlerts")}
                  />
                }
                onClick={() => openModal("notifications")}
              />
              <SettingRow
                icon={<Eye />}
                label="Active Sessions"
                description="Manage your logged-in devices"
                value={`${sessions.length} active`}
                onClick={() => openModal("sessions")}
              />
              <SettingRow
                icon={<History />}
                label="Login History"
                description="Review recent account activity"
                value="View all"
                onClick={() => openModal("sessions")}
              />
              <SettingRow
                icon={<Smartphone />}
                label="Connected Devices"
                description="Manage devices logged into your account"
                value={`${devices.length} devices`}
                onClick={() => openModal("devices")}
              />
            </Section>

            {/* Privacy Section */}
            <Section title="Privacy" icon={<EyeOff className="w-5 h-5" />}>
              <SettingRow
                icon={<Globe />}
                label="Account Privacy"
                description={
                  settings.privateAccount ? "Private account" : "Public account"
                }
                value={settings.privateAccount ? "Private" : "Public"}
                onClick={() => openModal("privacy")}
              />
              <SettingRow
                icon={<Eye />}
                label="Activity Status"
                description="Show when you're active"
                value={
                  <Switch
                    checked={settings.activityStatus}
                    onChange={() => toggleSetting("activityStatus")}
                  />
                }
                onClick={() => openModal("privacy")}
              />
              <SettingRow
                icon={<MessageSquare />}
                label="Message Controls"
                description="Who can message you"
                value={
                  settings.allowMessages === "everyone"
                    ? "Everyone"
                    : settings.allowMessages === "followers"
                      ? "Followers"
                      : "No one"
                }
                onClick={() => openModal("privacy")}
              />
              <SettingRow
                icon={<AtSign />}
                label="Mentions & Tags"
                description="Control who can tag you"
                value={settings.allowTagging ? "Allowed" : "Disabled"}
                onClick={() => openModal("privacy")}
              />
              <SettingRow
                icon={<Ban />}
                label="Blocked Users"
                description="Manage blocked accounts"
                value="3 blocked"
                onClick={() => openModal("blocked")}
              />
              <SettingRow
                icon={<VolumeX />}
                label="Muted Users"
                description="Manage muted accounts"
                value="5 muted"
                onClick={() => openModal("muted")}
              />
            </Section>

            {/* Notifications Section */}
            <Section title="Notifications" icon={<Bell className="w-5 h-5" />}>
              <SettingRow
                icon={<Bell />}
                label="Push Notifications"
                description="Receive alerts on your devices"
                value={
                  <Switch
                    checked={settings.pushNotifications}
                    onChange={() => toggleSetting("pushNotifications")}
                  />
                }
                onClick={() => openModal("notifications")}
              />
              <SettingRow
                icon={<Mail />}
                label="Email Notifications"
                description="Get updates via email"
                value={
                  <Switch
                    checked={settings.emailNotifications}
                    onChange={() => toggleSetting("emailNotifications")}
                  />
                }
                onClick={() => openModal("notifications")}
              />
              <SettingRow
                icon={<MessageSquare />}
                label="Message Alerts"
                description="Notify about new messages"
                value={
                  <Switch
                    checked={settings.messageAlerts}
                    onChange={() => toggleSetting("messageAlerts")}
                  />
                }
                onClick={() => openModal("notifications")}
              />
              <SettingRow
                icon={<Activity />}
                label="Weekly Digest"
                description="Summary of your activity"
                value={
                  <Switch
                    checked={settings.weeklyDigest}
                    onChange={() => toggleSetting("weeklyDigest")}
                  />
                }
                onClick={() => openModal("notifications")}
              />
              <SettingRow
                icon={<BellOff />}
                label="Do Not Disturb"
                description="Schedule quiet hours"
                value="Set schedule"
                onClick={() => openModal("notifications")}
              />
            </Section>

            {/* Content Preferences */}
            <Section title="Content" icon={<Video className="w-5 h-5" />}>
              <SettingRow
                icon={<Video />}
                label="Auto-play Videos"
                description="Play videos automatically"
                value={
                  <Switch
                    checked={settings.autoPlayVideos}
                    onChange={() => toggleSetting("autoPlayVideos")}
                  />
                }
                onClick={() => openModal("content")}
              />
              <SettingRow
                icon={<Filter />}
                label="Content Filter"
                description="Filter sensitive content"
                value={
                  <Select
                    value={contentFilter}
                    options={["Strict", "Moderate", "Off"]}
                    onChange={setContentFilter}
                  />
                }
                onClick={() => openModal("filters")}
              />
              <SettingRow
                icon={<Flag />}
                label="Restricted Mode"
                description="Limit mature content"
                value={
                  <Switch
                    checked={settings.restrictedMode}
                    onChange={() => toggleSetting("restrictedMode")}
                  />
                }
                onClick={() => openModal("restricted")}
              />
              <SettingRow
                icon={<Volume2 />}
                label="Sound Effects"
                description="Play sounds for interactions"
                value={
                  <Switch
                    checked={settings.soundEffects}
                    onChange={() => toggleSetting("soundEffects")}
                  />
                }
                onClick={() => openModal("content")}
              />
            </Section>

            {/* Social Connections */}
            <Section
              title="Connected Accounts"
              icon={<Share2 className="w-5 h-5" />}
            >
              <SettingRow
                icon={<Twitter />}
                label="Twitter"
                description="Connect to share tweets"
                value="Connect"
                onClick={() => openModal("social")}
              />
              <SettingRow
                icon={<Instagram />}
                label="Instagram"
                description="Link your Instagram account"
                value="Connect"
                onClick={() => openModal("social")}
              />
              <SettingRow
                icon={<Facebook />}
                label="Facebook"
                description="Find friends and share content"
                value="Connected"
                badge="Connected"
                badgeColor="green"
                onClick={() => openModal("social")}
              />
              <SettingRow
                icon={<Github />}
                label="GitHub"
                description="Show your projects"
                value="Connect"
                onClick={() => openModal("social")}
              />
            </Section>

            {/* Data & Storage */}
            <Section
              title="Data & Storage"
              icon={<Database className="w-5 h-5" />}
            >
              <SettingRow
                icon={<Download />}
                label="Download Your Data"
                description="Get a copy of your information"
                value="Request"
                onClick={() => openModal("data")}
              />
              <SettingRow
                icon={<Database />}
                label="Storage Usage"
                description="Manage cached data"
                value="1.2 GB"
                onClick={() => openModal("storage")}
              />
              <SettingRow
                icon={<History />}
                label="Search History"
                description="Clear your search history"
                value="Clear"
                onClick={() => openModal("data")}
              />
              <SettingRow
                icon={<Archive />}
                label="Archived Content"
                description="Manage your archived stories and posts"
                value="View"
                onClick={() => openModal("data")}
              />
            </Section>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
              <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex flex-col items-center gap-2"
                  >
                    <div className={action.color}>{action.icon}</div>
                    <span className="text-xs text-gray-600 dark:text-gray-300">
                      {action.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Connected Devices */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-900 dark:text-gray-100">
                  Connected Devices
                </h3>
                <Badge color="green">{devices.length} active</Badge>
              </div>
              <div className="space-y-4">
                {devices.map((device, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      {device.type === "Mobile" ? (
                        <Smartphone className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      ) : device.type === "Desktop" ? (
                        <Monitor className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      ) : (
                        <Tablet className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {device.name}
                        </p>
                        {index === 0 && <Badge color="green">Current</Badge>}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {device.lastActive} • {device.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => openModal("devices")}
                className="mt-4 w-full py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                Manage Devices
              </button>
            </div>

            {/* Appearance */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
              <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-4">
                Appearance
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Palette className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Theme
                    </span>
                  </div>
                  <button onClick={() => openModal("theme")}>
                    <Select
                      value={theme}
                      options={["Light", "Dark", "System"]}
                      onChange={setTheme}
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      Language
                    </span>
                  </div>
                  <button onClick={() => openModal("language")}>
                    <Select
                      value={language}
                      options={["English (US)", "Spanish", "French", "German"]}
                      onChange={setLanguage}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-red-200 dark:border-red-900/30 overflow-hidden">
              <div className="px-6 py-4 bg-red-50 dark:bg-red-900/20 border-b border-red-200 dark:border-red-900/30">
                <h3 className="font-medium text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Danger Zone
                </h3>
              </div>
              <div className="divide-y divide-red-100 dark:divide-red-900/30">
                <SettingRow
                  icon={<Download />}
                  label="Export Data"
                  description="Download your account data"
                  value="Request"
                  onClick={() => openModal("data")}
                />
                <SettingRow
                  icon={<Trash2 />}
                  label="Delete Account"
                  description="Permanently delete your account"
                  value="Delete"
                  badge="Irreversible"
                  badgeColor="red"
                  onClick={() => openModal("delete")}
                />
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={() => openModal("logout")}
              className="w-full py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}

      {/* Password Change Modal */}
      <Modal
        isOpen={modals.password}
        onClose={() => closeModal("password")}
        title="Change Password"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              Password must be at least 8 characters and include a number,
              uppercase letter, and special character.
            </p>
          </div>
          <div className="flex gap-3 pt-4">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Update Password
            </button>
            <button
              onClick={() => closeModal("password")}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Two-Factor Authentication Modal */}
      <Modal
        isOpen={modals.twoFactor}
        onClose={() => closeModal("twoFactor")}
        title="Two-Factor Authentication"
      >
        <div className="space-y-4">
          {!settings.twoFactorAuth ? (
            <>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Enhance Your Account Security
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Two-factor authentication adds an extra layer of security to
                  your account by requiring a verification code in addition to
                  your password.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100 mb-2">
                  Setup Steps:
                </h4>
                <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400 list-decimal list-inside">
                  <li>
                    Download an authenticator app (Google Authenticator, Authy,
                    etc.)
                  </li>
                  <li>Scan the QR code or enter the setup key</li>
                  <li>Enter the 6-digit verification code from the app</li>
                  <li>Save your backup codes in a secure place</li>
                </ol>
              </div>

              <div className="flex justify-center p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                <div className="w-48 h-48 bg-linear-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center">
                  <QrCode className="w-32 h-32 text-white" />
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Setup Key:
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-mono">
                    ABCD EFGH IJKL MNOP
                  </code>
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                    <Copy className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Verification Code
                </label>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                Enable Two-Factor Authentication
              </button>
            </>
          ) : (
            <>
              <div className="text-center p-4">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Two-Factor Authentication is Enabled
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your account is protected with two-factor authentication.
                </p>
              </div>

              <div className="space-y-3">
                <button className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  View Backup Codes
                </button>
                <button className="w-full px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  Disable Two-Factor Authentication
                </button>
              </div>
            </>
          )}
        </div>
      </Modal>

      {/* Email Settings Modal */}
      <Modal
        isOpen={modals.email}
        onClose={() => closeModal("email")}
        title="Email Settings"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="john.doe@example.com"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              We'll send important account notifications to this email address.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Update Email
            </button>
            <button
              onClick={() => closeModal("email")}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Phone Settings Modal */}
      <Modal
        isOpen={modals.phone}
        onClose={() => closeModal("phone")}
        title="Phone Number"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone Number
            </label>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>+1 (US)</option>
                <option>+44 (UK)</option>
                <option>+91 (IN)</option>
              </select>
              <input
                type="tel"
                placeholder="555-123-4567"
                defaultValue="555-123-4567"
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {!settings.phoneVerified && (
            <>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  We'll send a verification code to this number for account
                  recovery.
                </p>
              </div>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                Send Verification Code
              </button>
            </>
          )}

          {settings.phoneVerified && (
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                <p className="text-sm text-green-800 dark:text-green-300">
                  Phone number verified
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Save
            </button>
            <button
              onClick={() => closeModal("phone")}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Privacy Settings Modal */}
      <Modal
        isOpen={modals.privacy}
        onClose={() => closeModal("privacy")}
        title="Privacy Settings"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Private Account
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Only approved followers can see your posts
              </p>
            </div>
            <Switch
              checked={settings.privateAccount}
              onChange={() => toggleSetting("privateAccount")}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Activity Status
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Show when you're active
              </p>
            </div>
            <Switch
              checked={settings.activityStatus}
              onChange={() => toggleSetting("activityStatus")}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Read Receipts
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Let others know you've seen their messages
              </p>
            </div>
            <Switch
              checked={settings.readReceipts}
              onChange={() => toggleSetting("readReceipts")}
            />
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              Who can message you
            </h4>
            <div className="space-y-2">
              {[
                { value: "everyone", label: "Everyone" },
                { value: "followers", label: "People you follow" },
                { value: "none", label: "No one" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="messagePrivacy"
                    value={option.value}
                    checked={settings.allowMessages === option.value}
                    onChange={() =>
                      setSettings((prev) => ({
                        ...prev,
                        allowMessages: option.value as
                          | "everyone"
                          | "followers"
                          | "none",
                      }))
                    }
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Allow Tagging
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Allow others to tag you in posts
              </p>
            </div>
            <Switch
              checked={settings.allowTagging}
              onChange={() => toggleSetting("allowTagging")}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Allow Mentions
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Allow others to mention you in comments
              </p>
            </div>
            <Switch
              checked={settings.allowMentions}
              onChange={() => toggleSetting("allowMentions")}
            />
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Save Privacy Settings
            </button>
          </div>
        </div>
      </Modal>

      {/* Notification Settings Modal */}
      <Modal
        isOpen={modals.notifications}
        onClose={() => closeModal("notifications")}
        title="Notification Settings"
      >
        <div className="space-y-6">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Push Notifications
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Enable Push Notifications
                </span>
                <Switch
                  checked={settings.pushNotifications}
                  onChange={() => toggleSetting("pushNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Likes on your posts
                </span>
                <Switch checked={true} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Comments on your posts
                </span>
                <Switch checked={true} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  New followers
                </span>
                <Switch checked={true} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Mentions
                </span>
                <Switch checked={true} onChange={() => {}} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Direct messages
                </span>
                <Switch
                  checked={settings.messageAlerts}
                  onChange={() => toggleSetting("messageAlerts")}
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Email Notifications
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Enable Email Notifications
                </span>
                <Switch
                  checked={settings.emailNotifications}
                  onChange={() => toggleSetting("emailNotifications")}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Weekly digest
                </span>
                <Switch
                  checked={settings.weeklyDigest}
                  onChange={() => toggleSetting("weeklyDigest")}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Marketing emails
                </span>
                <Switch
                  checked={settings.marketingEmails}
                  onChange={() => toggleSetting("marketingEmails")}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Security alerts
                </span>
                <Switch checked={true} onChange={() => {}} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              SMS Notifications
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Enable SMS notifications
              </span>
              <Switch
                checked={settings.smsNotifications}
                onChange={() => toggleSetting("smsNotifications")}
              />
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Quiet Hours
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  From
                </label>
                <input
                  type="time"
                  defaultValue="22:00"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  To
                </label>
                <input
                  type="time"
                  defaultValue="08:00"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                />
              </div>
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            Save Notification Settings
          </button>
        </div>
      </Modal>

      {/* Blocked Users Modal */}
      <Modal
        isOpen={modals.blocked}
        onClose={() => closeModal("blocked")}
        title="Blocked Users"
      >
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search blocked users..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            />
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      spam_account_{i}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      @spammer{i}
                    </p>
                  </div>
                </div>
                <button className="px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                  Unblock
                </button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Muted Users Modal */}
      <Modal
        isOpen={modals.muted}
        onClose={() => closeModal("muted")}
        title="Muted Users"
      >
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search muted users..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            />
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      user_{i}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      @username{i}
                    </p>
                  </div>
                </div>
                <button className="px-3 py-1.5 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                  Unmute
                </button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Active Sessions Modal */}
      <Modal
        isOpen={modals.sessions}
        onClose={() => closeModal("sessions")}
        title="Active Sessions"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  Current Session
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Chrome on macOS • San Francisco, CA
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {sessions.slice(1).map((session, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-200 dark:bg-gray-700 rounded-lg">
                    <Smartphone className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {session.device}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {session.location} • {session.time}
                    </p>
                  </div>
                </div>
                <button className="text-sm text-red-600 dark:text-red-400 hover:underline">
                  Revoke
                </button>
              </div>
            ))}
          </div>

          <button className="w-full px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            Log Out All Other Sessions
          </button>
        </div>
      </Modal>

      {/* Connected Devices Modal */}
      <Modal
        isOpen={modals.devices}
        onClose={() => closeModal("devices")}
        title="Connected Devices"
      >
        <div className="space-y-4">
          {devices.map((device, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-200 dark:bg-gray-700 rounded-lg">
                  {device.type === "Mobile" ? (
                    <Smartphone className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  ) : device.type === "Desktop" ? (
                    <Monitor className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <Tablet className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {device.name}
                    </p>
                    {i === 0 && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {device.lastActive} • {device.location}
                  </p>
                </div>
              </div>
              <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                Remove
              </button>
            </div>
          ))}

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            Manage Devices
          </button>
        </div>
      </Modal>

      {/* Backup Codes Modal */}
      <Modal
        isOpen={modals.backupCodes}
        onClose={() => closeModal("backupCodes")}
        title="Backup Codes"
      >
        <div className="space-y-4">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium mb-1">
                  Save these codes in a secure place
                </p>
                <p className="text-xs text-yellow-700 dark:text-yellow-400">
                  Each code can only be used once. You'll need them to access
                  your account if you lose your phone.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <div className="grid grid-cols-1 gap-2 font-mono text-sm">
              {backupCodes.map((code, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 bg-white dark:bg-gray-700 rounded-lg"
                >
                  <span className="text-gray-900 dark:text-gray-100">
                    {code}
                  </span>
                  <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded">
                    <Copy className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Download Codes
            </button>
            <button className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Print
            </button>
          </div>

          <button className="w-full px-4 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
            Generate New Codes
          </button>
        </div>
      </Modal>

      {/* Content Filters Modal */}
      <Modal
        isOpen={modals.filters}
        onClose={() => closeModal("filters")}
        title="Content Filters"
      >
        <div className="space-y-6">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Sensitive Content Filter
            </h4>
            <div className="space-y-2">
              {[
                {
                  value: "strict",
                  label: "Strict",
                  desc: "Hide most sensitive content",
                },
                {
                  value: "moderate",
                  label: "Moderate",
                  desc: "Hide some sensitive content",
                },
                { value: "off", label: "Off", desc: "Show all content" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex items-start gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="contentFilter"
                    value={option.value}
                    checked={settings.commentFilter === option.value}
                    onChange={() =>
                      setSettings((prev) => ({
                        ...prev,
                        commentFilter: option.value as
                          | "strict"
                          | "moderate"
                          | "off",
                      }))
                    }
                    className="w-4 h-4 text-blue-600 mt-1"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">
                      {option.label}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {option.desc}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Muted Words
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {["spam", "scam", "bot"].map((word, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm flex items-center gap-2"
                >
                  {word}
                  <button className="text-gray-500 hover:text-red-500">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add word to mute"
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                Add
              </button>
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Save Filter Settings
          </button>
        </div>
      </Modal>

      {/* Restricted Mode Modal */}
      <Modal
        isOpen={modals.restricted}
        onClose={() => closeModal("restricted")}
        title="Restricted Mode"
      >
        <div className="space-y-4">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-yellow-800 dark:text-yellow-300 font-medium mb-1">
                  Restricted Mode helps hide potentially mature content
                </p>
                <p className="text-xs text-yellow-700 dark:text-yellow-400">
                  When enabled, you'll see less content that may be
                  inappropriate.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Restricted Mode
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Limit mature content
              </p>
            </div>
            <Switch
              checked={settings.restrictedMode}
              onChange={() => toggleSetting("restrictedMode")}
            />
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              Content to restrict:
            </h4>
            <div className="space-y-2">
              {[
                "Profanity and hate speech",
                "Violent content",
                "Sexually suggestive content",
                "Drug-related content",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 rounded"
                    defaultChecked
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Save Settings
          </button>
        </div>
      </Modal>

      {/* Theme Modal */}
      <Modal
        isOpen={modals.theme}
        onClose={() => closeModal("theme")}
        title="Theme Settings"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: "Light", icon: <Sun className="w-6 h-6" /> },
              { name: "Dark", icon: <Moon className="w-6 h-6" /> },
              { name: "System", icon: <Monitor className="w-6 h-6" /> },
            ].map((themeOption) => (
              <button
                key={themeOption.name}
                className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-colors ${
                  (themeOption.name === "Dark" && settings.darkMode) ||
                  (themeOption.name === "Light" && !settings.darkMode)
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    darkMode: themeOption.name === "Dark",
                  }))
                }
              >
                <div
                  className={
                    themeOption.name === "Dark"
                      ? "text-gray-900 dark:text-gray-100"
                      : "text-gray-600"
                  }
                >
                  {themeOption.icon}
                </div>
                <span className="text-sm font-medium">{themeOption.name}</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Accent Color
            </h4>
            <div className="grid grid-cols-6 gap-2">
              {["blue", "purple", "green", "red", "orange", "pink"].map(
                (color) => (
                  <button
                    key={color}
                    className={`w-8 h-8 rounded-full bg-${color}-500 ${
                      color === "blue"
                        ? "ring-2 ring-offset-2 ring-blue-500"
                        : ""
                    }`}
                  />
                ),
              )}
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Apply Theme
          </button>
        </div>
      </Modal>

      {/* Language Modal */}
      <Modal
        isOpen={modals.language}
        onClose={() => closeModal("language")}
        title="Language"
      >
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {[
            "English (US)",
            "English (UK)",
            "Español",
            "Français",
            "Deutsch",
            "Italiano",
            "Português",
            "Nederlands",
            "Русский",
            "日本語",
            "한국어",
            "中文 (简体)",
            "中文 (繁體)",
            "العربية",
            "हिन्दी",
            "বাংলা",
          ].map((lang) => (
            <button
              key={lang}
              className={`w-full p-3 text-left rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                lang === "English (US)"
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  : ""
              }`}
              onClick={() => {
                setLanguage(lang);
                closeModal("language");
              }}
            >
              {lang}
            </button>
          ))}
        </div>
      </Modal>

      {/* Data Download Modal */}
      <Modal
        isOpen={modals.data}
        onClose={() => closeModal("data")}
        title="Download Your Data"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              You can request a download of your account data. This may include
              your posts, messages, photos, and account information. The process
              may take up to 48 hours.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Select data to include:
            </h4>
            <div className="space-y-2">
              {[
                "Profile information",
                "Posts and comments",
                "Photos and videos",
                "Messages",
                "Followers and following",
                "Account history",
                "Login history",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 rounded"
                    defaultChecked
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
              Format:
            </h4>
            <div className="flex gap-4">
              {["JSON", "HTML", "CSV"].map((format) => (
                <label key={format} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="format"
                    className="w-4 h-4 text-blue-600"
                    defaultChecked={format === "JSON"}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {format}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            Request Data Download
          </button>
        </div>
      </Modal>

      {/* Storage Modal */}
      <Modal
        isOpen={modals.storage}
        onClose={() => closeModal("storage")}
        title="Storage Usage"
      >
        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-800 h-4 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full"
              style={{ width: "65%" }}
            ></div>
          </div>

          <div className="space-y-3">
            {[
              { label: "Photos", size: "856 MB", percentage: 65 },
              { label: "Videos", size: "234 MB", percentage: 18 },
              { label: "Cache", size: "98 MB", percentage: 8 },
              { label: "Messages", size: "45 MB", percentage: 4 },
              { label: "Other", size: "67 MB", percentage: 5 },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-gray-600 dark:text-gray-400">
                  {item.label}
                </span>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {item.size}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <button className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Clear Cache
            </button>
          </div>
        </div>
      </Modal>

      {/* Social Connections Modal */}
      <Modal
        isOpen={modals.social}
        onClose={() => closeModal("social")}
        title="Connected Accounts"
      >
        <div className="space-y-4">
          {[
            {
              icon: <Twitter className="w-5 h-5" />,
              name: "Twitter",
              status: "Not connected",
              color: "text-blue-400",
            },
            {
              icon: <Instagram className="w-5 h-5" />,
              name: "Instagram",
              status: "Not connected",
              color: "text-pink-600",
            },
            {
              icon: <Facebook className="w-5 h-5" />,
              name: "Facebook",
              status: "Connected",
              connected: true,
              color: "text-blue-600",
            },
            {
              icon: <Github className="w-5 h-5" />,
              name: "GitHub",
              status: "Not connected",
              color: "text-gray-800 dark:text-gray-200",
            },
          ].map((account, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <div className={account.color}>{account.icon}</div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    {account.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {account.status}
                  </p>
                </div>
              </div>
              {account.connected ? (
                <button className="px-3 py-1.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                  Disconnect
                </button>
              ) : (
                <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Connect
                </button>
              )}
            </div>
          ))}
        </div>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        isOpen={modals.delete}
        onClose={() => closeModal("delete")}
        title="Delete Account"
      >
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-red-800 dark:text-red-300 font-medium mb-1">
                  This action cannot be undone
                </p>
                <p className="text-xs text-red-700 dark:text-red-400">
                  Deleting your account will permanently remove all your data,
                  including posts, photos, messages, and followers. This process
                  cannot be reversed.
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To confirm, type your username{" "}
              <span className="font-mono">@johndoe</span>
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
            />
          </div>

          <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <input type="checkbox" className="w-4 h-4 text-red-600 rounded" />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              I understand that this action is permanent and cannot be undone
            </span>
          </div>

          <button className="w-full px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
            Permanently Delete Account
          </button>
        </div>
      </Modal>

      {/* Logout Modal */}
      <Modal
        isOpen={modals.logout}
        onClose={() => closeModal("logout")}
        title="Log Out"
      >
        <div className="space-y-4">
          <div className="text-center p-4">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-8 h-8 text-gray-600 dark:text-gray-400" />
            </div>
            <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              Log out of your account?
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You can always log back in anytime. Make sure you've saved all
              your changes.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
              Log Out
            </button>
            <button
              onClick={() => closeModal("logout")}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
