import React from "react";

const Navbar = () => {
  return (
    <div>
      <div className="flex gap-3 justify-between bg-blue-200 p-4 border-2 border-gray-400">
        <div className="">Logo</div>
        <ul className="flex gap-3">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
