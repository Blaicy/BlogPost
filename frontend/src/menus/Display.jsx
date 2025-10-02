import { useState } from "react";
import Navbar2 from "../components/Navbar2";
import Sidebar from "../components/Sidebar";
import Library from "./library";
import Profile from "./profile";
import Stories from "./stories";
import Stats from "./stats";
import Home from "./Home";

export default function Display() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const renderSection = () => {
    switch (activeSection) {
      case "library":
        return <Library />;
      case "profile":
        return <Profile />;
      case "stories":
        return <Stories />;
      case "stats":
        return <Stats />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar2 toggleSidebar={() => setIsOpen(!isOpen)} />
      </div>

      <div className="flex pt-[64px] transition-all duration-300">
        <Sidebar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          setActiveSection={setActiveSection}/>

        <main
          className={`flex-1 transition-all duration-300 ${
            isOpen ? "ml-64" : "ml-0"
          } p-6`}>
          {renderSection()}
        </main>
      </div>
    </>
  );
}
