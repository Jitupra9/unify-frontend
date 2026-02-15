// components/ui/DefaultAvatar.tsx
import React from "react";
import { User } from "lucide-react";

interface DefaultAvatarProps {
  name?: string;
  size?: number;
  className?: string;
}
const DefaultAvatar: React.FC<DefaultAvatarProps> = ({
  name = "User",
  size = 64,
  className = "",
}) => {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-teal-500",
  ];

  const colorIndex =
    name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
    colors.length;
  const bgColor = colors[colorIndex];

  return (
    <div
      className={`${bgColor} ${className} rounded-full flex items-center justify-center text-white font-semibold`}
      style={{ width: size, height: size }}
    >
      {initials || <User size={size * 0.5} />}
    </div>
  );
};

export default DefaultAvatar;
