"use client";
import { useState } from "react";
import Content from "@/components/save/SaveContent";
import Headers from "@/components/save/Saveheaders";
import RecentActivity from "@/components/save/RecentActivity";
import SavedType from "@/components/save/SavedType";

function Saved() {
  const [activeTab, setActiveTab] = useState("article");
  const [savedItems, setSavedItems] = useState([...Array(4)]);

  const toggleSaveItem = (index: any) => {
    const newSavedItems = [...savedItems];
    newSavedItems[index] = newSavedItems[index] ? null : {};
    setSavedItems(newSavedItems);
  };
  return (
    <div className=" mb-16" style={{ willChange: "transform" }}>
      <Headers />
      <div className="content mt-10 sm:mt-20 text-gray-600 dark:text-gray-200">
        <SavedType activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex flex-col gap-y-4 w-full sm:flex-row justify-between *:bg-white *:dark:bg-gray-900 *:bg-opacity-90 *:p-5 *:rounded-lg *:shadow-sm">
          <Content
            toggleSaveItem={toggleSaveItem}
            activeTab={activeTab}
            savedItems={savedItems}
          />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}

export default Saved;
