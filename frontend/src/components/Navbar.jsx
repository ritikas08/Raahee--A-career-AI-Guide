// // import React from 'react'
// // import { NavLink } from 'react-router-dom'
// // import logo from '../assets/download (2).jpeg'


// // const Navbar = () => {
// //   return (
    
// // <header className="fixed top-0 z-50 w-full bg-cyan-950 px-4 sm:px-8 py-3">
// //   < nav className=" flex flex-row justify-between items-center p-4">
// //   <div className="flex flex-row text-2xl gap-3 items-center space-x-2">
// // <img src={logo} className="size-18 rounded-full" alt="Raahee Logo" />
// //               <span className="text-lg sm:text-2xl font-bold text-cyan-400 ">Raahee</span>
// //               </div>
// //           <div className="">
// //               <ul className="flex flex-row space-x-8">
// //                   <li>
// //                       <NavLink to="/" className="text-cyan-500 hover:text-cyan-700" aria-current="page">Home</NavLink>
// //                   </li>
// //                   <li>
// //                       <NavLink to="/login" className="text-cyan-500 hover:text-cyan-700   ">Login</NavLink>
// //                   </li>
// //                   <li>
// //                       <NavLink to="/interests" className="text-cyan-500 hover:text-cyan-700">Interests</NavLink>
// //                   </li>
// //                   <li>
// //                       <NavLink to="/roadmap" className="text-cyan-500 hover:text-cyan-700">Roadmap</NavLink>
// //                   </li>
// //               </ul>
// //           </div>
// //   </nav>

// // </header>

// //   )
// // }

// // export default Navbar

// import React, { useState } from "react";
// import logo from "../assets/download (2).jpeg";

// const Navbar = ({ user, onNavigate, onLogout }) => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleLinkClick = (section) => {
//     setMenuOpen(false);
//     onNavigate?.(section);

//   };

//   return (
//     <header className="fixed top-0 z-50 w-full bg-cyan-950 px-4 sm:px-8 py-2.5 shadow-md">
//       <nav className="max-w-7xl mx-auto flex justify-between items-center">
//         {/* Brand */}
//         <button
//           type="button"
//           onClick={() => handleLinkClick("home")}
//           className="flex items-center gap-2.5 cursor-pointer"
//         >
//           <img
//             src={logo}
//             className="size-9 sm:size-11 rounded-full object-cover"
//             alt="Raahee Logo"
//           />
//           <span className="text-lg sm:text-2xl font-bold text-cyan-400">
//             Raahee
//           </span>
//         </button>

//         {/* Desktop Links */}
//         <ul className="hidden md:flex items-center gap-8 text-base font-medium">
//           <li>
//             <button
//               type="button"
//               onClick={() => handleLinkClick("home")}
//               className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
//             >
//               Home
//             </button>
//           </li>

//           {!user?.isLoggedIn ? (
//             <li>
//               <button
//                 type="button"
//                 onClick={() => handleLinkClick("login")}
//                 className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
//               >
//                 Login
//               </button>
//             </li>
//           ) : (
//             <>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => handleLinkClick("interests")}
//                   className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
//                 >
//                   Interests
//                 </button>
//               </li>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => handleLinkClick("roadmap")}
//                   className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
//                 >
//                   Roadmap
//                 </button>
//               </li>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     onLogout?.();
//                   }}
//                   className="bg-cyan-800 hover:bg-cyan-700 text-cyan-100 px-3.5 py-1.5 rounded-lg text-sm transition cursor-pointer"
//                 >
//                   Logout
//                 </button>
//               </li>
//             </>
//           )}
//         </ul>

//         {/* Mobile Hamburger Button */}
//         <button
//           type="button"
//           onClick={() => setMenuOpen((prev) => !prev)}
//           aria-label="Toggle Menu"
//           className="md:hidden p-2 rounded-lg text-cyan-100 hover:bg-cyan-900 focus:outline-none"
//         >
//           {menuOpen ? (
//             <span className="text-xl font-bold leading-none">✕</span>
//           ) : (
//             <span className="text-xl font-bold leading-none">☰</span>
//           )}
//         </button>
//       </nav>

//       {/* Mobile Dropdown Menu */}
//       {menuOpen && (
//         <ul className="md:hidden flex flex-col gap-2 pt-3 pb-2 border-t border-cyan-800 mt-2.5 text-sm font-medium">
//           <li>
//             <button
//               type="button"
//               onClick={() => handleLinkClick("home")}
//               className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
//             >
//               Home
//             </button>
//           </li>

//           {!user?.isLoggedIn ? (
//             <li>
//               <button
//                 type="button"
//                 onClick={() => handleLinkClick("login")}
//                 className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
//               >
//                 Login
//               </button>
//             </li>
//           ) : (
//             <>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => handleLinkClick("interests")}
//                   className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
//                 >
//                   Interests
//                 </button>
//               </li>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => handleLinkClick("roadmap")}
//                   className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
//                 >
//                   Roadmap
//                 </button>
//               </li>
//               <li>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     onLogout?.();
//                   }}
//                   className="w-full text-left px-3 py-2.5 rounded-lg text-red-300 hover:bg-cyan-900"
//                 >
//                   Logout
//                 </button>
//               </li>
//             </>
//           )}
//         </ul>
//       )}
//     </header>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import logo from "../assets/download (2).jpeg";

const Navbar = ({ user, onNavigate, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (section) => {
    setMenuOpen(false);
    onNavigate?.(section);
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-cyan-950 px-4 sm:px-8 py-2.5 shadow-md">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-2.5 cursor-pointer"
        >
          <img
            src={logo}
            className="size-9 sm:size-11 rounded-full object-cover"
            alt="Raahee Logo"
          />
          <span className="text-lg sm:text-2xl font-bold text-cyan-400">
            Raahee
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-base font-medium">
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick("home")}
              className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
            >
              Home
            </button>
          </li>

          {!user?.isLoggedIn ? (
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick("login")}
                className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
              >
                Login
              </button>
            </li>
          ) : (
            <>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick("interests")}
                  className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
                >
                  Interests
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick("roadmap")}
                  className="text-cyan-100 hover:text-cyan-400 transition cursor-pointer"
                >
                  Roadmap
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout?.();
                  }}
                  className="bg-cyan-800 hover:bg-cyan-700 text-cyan-100 px-3.5 py-1.5 rounded-lg text-sm transition cursor-pointer"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-lg text-cyan-100 hover:bg-cyan-900 focus:outline-none cursor-pointer"
        >
          {menuOpen ? (
            <span className="text-xl font-bold leading-none">✕</span>
          ) : (
            <span className="text-xl font-bold leading-none">☰</span>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-2 pt-3 pb-2 border-t border-cyan-800 mt-2.5 text-sm font-medium">
          <li>
            <button
              type="button"
              onClick={() => handleLinkClick("home")}
              className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
            >
              Home
            </button>
          </li>

          {!user?.isLoggedIn ? (
            <li>
              <button
                type="button"
                onClick={() => handleLinkClick("login")}
                className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
              >
                Login
              </button>
            </li>
          ) : (
            <>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick("interests")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
                >
                  Interests
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick("roadmap")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-cyan-100 hover:bg-cyan-900"
                >
                  Roadmap
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout?.();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-red-300 hover:bg-cyan-900"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
