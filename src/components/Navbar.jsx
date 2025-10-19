import { useState, useEffect } from "react";
import { auth } from "../config/firebaseAuth";
import { onAuthStateChanged } from "firebase/auth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const links = ["Home", "Features", "Pricing", "About"];

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer">Pitch Craft</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => setActive(link)}
              className={`cursor-pointer hover:text-gray-200 ${
                active === link ? "border-b-2 border-white pb-1" : ""
              }`}
            >
              {link}
            </li>
          ))}
        </ul>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <img
                src={user.photoURL}
                alt="avatar"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <button
                onClick={logout}
                className="px-3 py-1 bg-white text-indigo-600 font-semibold rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <button
            //   onClick={loginWithGoogle}
              className="px-3 py-1 bg-white text-indigo-600 font-semibold rounded"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-3 bg-indigo-700 rounded-lg p-4 space-y-3">
          <ul className="space-y-2 text-sm font-medium">
            {links.map((link) => (
              <li
                key={link}
                onClick={() => {
                  setActive(link);
                  setIsOpen(false);
                }}
                className={`cursor-pointer hover:text-gray-200 ${
                  active === link ? "font-semibold text-white underline" : ""
                }`}
              >
                {link}
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-indigo-500">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={user.photoURL}
                    alt="avatar"
                    className="w-8 h-8 rounded-full border-2 border-white"
                  />
                  <span className="text-sm">{user.displayName}</span>
                </div>
                <button
                //   onClick={logout}
                  className="px-3 py-1 bg-white text-indigo-600 font-semibold rounded text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                // onClick={loginWithGoogle}
                className="w-full bg-white text-indigo-600 font-semibold py-2 rounded"
              >
                Login with Google
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
