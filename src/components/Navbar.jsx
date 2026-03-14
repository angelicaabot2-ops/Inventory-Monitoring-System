import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faBars } from "@fortawesome/free-solid-svg-icons";
import NotificationModal from "./NotificationModal";

function Navbar({ activePage, setSidebarOpen }) {

  const [showNotif, setShowNotif] = useState(false);

  return (
    <header className="relative flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 bg-[#4C1D95] text-white shadow-sm">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-3 min-w-0">

        {/* HAMBURGER (MOBILE ONLY) */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden text-white"
        >
          <FontAwesomeIcon icon={faBars} className="text-lg" />
        </button>

        {/* PAGE TITLE */}
        <h1 className="text-base sm:text-lg font-semibold capitalize truncate">
          {activePage}
        </h1>

      </div>

      {/* NOTIFICATION */}
      <button
        onClick={() => setShowNotif(!showNotif)}
        className="relative flex items-center justify-center text-white hover:text-purple-200 transition"
      >
        <FontAwesomeIcon icon={faBell} className="text-base sm:text-lg" />

        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
          3
        </span>

      </button>

      {showNotif && (
        <NotificationModal setShow={setShowNotif} />
      )}

    </header>
  );
}

export default Navbar;