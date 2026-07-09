"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import Link from "next/link";

const navLinks = [
  "HOME",
  "ABOUT",
  "SHOWREEL",
  "WORKS",
  "TESTIMONIALS",
  "CONTACTS",
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#05192C]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[100px] max-w-[1600px] items-center justify-between px-20">

        {/* Logo */}
        <div className="flex items-center">
          {/* Replace logo later */}
          <Image
            src={"https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=266,fit=crop,q=95/A85eWo3LbOcBv1Qw/without-animation-studios-dJoZMjol35u0MGZ9.png"}
            alt="Scire"
            width={130}
            height={70}
            priority
          />
        </div>

        {/* Navigation */}

        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((item) => (
            <li key={item}>
            <Link
  href="#"
  className="text-[13px] tracking-wide font-medium text-white transition hover:text-cyan-400"
>
  {item}
</Link>
            </li>
          ))}
       
        </ul>
     <div className="hidden lg:flex items-center gap-2 text-white text-xl">
          <FaFacebook />
          <FaInstagram />
          <FaLinkedinIn />
          <FaYoutube />
        </div>
        {/* Social Icons */}

      
      </div>
    </header>
  );
}