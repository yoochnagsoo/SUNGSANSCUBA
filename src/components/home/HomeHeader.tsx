"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";

const navItems = [
  { label: "About", target: "about" },
  { label: "Dive Sites", target: "destinations" },
  { label: "PADI", target: "courses" },
  { label: "Gallery", target: "gallery" },
  { label: "Reviews", target: "reviews" },
  { label: "FAQ", target: "faq" },
];

const mobileItems = [
  ...navItems,
  { label: "Location", target: "location" },
  { label: "Contact", target: "reservation" },
];

export default function HomeHeader() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuRef.current?.open) {
        closeMenu();
        menuRef.current.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className={isScrolled ? "top on" : "top"}>
      <div className="wrap">
        <a href="#top" className="logo" translate="no">
          SEONG SAN SCUBA
        </a>

        <nav className="d" aria-label="주 메뉴">
          {navItems.map((item) => (
            <a key={item.target} href={`#${item.target}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="r">
          <a href="#reservation" className="c">
            Contact
          </a>
          <Link href="/reservation" className="sq">
            Reserve
          </Link>

          <details className="menu" ref={menuRef}>
            <summary aria-label="메뉴">
              <Menu size={24} aria-hidden="true" />
            </summary>
            <nav aria-label="모바일 메뉴">
              {mobileItems.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
