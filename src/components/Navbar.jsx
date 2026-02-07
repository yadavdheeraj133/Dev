import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="navbar fixed top-0 left-0   h-15 w-full  bg-[rgba(28,31,38,1)] flex items-center justify-between px-6 md:px-10 py-4 z-50 ">
        <ScrollLink
          to="Hero"
          smooth={true}
          duration={500}
          className="text-white font-bold text-xl cursor-pointer">
          Dev Tracker
        </ScrollLink>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden text-white">
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <div className={`${open ? 'block' : 'hidden'} nav-items absolute top-full left-0 w-full bg-[rgba(28,31,38,1)] md:static md:w-auto md:bg-transparent md:flex md:items-center md:space-x-4`}>

          <div className="flex flex-col md:flex-row md:items-center md:gap-4 w-full md:w-auto">
            <ScrollLink
              to="features"
              smooth={true}
              duration={500}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-white/70 hover:text-blue-400 md:inline md:px-0 md:py-0">
              Features
            </ScrollLink>

            <ScrollLink
              to="Dashboard"
              smooth={true}
              duration={500}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-white/70 hover:text-blue-400 md:inline md:px-0 md:py-0">
              Dashboard
            </ScrollLink>

            <ScrollLink
              to="Community"
              smooth={true}
              duration={500}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-white/70 hover:text-blue-400 md:inline md:px-0 md:py-0">
              Community
            </ScrollLink>

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-white/70 hover:text-blue-400 md:inline md:px-0 md:py-0">
              Login
            </Link>

            <div className="px-6 py-3 md:px-0 md:py-0 md:ml-2">
              <button className="w-full md:w-auto text-white/90 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer bg-[#6C63FF] hover:text-blue-500 hover:bg-white/85 py-2.5 font-bold px-4 rounded-[7px]">
                Get Started
              </button>
            </div>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;
