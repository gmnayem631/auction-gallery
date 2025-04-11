import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar flex w-[90%] mx-auto justify-between">
        <div>
          <a className="btn btn-ghost text-xl text-blue-400">
            Auction<span className="text-yellow-400">Gallery</span>
          </a>
        </div>
        <div>
          <ul className="flex gap-20">
            <li>Home</li>
            <li>Auctions</li>
            <li>Categories</li>
            <li>How to works</li>
          </ul>
        </div>
        <div className="flex gap-3">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="">
              <div className="indicator">
                <div>
                  <FontAwesomeIcon
                    icon={faBell}
                    size="xl"
                    className="bg-[#EBF0F5] rounded-full p-2"
                  />
                </div>
                <span className="badge badge-sm indicator-item">8</span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
            ></div>
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
