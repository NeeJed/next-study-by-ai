import Link from "next/link";
import React from "react";

const PAGES = [
  { title: "Главная", href: "/" },
  { title: "О нас", href: "/about" },
  { title: "Посты", href: "/posts" },
];

const NavBar = () => {
  return (
    <nav className="flex gap-3">
      {PAGES.map((page) => (
        <Link href={page.href} key={page.href}>
          {page.title}
        </Link>
      ))}
    </nav>
  );
};

export default NavBar;
