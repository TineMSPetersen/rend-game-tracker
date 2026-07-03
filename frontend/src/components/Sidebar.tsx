import { NavLink } from "react-router-dom";
import { assets } from "../assets/assets";
import { useState } from "react";

const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(true);

  return (
    <>
      <div className="flex justify-center lg:block px-5 lg:px-0 lg:w-[18%] min-h-screen border-r-2 border-gray-300 bg-white z-10">
        <div className="block lg:hidden mt-5 cursor-pointer">
          <img src={assets.burgermenu} onClick={() => setMenuOpen(true)} alt="menu icon" />
        </div>
        <div className="hidden lg:flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
          <h2 className="text-xl uppercase font-bold text-[#242A78]">
            Gameplay
          </h2>
          <NavLink
            to="/characters"
            className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs"
          >
            <p className="hidden md:block">Character Sheets</p>
          </NavLink>
          <NavLink
            to="/addcharacter"
            className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs"
          >
            <p className="hidden md:block">Create New Character</p>
          </NavLink>
        </div>
        {menuOpen && (
          <div className="min-h-screen w-[80%] pl-10 pt-5 border-r-2 border-gray-300 bg-white z-10 absolute left-0 lg:hidden">
            <div className="flex justify-center mt-5 mb-5">
              <img onClick={() => setMenuOpen(false)} src={assets.close} className="cursor-pointer" alt="close button" />
            </div>
            
            <div className="flex flex-col gap-2">
              <h2 className="text-xl uppercase font-bold text-[#242A78]">
                Gameplay
              </h2>
              <NavLink
                to="/characters"
                className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs"
              >
                <p>Character Sheets</p>
              </NavLink>
              <NavLink
                to="/addcharacter"
                className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs"
              >
                <p>Create New Character</p>
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
