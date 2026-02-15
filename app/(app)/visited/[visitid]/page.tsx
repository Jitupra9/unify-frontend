"use client";
import React, { memo, useState } from "react";
import VisitedProfileHeader from "@/components/visited/ProfileHeader";
import RightSideBar from "@/components/visited/RightSideBar";
import LeftSideBar from "@/components/visited/LeftSideBar";
import Content from "@/components/visited/content";

function ProfilePage() {
  const [expandedPost, setExpandedPost] = useState(null);
  const handleExpandPost = (postId: any) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };
  return (
    <div className=" pb-20">
      <VisitedProfileHeader />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <LeftSideBar />
        <Content
          expandedPost={expandedPost}
          handleExpandPost={handleExpandPost}
        />
        <RightSideBar />
      </div>
    </div>
  );
}

export default memo(ProfilePage);
