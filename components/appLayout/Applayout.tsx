"use client";
import { useState } from "react";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
function Applayout({ children }: { children: React.ReactNode }) {
  const [sidebarActive, setsidebarActive] = useState(false);

  return (
    <div className="flex fixed top-0 w-full h-full bg-gray-200 bg-opacity-50 dark:bg-gray-950">
      <div className="w-[16%] hidden lg:block">
        <AppSidebar />
      </div>
      <div
        className={`z-20 md:w-[30%] absolute top-0 left-0 h-full border-l-2 border-gray-600 lg:hidden transition-all duration-150 ease-in-out
          ${
            sidebarActive
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          }
        `}
      >
        <AppSidebar />
      </div>
      <div className="w-full lg:w-[84%]">
        <AppHeader sidebar={{ sidebarActive, setsidebarActive }} />
        <div className="p-2 sm:p-5 h-full overflow-y-scroll hidel_slide_roler">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Applayout;
