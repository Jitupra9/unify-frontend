import { useState } from "react";
import { Link, Facebook, Twitter, Linkedin, Mail } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
function Share() {
  const [shareUrl, setShareUrl] = useState<string>("");
  const title = "Check this out!";

  // Get current URL on client side
  if (typeof window !== "undefined" && !shareUrl) {
    setShareUrl(window.location.href);
  }

  const copyToClipboard = async () => {
    if (!shareUrl) return;

    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied to clipboard!", {
        position: "bottom-center",
        style: {
          borderRadius: "8px",
          background: "#333",
          color: "#fff",
        },
      });
    } catch (error) {
      toast.error("Failed to copy link", {
        position: "bottom-center",
        style: {
          borderRadius: "8px",
          background: "#333",
          color: "#fff",
        },
      });
    }
  };

  const shareToFacebook = () => {
    if (!shareUrl) return;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(facebookUrl, "_blank", "noopener,noreferrer");
  };

  const shareToTwitter = () => {
    if (!shareUrl) return;
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer");
  };

  const shareToLinkedIn = () => {
    if (!shareUrl) return;
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(linkedinUrl, "_blank", "noopener,noreferrer");
  };

  const shareToEmail = () => {
    if (!shareUrl) return;
    const emailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check this out: ${shareUrl}`)}`;
    window.location.href = emailUrl;
  };

  return (
    <div className="overflow-hidden">
      <Toaster />
      <div className="bg-white dark:bg-gray-800 rounded-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Share this
          </h3>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 p-3">
          <button
            onClick={copyToClipboard}
            className="flex flex-col items-center p-3 space-y-2 transition-all duration-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <Link className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Copy link
            </span>
          </button>

          <button
            onClick={shareToFacebook}
            className="flex flex-col items-center p-3 space-y-2 transition-all duration-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <Facebook className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Facebook
            </span>
          </button>

          <button
            onClick={shareToTwitter}
            className="flex flex-col items-center p-3 space-y-2 transition-all duration-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-400 dark:text-blue-400">
              <Twitter className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Twitter
            </span>
          </button>

          <button
            onClick={shareToLinkedIn}
            className="flex flex-col items-center p-3 space-y-2 transition-all duration-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
              <Linkedin className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              LinkedIn
            </span>
          </button>

          <button
            onClick={shareToEmail}
            className="flex flex-col items-center p-3 space-y-2 transition-all duration-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Email
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Share;
