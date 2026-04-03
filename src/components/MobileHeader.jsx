import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const mobileMenu = [
  { label: "Home", to: "/" },
  { label: "Find a Class", to: "/find-a-class" },

  {
    label: "Services",
     to: "/services",
    children: [
      { label: "Weekly Classes", to: "/services/weekly" },
      { label: "Holiday Camps", to: "/services/camps" },
      { label: "One-to-one Training", to: "/services/training" },
      { label: "Birthday Parties", to: "/services/parties" },
      { label: "Club", to: "/services/club" },
    ],
  },

  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "Meet the Team", to: "/about/team" },
      { label: "SSS Uniform", to: "/about/uniform" },
      { label: "London Venues", to: "/about/venues" },
      { label: "Reviews", to: "/about/reviews" },
    ],
  },

  {
    label: "Franchise",
    to: "/franchise",
    children: [
      { label: "Investment", to: "/franchise/investment" },
      { label: "Support", to: "/franchise/support" },
      { label: "Ideal Candidate", to: "/franchise/ideal" },
      { label: "Case Study", to: "/franchise/case-study" },
    ],
  },

  {
    label: "Vacancies",
    to: "/coaching",
    children: [
      { label: "Become a Coach", to: "/coaching/coach" },
      { label: "Venue Manager", to: "/coaching/manager" },
    ],
  },

  { label: "Contact", to: "/contact" },
];

const MobileHeader = () => {
  const [open, setOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const location = useLocation();

  const toggleSubMenu = (label) => {
    setOpenSubMenu(openSubMenu === label ? null : label);
  };

  const isHome = location.pathname === "/";

  return (
    <>
      {/* Mobile Slide Menu */}
      <div
        className={`fixed inset-0 z-[9999999999999999999999] bg-[#164fa6] bg-[url('/assets/header-bg.webp')] bg-cover bg-center transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-white"
        >
          <X size={28} />
        </button>

        {/* Menu Content */}
        <div className="pt-20 px-6 text-white space-y-6">
          {mobileMenu.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                {item.to ? (
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium"
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <span className="text-lg font-medium">
                    {item.label}
                  </span>
                )}

                {item.children && (
                  <button
                    onClick={() => toggleSubMenu(item.label)}
                    className="text-white text-sm"
                  >
                    {openSubMenu === item.label ? "▲" : "▼"}
                  </button>
                )}
              </div>

              {/* Sub Menu */}
              {item.children && openSubMenu === item.label && (
                <div className="mt-3 ml-4 space-y-4">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      onClick={() => setOpen(false)}
                      className="block text-sm text-white/90 border-b border-white/20 pb-2"
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* CTA */}
          <div className="bg-[#FFDE14] rounded-2xl p-4 mt-8 text-center">
            <p className="text-[#042C89] font-bold text-lg">
              BOOK A FREE TRIAL
            </p>
            <button className="mt-3 bg-[#042C89] text-white rounded-full px-6 py-2">
              Book a Free Trial
            </button>
          </div>

          {/* Phone */}
          <a
            href="tel:02072052723"
            className="flex items-center justify-center gap-2 bg-white text-[#042C89] rounded-full py-3 mt-4"
          >
            📞 020 72052723
          </a>

          {/* Login */}
          <button className="w-full bg-[#FFDE14] text-[#042C89] rounded-full py-3 mt-3">
            Log In
          </button>
        </div>
      </div>

      {/* Top Mobile Header */}
      <header
        className={`mobileHeader ${
          isHome ? "homeHeader" : ""
        } md:hidden fixed top-0 left-0 w-full z-[90]`}
      >
        <div className="flex items-center justify-between px-4 py-3 bg-transparent">
          <NavLink to="/">
            <img
              src="/assets/SambaLogo.png"
              alt="Logo"
              className="h-10"
            />
          </NavLink>

          <button onClick={() => setOpen(true)}>
            <Menu size={28} className="text-white" />
          </button>
        </div>
      </header>
    </>
  );
};

export default MobileHeader;
