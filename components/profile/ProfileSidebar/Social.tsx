import React, { memo, ReactElement, useState } from "react";
import {
  Share2,
  Github,
  Twitter,
  Linkedin,
  Plus,
  X,
  Instagram,
  Globe,
  Youtube,
  Hash,
} from "lucide-react";

interface SocialLink {
  key: string;
  url: string;
  platform: string;
}

const socialIcons: Record<string, ReactElement> = {
  github: <Github className="w-5 h-5" />,
  twitter: <Twitter className="w-5 h-5 text-blue-400" />,
  linkedin: <Linkedin className="w-5 h-5 text-blue-600" />,
  instagram: <Instagram className="w-5 h-5 text-pink-500" />,
  youtube: <Youtube className="w-5 h-5 text-red-500" />,
  medium: <Hash className="w-5 h-5 text-gray-600" />,
  portfolio: <Globe className="w-5 h-5 text-purple-500" />,
  other: <Share2 className="w-5 h-5 text-purple-500" />,
};

function Social() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    {
      key: "github",
      platform: "GitHub",
      url: "https://github.com/alexchen",
    },
    {
      key: "twitter",
      platform: "Twitter",
      url: "https://twitter.com/alexchen",
    },
    {
      key: "linkedin",
      platform: "LinkedIn",
      url: "https://linkedin.com/in/alexchen",
    },
    {
      key: "instagram",
      platform: "Instagram",
      url: "https://instagram.com/alex.chen",
    },
    {
      key: "portfolio",
      platform: "Portfolio",
      url: "https://alexchen.photos",
    },
  ]);

  const [showAddInput, setShowAddInput] = useState(false);
  const [newPlatform, setNewPlatform] = useState("github");
  const [customPlatform, setCustomPlatform] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const addSocialLink = async () => {
    if (!newUrl.trim()) return;

    const platformKey =
      newPlatform === "other"
        ? customPlatform.toLowerCase().replace(/\s+/g, "-")
        : newPlatform;

    const newLink: SocialLink = {
      platform: newPlatform === "other" ? customPlatform : newPlatform,
      url: newUrl.trim(),
      key: platformKey,
    };

    const alreadyExists = socialLinks.some((link) => link.key === platformKey);
    if (alreadyExists) {
      alert("Platform already exists");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSocialLinks([...socialLinks, newLink]);
      setLoading(false);
      setNewUrl("");
      setCustomPlatform("");
      setNewPlatform("github");
      setShowAddInput(false);
    }, 500);
  };

  const removeSocialLinks = (keysToRemove: string[]) => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const updatedLinks = socialLinks.filter(
        (link) => !keysToRemove.includes(link.key),
      );
      setSocialLinks(updatedLinks);
      setSelectedKeys([]);
      setLoading(false);
    }, 500);
  };
  const platforms = [
    { value: "github", label: "GitHub" },
    { value: "twitter", label: "Twitter" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "instagram", label: "Instagram" },
    { value: "youtube", label: "YouTube" },
    { value: "medium", label: "Medium" },
    { value: "portfolio", label: "Portfolio" },
    { value: "other", label: "Other Platform" },
  ];

  return (
    <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-3 font-semibold text-gray-800 dark:text-gray-200">
          <div className="p-2 ">
            <Share2 className="w-5 h-5 text-white" />
          </div>
          Connect With Me
        </h3>
        <button
          onClick={() => setShowAddInput(!showAddInput)}
          className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {showAddInput && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-3 border border-gray-200 dark:border-gray-700">
          <select
            value={newPlatform}
            onChange={(e) => setNewPlatform(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {platforms.map((platform) => (
              <option key={platform.value} value={platform.value}>
                {platform.label}
              </option>
            ))}
          </select>

          {newPlatform === "other" && (
            <input
              type="text"
              value={customPlatform}
              onChange={(e) => setCustomPlatform(e.target.value)}
              placeholder="Platform name (e.g. TikTok, Discord)"
              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          <div className="flex gap-2 items-center">
            <input
              type="url"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder={`https://${
                newPlatform === "other"
                  ? customPlatform || "platform"
                  : newPlatform
              }.com/username`}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={addSocialLink}
              disabled={loading || !newUrl.trim()}
              className="px-4 py-2 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add
            </button>
          </div>
        </div>
      )}

      {socialLinks.length > 0 ? (
        <div className="mt-4 space-y-2">
          {selectedKeys.length > 0 && (
            <div className="flex justify-end mb-3">
              <button
                onClick={() => removeSocialLinks(selectedKeys)}
                disabled={loading}
                className="px-4 py-2 bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white text-sm rounded-lg font-medium transition-all flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Delete Selected ({selectedKeys.length})
              </button>
            </div>
          )}

          {socialLinks.map(({ key, url, platform }) => (
            <div
              key={key}
              className="relative group flex items-center gap-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 px-4 py-3 rounded-lg transition-all border border-gray-100 dark:border-gray-800"
            >
              <input
                type="checkbox"
                className="absolute left-2 opacity-0 group-hover:opacity-100 form-checkbox text-blue-500 rounded transition-opacity"
                checked={selectedKeys.includes(key)}
                onChange={(e) => {
                  const isChecked = e.target.checked;
                  setSelectedKeys((prev) =>
                    isChecked ? [...prev, key] : prev.filter((k) => k !== key),
                  );
                }}
                disabled={loading}
              />
              <span
                className={`shrink-0 ${selectedKeys.length > 0 ? "ml-6" : ""}`}
              >
                {socialIcons[key.toLowerCase()] || socialIcons.other}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                  {platform}
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-500 hover:underline block truncate"
                >
                  {url.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </div>
              <button
                onClick={() => removeSocialLinks([key])}
                disabled={loading}
                className="text-gray-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 text-center py-8 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700">
          <div className="flex justify-center">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full">
              <Share2 className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
          </div>
          <h4 className="mt-3 font-medium text-gray-700 dark:text-gray-300">
            No social links added
          </h4>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Let people know where they can connect with you
          </p>
          <button
            onClick={() => setShowAddInput(true)}
            className="mt-4 inline-flex items-center gap-1 px-4 py-2 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium rounded-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            Add social link
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(Social);
