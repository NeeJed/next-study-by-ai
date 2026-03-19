import React from "react";
import NavBar from "@/components/NavBar";

const Header = () => {
  return (
    <header className="flex p-4 bg-gray-900 gap-5">
      <h1>Мой сайт на Next.js</h1>
      <NavBar />
    </header>
  );
};

export default Header;
