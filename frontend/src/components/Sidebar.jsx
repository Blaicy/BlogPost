import { Book, Contact, GitGraph, Home, SaveIcon } from "lucide-react";

export default function Sidebar({ isOpen, setIsOpen, setActiveSection }) {
  return (
    <div
      className={`fixed top-[64px] left-0 h-[calc(100%-64px)] w-64 bg-gray-800 text-white transform transition-transform duration-300 z-40 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <ul className="space-y-4 p-5">
        <li
            onClick={() => { 
              setActiveSection("home"); 
              setIsOpen(false); 
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
            <Home className="w-5 h-5" />   
            <span>Home</span>       
          </li>
        <li
          onClick={() => { 
            setActiveSection("library"); 
            setIsOpen(false); 
          }}
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
          <SaveIcon className="w-5 h-5" />   
          <span>Library</span>          
        </li>
        <li
            onClick={() => { 
              setActiveSection("profile"); 
              setIsOpen(false); 
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
            <Contact className="w-5 h-5" />   
            <span>Profile</span>       
          </li>
        <li
            onClick={() => { 
              setActiveSection("stories"); 
              setIsOpen(false); 
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
            <Book className="w-5 h-5" />   
            <span>Stories</span>       
          </li>
       <li
            onClick={() => { 
              setActiveSection("stats"); 
              setIsOpen(false); 
            }}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-700 p-2 rounded">
            <GitGraph className="w-5 h-5" />   
            <span>Stats</span>       
          </li>
      </ul>
    </div>
  );
}
