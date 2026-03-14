import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faClipboardList,
  faXmark,
  faRightFromBracket
} from "@fortawesome/free-solid-svg-icons";

function Sidebar({ activePage, setActivePage, open, setOpen }) {

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menu = [
    { id: "dashboard", name: "Dashboard", icon: faGauge },
    { id: "complaints", name: "Complaints", icon: faClipboardList },
  ];

  const handleLogout = () => {
    localStorage.removeItem("activePage");
    setActivePage("landing");
    setShowLogoutModal(false);
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 z-50 w-64 h-screen overflow-hidden bg-[#4C1D95] flex flex-col px-6 py-6 text-white transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >

        {/* CLOSE ICON */}
        <div className="flex justify-end md:hidden mb-4">
          <button onClick={() => setOpen(false)}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* LOGO */}
        <div className="mb-7 flex flex-row gap-2 items-center">
          <img
            src="/images/commuTrack.png"
            className="w-10 h-10 rounded-full bg-white p-1"
          />
          <h2 className="text-lg font-semibold tracking-wide">
            CommuTrack
          </h2>
        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-2 flex-1">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-semibold transition
              ${
                activePage === item.id
                  ? "bg-white text-[#4C1D95]"
                  : "hover:bg-purple-700"
              }`}
            >
              <FontAwesomeIcon icon={item.icon} />
              {item.name}
            </button>
          ))}
        </nav>

        {/* LOGOUT BUTTON */}
        <button
          onClick={() => setShowLogoutModal(true)}
          className="flex items-center gap-3 px-4 py-2 mt-6 rounded-lg text-sm font-semibold bg-purple-800 hover:bg-purple-700 transition"
        >
          <FontAwesomeIcon icon={faRightFromBracket} />
          Logout
        </button>

      </aside>


      {/* LOGOUT MODAL */}
      {showLogoutModal && (

        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[100]">

          <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-sm p-6">

            <h2 className="text-lg font-semibold mb-2 text-gray-800">
              Confirm Logout
            </h2>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to logout from the system?
            </p>

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 text-sm rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm rounded-lg bg-[#4C1D95] text-white hover:bg-purple-800"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default Sidebar;