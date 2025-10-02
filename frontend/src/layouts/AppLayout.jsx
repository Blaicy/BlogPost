import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar2 from "../components/Navbar2";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar2 toggleSidebar={() => setIsOpen(!isOpen)} />
      </div>

      <div className="flex pt-[64px] transition-all duration-300">
        {/* Sidebar */}
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

        {/* Main Content */}
        <main
          className={`flex-1 transition-all duration-300 ${
            isOpen ? "ml-64" : "ml-0"
          } p-6`}
        >
          <Outlet />
        </main>
      </div>
    </>
  );
}
