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
import Container from "../WidthAdjustmentContainer";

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
      className={`fixed top-0 left-0 w-full  z-50 transition-all duration-500 ${
        isScrolled ? "bg-[#05192C]" : "bg-transparent"
      }`}
    >
   <Container className="flex items-center justify-between py-6">
        {/* Logo */}
        <div className="flex items-center">
          {/* Replace logo later */}
          <Image
            src={
              "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=266,fit=crop,q=95/A85eWo3LbOcBv1Qw/without-animation-studios-dJoZMjol35u0MGZ9.png"
            }
            alt="Scire"
            width={130}
            height={70}
            priority
          />
        </div>

        {/* Navigation */}
<div className="flex justify-center items-center gap-10">
  <ul className="hidden lg:flex items-center gap-12">
    {navLinks.map((item) => (
      <li key={item}>
        <Link
          href="#"
          className="text-[13px] font-normal tracking-wide text-white transition hover:text-white"
        >
          {item}
        </Link>
      </li>
    ))}
  </ul>

  <div className="hidden lg:flex items-center gap-4 text-xl text-[rgb(195,195,195)]">
    <FaFacebook className="hover:text-white transition-colors duration-300 cursor-pointer" />
    <FaInstagram className="hover:text-white transition-colors duration-300 cursor-pointer" />
    <FaLinkedinIn className="hover:text-white transition-colors duration-300 cursor-pointer" />
    <FaYoutube className="hover:text-white transition-colors duration-300 cursor-pointer" />
  </div>
</div>
        {/* Social Icons */}
      </Container>
    </header>
  );
}
