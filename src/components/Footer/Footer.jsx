import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-white p-10">
        <aside className="gap-4">
          <div>
            <a className="font-bold text-xl text-blue-400">
              Auction<span className="text-yellow-400">Gallery</span>
            </a>
          </div>
          <p className="font-bold">Bid. Win. Own.</p>
          <ul className="flex gap-12">
            <li>Home</li>
            <li>Auctions</li>
            <li>Categories</li>
            <li>How to works</li>
          </ul>
          <p className="font-semibold">
            Copyright © {new Date().getFullYear()} ActionHub - All right
            reserved
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
