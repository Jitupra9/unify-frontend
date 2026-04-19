import React, { memo, useState } from "react";
import { StaticImageData } from "next/image";
import Image from "next/image";
import DefaultAvatar from "../shared/DefaultAvatar";
import FollowersModal from "../shared/FollowersModel";
import FollowingModel from "../shared/FollowingModel";
import Share from "../shared/Share";
import {
  Dot,
  Edit,
  Users,
  Share2,
  MapPin,
  Link as LinkIcon,
  Heart,
} from "lucide-react";

interface User {
  Firstname: string;
  LastName: string;
  Username?: string;
  Email: string;
  Bio?: string;
  Location?: string;
  Website?: string;
  avatar?: string | StaticImageData;
  joinDate?: string;
  followers?: number;
  following?: number;
  posts?: number;
}

interface Follower {
  id: number;
  name: string;
  avatar: string;
  role: string;
}

interface Following {
  id: number;
  name: string;
  avatar?: string | StaticImageData;
  role: string;
}

interface ProfileHeaderProps {
  setisactive: (tab: string) => void;
  handleEdit: () => void;
}
const ProfileHeader: React.FC<ProfileHeaderProps> = memo((props) => {
  const [shareActive, setshareActive] = useState<boolean>(false);
  const [ShowFollowing, setShowFollowing] = useState<boolean>(false);
  const [ShowFollowers, SetShowFollowers] = useState<boolean>(false);
  const user: User = {
    Firstname: "Dharma",
    LastName: "Pradhan",
    Username: "alex.chen",
    Email: "alex.chen@example.com",
    Bio: "📸 Photography enthusiast | ✈️ Travel blogger | 🌿 Nature lover | Capturing moments around the world",
    Location: "Los Angeles, CA",
    Website: "https://alexchen.photos",
    joinDate: "January 2022",
    followers: 15234,
    following: 891,
    posts: 342,
  };
  const followers: Follower[] = [
    {
      id: 1,
      name: "Travel With Me",
      avatar: "https://i.pravatar.cc/150?img=1",
      role: "Travel Blogger",
    },
    {
      id: 2,
      name: "PhotoDaily",
      avatar: "https://i.pravatar.cc/150?img=2",
      role: "Photography Page",
    },
    {
      id: 3,
      name: "Sarah's Adventures",
      avatar: "https://i.pravatar.cc/150?img=3",
      role: "Adventure Seeker",
    },
    {
      id: 4,
      name: "Urban Explorer",
      avatar: "https://i.pravatar.cc/150?img=4",
      role: "City Photographer",
    },
    {
      id: 5,
      name: "Nature Vibes",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Nature Lover",
    },
  ];
  const formatCount = (count: number = 0): string => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + "M";
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + "K";
    }
    return count.toString();
  };

  const handleShare = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setshareActive(!shareActive);
  };

  const handleEdit = () => {
    props.setisactive("Personal");
    props.handleEdit();
  };

  return (
    <div className="bg-white dark:bg-gray-900 px-3 sm:px-5 py-2 rounded-xl shadow-sm">
      <div className="relative flex flex-col sm:flex-row py-3 items-start sm:items-center justify-between border-b border-gray-200 dark:border-gray-700 ">
        <div className=" flex items-center gap-4 w-full">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500">
              {user.avatar ? (
                <Image
                  src={user.avatar}
                  alt={`${user.Firstname} ${user.LastName}`}
                  width={64}
                  height={64}
                  className="object-cover"
                  priority
                />
              ) : (
                <DefaultAvatar
                  name={`${user.Firstname} ${user.LastName}`}
                  size={64}
                />
              )}
            </div>
            <div className="absolute bottom-0 right-0 bg-green-500 rounded-full w-4 h-4 border-2 border-white dark:border-gray-900"></div>
          </div>
          <div className=" w-full">
            <h3 className="font-bold text-2xl flex items-center gap-2">
              {`${user.Firstname} ${user.LastName}`}
              {user.Username && (
                <span className=" hidden sm:block text-sm font-normal text-gray-500 dark:text-gray-400">
                  @{user.Username}
                </span>
              )}
              <span className="  hidden sm:block ml-2 text-sm bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-2 py-1 rounded-full">
                Influencer
              </span>
            </h3>

            {user.Bio && (
              <p className=" hidden sm:block  text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-lg">
                {user.Bio}
              </p>
            )}

            <div className=" hidden sm:flex flex-wrap gap-3 text-gray-500 dark:text-gray-400 text-sm mt-1">
              {user.Location && (
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {user.Location}
                </div>
              )}
              {user.Location && user.Website && (
                <Dot className="hidden sm:block" />
              )}
              {user.Website && (
                <div className="flex items-center">
                  <LinkIcon className="w-4 h-4 mr-1" />
                  <a
                    href={user.Website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-500 transition-colors"
                  >
                    {user.Website.replace(/^https?:\/\//, "")}
                  </a>
                </div>
              )}
            </div>

            <div className="">
              <div className="flex items-center w-full sm:w-max sm:gap-4  justify-between  mt-3">
                <button
                  onClick={() => SetShowFollowers(true)}
                  className="flex flex-col sm:flex-row items-center gap-1 text-sm cursor-pointer hover:text-blue-500 transition-colors"
                >
                  <Users className="w-4 h-4 hidden sm:block" />
                  <span className="font-semibold">
                    {formatCount(user.followers)}
                  </span>
                  <span>Followers</span>
                </button>
                <button
                  onClick={() => setShowFollowing(true)}
                  className="flex flex-col sm:flex-row  items-center gap-1 text-sm cursor-pointer hover:text-blue-500 transition-colors"
                >
                  <Users className="w-4 h-4 hidden sm:block" />
                  <span className="font-semibold">
                    {formatCount(user.following)}
                  </span>
                  <span>Following</span>
                </button>
                <div className="flex flex-col sm:flex-row  items-center gap-1 text-sm">
                  <Heart className="w-4 h-4 hidden sm:block" />
                  <span className="font-semibold">
                    {formatCount(user.posts)}
                  </span>
                  <span>Posts</span>
                </div>
              </div>
              {ShowFollowers && (
                <FollowersModal
                  user={user}
                  showFollowersModal={ShowFollowers}
                  setShowFollowersModal={SetShowFollowers}
                  followers={followers}
                />
              )}
              {ShowFollowing && (
                <FollowingModel
                  user={user}
                  setShowFollowingModal={setShowFollowing}
                />
              )}
            </div>
          </div>
        </div>
        <div
          className=" my-1
        "
        >
          {user.Bio && (
            <p className=" sm:hidden text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-lg">
              {user.Bio}
            </p>
          )}
          <div className=" sm:hidden flex flex-wrap gap-3 text-gray-500 dark:text-gray-400 text-sm mt-1">
            {user.Location && (
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {user.Location}
              </div>
            )}
            {user.Location && user.Website && (
              <Dot className="hidden sm:block" />
            )}
            {user.Website && (
              <div className="flex items-center">
                <LinkIcon className="w-4 h-4 mr-1" />
                <a
                  href={user.Website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  {user.Website.replace(/^https?:\/\//, "")}
                </a>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-3 justify-between w-full sm:w-max sm:justify-normal">
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 text-sm bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
            <span className="sm:hidden md:inline-block lg:hidden xl:inline-block">
              Profile
            </span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
        {shareActive && (
          <div className="top-[90%] right-0 absolute z-10">
            <Share />
          </div>
        )}
      </div>
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm">Profile Completion: 75%</span>
          <span className="text-xs text-blue-500">Complete Profile</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `75%` }}
          ></div>
        </div>
      </div>
    </div>
  );
});
export default ProfileHeader;
