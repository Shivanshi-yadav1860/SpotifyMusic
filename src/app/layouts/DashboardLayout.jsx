import React from "react";
import Navbar from "../../features/dashboard/ui/components/Navbar";
import { Group, Panel, Separator } from "react-resizable-panels";
import { Outlet } from "react-router";
import Player from "../../features/player/ui/components/Player";
import Sidebar from "../../features/dashboard/ui/components/Sidebar";
import RightSidebar from "../../features/dashboard/ui/components/RightSidebar";

const DashboardLayout = () => {
  return (
    <div className="h-screen w-screen bg-black text-white overflow-hidden flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area (Between Navbar and Player) */}
      <div className="flex-1 p-2 pb-0 outline-none h-[calc(100vh-10rem)]">
        <Group direction="horizontal" className="gap-2 outline-none">
          
          {/* Left Library Sidebar */}
          <Panel
            defaultSize={20}
            className="bg-[#121212] rounded-lg flex-col overflow-hidden outline-none hidden md:flex"
          >
            <Sidebar />
          </Panel>

          <Separator className="w-2 hover:bg-white/20 transition-colors rounded-full mx-[-4px] z-10 hidden md:block cursor-col-resize" />

          {/* Center Main Content */}
          <Panel 
            defaultSize={60} 
            minSize={40}
            className="bg-[#121212] rounded-lg overflow-hidden outline-none relative"
          >
            {/* Scrollable area */}
            <div className="h-full w-full overflow-y-auto">
              <Outlet />
            </div>
          </Panel>

          <Separator className="w-2 hover:bg-white/20 transition-colors rounded-full mx-[-4px] z-10 hidden lg:block cursor-col-resize" />

          {/* Right Panel (Now Playing / Friends) */}
          <Panel 
            defaultSize={20} 
            className="bg-[#121212] rounded-lg overflow-hidden outline-none hidden lg:block"
          >
            <RightSidebar />
          </Panel>
        </Group>
      </div>

      {/* Bottom Player */}
      <div className="h-24">
        <Player />
      </div>
    </div>
  );
};

export default DashboardLayout;
