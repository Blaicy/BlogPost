import {Menu, Search} from "lucide-react";
import { useState } from "react";
import { SlNote } from "react-icons/sl";
import { IoMdNotificationsOutline } from "react-icons/io";
import { Link } from "lucide-react";

export default function Navbar2({ toggleSidebar }) {
  const [query, setQuery] = useState("");

  return (
    <header className="w-full flex items-center justify-between bg-base-200 p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded hover:bg-primary/50 transition">
          <Menu />
        </button>
        <h1 className="text-2xl font-semibold">TableTalk</h1>
      </div>

      <form className="w-full max-w-lg flex items-center bg-base-100 rounded-full shadow-sm px-4 py-2">
        <Search className="w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search blog posts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent outline-none px-2 text-sm"
        />
      </form>

      <div className="flex gap-5 items-center">
        <a href='/stories'>
          <SlNote className="size-8 hover:text-primary" title="Write"/>
        </a>
        <a href='/notifications'>
          <IoMdNotificationsOutline className="size-10 hover:text-primary"title="Notifications"/>
        </a>
        <a href='/profile'>
          <div className="rounded-full w-10 h-10 bg-primary/20 flex items-center
          justify-center text-white text-[25px] hover:text-primary" title="Account">
            B </div>
        </a>
      </div>
    </header>
  );
}
