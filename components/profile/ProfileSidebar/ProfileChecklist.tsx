import React, { memo } from "react";
import { ListCheck, CheckCircle } from "lucide-react";

interface ChecklistItem {
  title: string;
  completed: boolean;
  description: string;
}

const ProfileCheckList: React.FC = memo(() => {
  const user = {
    Firstname: "Alex",
    LastName: "Chen",
    Skills: ["Photography", "Writing", "Video Editing"],
    Social: ["Instagram", "Twitter", "GitHub"],
  };

  const profileCompletion: number = 65;
  const totalPost = 12;

  const checklistItems: ChecklistItem[] = [
    {
      title: "Create Profile",
      completed: true,
      description: "Setup your basic profile",
    },
    {
      title: "Post Article & Video",
      completed: totalPost > 0,
      description: "Upload Articles & Videos on Typeora",
    },
    {
      title: "Complete Profile",
      completed: profileCompletion === 100,
      description: "Fill up all personal information",
    },
    {
      title: "Add Skills",
      completed: user.Skills.length > 0,
      description: "Showcase your top skills",
    },
    {
      title: "Connect Social",
      completed: user.Social.length > 0,
      description: "Link your social profiles",
    },
  ];
  const completedCount = checklistItems.filter((item) => item.completed).length;
  return (
    <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-3 font-semibold text-gray-800 dark:text-gray-200">
          <ListCheck className="w-5 h-5 text-blue-500" />
          Profile Checklist
        </h3>
        <span className="text-xs bg-linear-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-full font-medium shadow-sm">
          {completedCount}/{checklistItems.length} completed
        </span>
      </div>
      <div className="mt-4 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
          style={{
            width: `${(completedCount / checklistItems.length) * 100}%`,
          }}
        />
      </div>
      <div className="mt-6 space-y-4">
        {checklistItems.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 group hover:bg-gray-50 dark:hover:bg-gray-800/50 p-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="relative mt-0.5">
              <div
                className={`p-1 rounded-full transition-all duration-300 ${
                  item.completed
                    ? "bg-linear-to-r from-green-500 to-emerald-500 shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700"
                }`}
              >
                {item.completed ? (
                  <CheckCircle className="w-4 h-4 text-white" />
                ) : (
                  <div className="w-4 h-4 rounded-full border-2 border-gray-300 dark:border-gray-600 group-hover:border-blue-400 transition-colors"></div>
                )}
              </div>
              {!item.completed && (
                <span className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-20 pointer-events-none"></span>
              )}
            </div>

            <div className="flex-1">
              <p
                className={`font-medium text-sm transition-all ${
                  item.completed
                    ? "line-through text-gray-400 dark:text-gray-500"
                    : "text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                }`}
              >
                {item.title}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                {item.description}
              </p>
            </div>
            {!item.completed && (
              <span className="text-xs text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                Start →
              </span>
            )}
          </div>
        ))}
      </div>
      {completedCount === checklistItems.length ? (
        <div className="mt-6 p-3 bg-linear-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg text-center">
          <p className="text-sm font-medium text-green-700 dark:text-green-400">
            🎉 Congratulations! Your profile is complete!
          </p>
        </div>
      ) : (
        <div className="mt-6 text-center">
          <button className="text-sm text-blue-500 hover:text-blue-600 font-medium hover:underline transition-all">
            Complete your profile
          </button>
        </div>
      )}
    </div>
  );
});

ProfileCheckList.displayName = "ProfileCheckList";

export default ProfileCheckList;
