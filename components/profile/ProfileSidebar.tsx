import React, { memo } from "react";
import ProfileCheckList from "./ProfileSidebar/ProfileChecklist";
import Profileskils from "./ProfileSidebar/Profileskils";
import ProfileStats from "./ProfileSidebar/ProfileStats";
import Social from "./ProfileSidebar/Social";
function ProfileSidebar() {
  return (
    <div
      className="w-full lg:h-[calc(100vh-80px)] hidel_slide_roler lg:overflow-hidden lg:overflow-y-scroll lg:w-[30%] space-y-5 lg:rounded-xl"
      style={{ willChange: "transform" }}
    >
      <ProfileStats />
      <Social />
      <ProfileCheckList />
      <Profileskils />
    </div>
  );
}

export default memo(ProfileSidebar);
