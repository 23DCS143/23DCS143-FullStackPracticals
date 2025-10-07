import React, { useEffect, useState } from "react";

export default function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-30 top-0 transition-all ${
        show ? "bg-black/80 backdrop-blur-sm py-2" : "py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <div className="text-2xl font-bold text-red-500">NetfliX</div>
        <div className="flex items-center gap-4">
          <input
            placeholder="Search (not functional)"
            className="hidden sm:inline rounded bg-black/50 px-3 py-1"
          />
          <img
            src="https://api.iconify.design/mdi/account-circle.svg"
            alt="avatar"
            className="w-8 h-8"
          />
        </div>
      </div>
    </nav>
  );
}
