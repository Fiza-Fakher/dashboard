import React, { useState } from "react";
import {
  Menu,
  X,
  Compass,
  CirclePlay,
  User,
  Bookmark,
  MessageSquareMore,
  NotepadText,
  MessageCircleMore,
  Settings,
  Pencil,
  CalendarDays,
  BookA,
  LaptopMinimalCheck,
  Award,
  CalendarClock,
  Notebook,
  Target,
} from "lucide-react";

function LeftSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const icons = [
    { icon: Compass, title: "Dashboard" },
    { icon: CirclePlay, title: "My Courses" },
    { icon: Bookmark, title: "Bookmarks" },
    { icon: MessageSquareMore, title: "Messages" },
    { icon: NotepadText, title: "Create Course" },
    { icon: MessageCircleMore, title: "Reviews" },
    { icon: Settings, title: "Settings" },
    { icon: User, title: "Administration" },
    { icon: Pencil, title: "Assignment" },
    { icon: CalendarDays, title: "Calendar" },
    { icon: Compass, title: "Single Dashboard" },
    { icon: BookA, title: "Dictionary" },
    { icon: LaptopMinimalCheck, title: "Forums" },
    { icon: Award, title: "Grades" },
    { icon: MessageSquareMore, title: "Messages" },
    { icon: User, title: "Participants" },
    { icon: CalendarClock, title: "Quiz" },
    { icon: Notebook, title: "Survey" },
    { icon: Target, title: "Logout" },
  ];

  return (
    <div>
      {/* Hamburger button on small screens */}
      <div className="sm:hidden p-4">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } sm:block fixed sm:relative top-0 left-0 h-full sm:h-auto bg-white shadow sm:shadow-none w-64 sm:w-56 p-4 z-50`}
      >
        {icons.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-center gap-2 py-2 hover:text-blue-600 cursor-pointer text-sm sm:text-base"
            >
              <Icon size={20} />
              <h3>{item.title}</h3> {/* ✅ text now always visible */}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LeftSidebar;
