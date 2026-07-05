import logo from "./assets/logo.png";
import { useEffect, useState } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`transition-all duration-300 fixed top-0 left-0 w-full bg-white ${scrolled ? "h-16 shadow" : "h-16 md:h-37"}`}
      >
        <div className="max-w-5xl mx-auto flex justify-between h-full px-8">
          <a
            href="#"
            className={`transition-[height] duration-300 self-center shrink-0 ${scrolled ? "h-14" : "h-14 md:h-21.75"}`}
          >
            <img src={logo} alt="ColosGrup logo" className="h-full" />
          </a>
          <nav className="hidden md:flex items-center gap-11 text-xl ">
            <NavLink href="#" name="Главная" />
            <NavLink href="#about-us" name="О Нас" />
            <NavLink href="#what-we-do" name="Услуги" />
            <NavLink href="#contact" name="Контакты" />
          </nav>
          <button
            className="md:hidden inline-block text-[#333] cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
        {open && (
          <div className="md:hidden flex flex-col border-t border-[#dadada] text-xl bg-white border-b shadow">
            <NavLink href="#" name="Главная" className="py-3 pl-8" />
            <NavLink href="#about-us" name="О Нас" className="py-3 pl-8" />
            <NavLink href="#what-we-do" name="Услуги" className="py-3 pl-8" />
            <NavLink
              href="#contact"
              name="Контакты"
              className="py-3 pb-5 pl-8"
            />
          </div>
        )}
      </div>
      <div
        className={`transition-[height] duration-300 w-full ${scrolled ? "h-16" : "h-16 md:h-37"}`}
      ></div>
    </>
  );
}

interface NavLinkInterface extends React.ComponentPropsWithoutRef<"div"> {
  href: string;
  name: string;
}

function NavLink({ href, name, className }: NavLinkInterface) {
  return (
    <a
      href={href}
      className={`[&.active]:text-[#354b8c] hover:text-[#354b8c] text-[#333] ${className}`}
    >
      {name}
    </a>
  );
}
